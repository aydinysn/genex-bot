import { Component, ElementRef, ViewChild, AfterViewChecked, HostListener } from '@angular/core';
import { IonicModule, PopoverController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { NgIf, NgFor, NgClass, AsyncPipe, DatePipe } from '@angular/common';
import { MenuPopoverComponent } from './menu-popover.component';
import { SuggestionsService } from '../../services/suggestions.service';


interface ApiResponse {
  isSuccess: boolean;
  message: string | null;
  data: { answer: string };
}

interface SuggestionsResponse {
  isSuccess: boolean;
  message: string | null;
  data: { suggestions: string[] };
}

type UserRole = 'you' | 'bot';

interface ChatMessage {
  user: UserRole;
  text: string;
  time: number;
  timestamp?: string;
  suggestions?: string[];
  showSuggestions?: boolean;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    IonicModule,
    FormsModule,
    HttpClientModule,
    NgIf, NgFor, NgClass, DatePipe
  ],
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss']
})
export class ChatPage implements AfterViewChecked {
  @ViewChild('chatContainer') private chatContainer!: ElementRef<HTMLElement>;

  messages: ChatMessage[] = [
    { 
      user: 'bot', 
      text: 'Merhaba! Nasıl yardımcı olabilirim?', 
      time: Date.now(), 
      timestamp: this.getCurrentTime(),
      suggestions: [],
      showSuggestions: false
    }
  ];
  userInput = '';
  isLoading = false;
  isUserTyping = false;
  isApiOnline = true;

  private typingTimer: any;
  private readonly typingDelay = 2000;
  private afterChangeScroll = false;

  constructor(
    private http: HttpClient, 
    private popoverCtrl: PopoverController,
    private suggestionsService: SuggestionsService
  ) {
    if (!localStorage.getItem('theme')) {
      localStorage.setItem('theme', 'dark');
    }
    this.checkApiStatus();
    this.loadTheme();
  }

  async openMenuPopover(event: any) {
    const popover = await this.popoverCtrl.create({
      component: MenuPopoverComponent,
      event: event,
      translucent: true,
      showBackdrop: true,
      backdropDismiss: true,
      cssClass: 'menu-popover',
      alignment: 'start',
      side: 'top'
    });

    popover.onDidDismiss().then((result) => {
      if (result.data) {
        switch (result.data) {
          case 'clear':
            this.clearChat();
            break;
          case 'toggle-theme':
            this.toggleTheme();
            break;
        }
      }
    });

    await popover.present();
  }

  clearChat() {
    this.messages = [
      { 
        user: 'bot', 
        text: 'Merhaba! Nasıl yardımcı olabilirim?', 
        time: Date.now(), 
        timestamp: this.getCurrentTime(),
        suggestions: [],
        showSuggestions: false
      }
    ];
    this.queueScrollToBottom();
  }

  toggleTheme() {
    const body = document.body;
    const currentTheme = body.classList.contains('light-theme') ? 'light' : 'dark';
    
    if (currentTheme === 'dark') {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    } else {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    }
  }

  private loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const body = document.body;

    body.classList.remove('light-theme', 'dark-theme');

    if (savedTheme === 'light') {
      body.classList.add('light-theme');
    } else {
      body.classList.add('dark-theme');
      if (!savedTheme) {
        localStorage.setItem('theme', 'dark');
      }
    }
  }

  private checkApiStatus() {
    this.http.get(environment.apiUrl.replace('/api/chat', '/api/health'), { 
      observe: 'response'
    }).subscribe({
      next: (response: any) => {
        this.isApiOnline = response.status === 200;
      },
      error: (error) => {
        this.isApiOnline = false;
      }
    });
  }

  private updateApiStatus(online: boolean) {
    this.isApiOnline = online;
  }

  private getCurrentTime(): string {
    const now = new Date();
    return now.toLocaleTimeString('tr-TR', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  }

  @HostListener('window:resize')
  onResize() { this.queueScrollToBottom(); }

  private addMessage(m: ChatMessage) {
    this.messages = [...this.messages, { ...m, time: Date.now() }];
    this.queueScrollToBottom();
  }

  private queueScrollToBottom() { 
    this.afterChangeScroll = true; 
  }

  private scrollToBottom() {
    setTimeout(() => {
      const el = this.chatContainer?.nativeElement;
      if (el) {
        el.scrollTop = el.scrollHeight;
        el.scrollTo({
          top: el.scrollHeight,
          behavior: 'smooth'
        });
      }
    }, 100);
  }

  ngAfterViewChecked() {
    if (this.afterChangeScroll) {
      this.scrollToBottom();
      this.afterChangeScroll = false;
    }
  }

  onUserTyping() {
    const hasText = this.userInput.trim().length > 0;
    this.isUserTyping = hasText;
    if (hasText) this.queueScrollToBottom();
    if (this.typingTimer) clearTimeout(this.typingTimer);
    if (hasText) this.typingTimer = setTimeout(() => (this.isUserTyping = false), this.typingDelay);
  }

  handleKeyDown(ev: KeyboardEvent) {
    if (ev.key === 'Enter' && !ev.shiftKey) {
      ev.preventDefault();
      this.sendMessage();
    }
  }

  onSuggestionSelected(suggestion: string) {
    this.userInput = suggestion;
    this.sendMessage();
  }

  toggleSuggestions(message: ChatMessage) {
    message.showSuggestions = !message.showSuggestions;
    

    if (message.showSuggestions) {
      setTimeout(() => this.scrollToBottom(), 100);
    }
  }




  private async fetchDynamicSuggestions(userQuestion: string): Promise<string[]> {
    try {
      const response = await this.suggestionsService.getSuggestions(userQuestion).toPromise();
      
      if (response?.isSuccess && response?.data?.suggestions) {
        return response.data.suggestions;
      }
    } catch (error) {
      console.log('Öneriler API\'den çekilemedi, yerel öneriler kullanılıyor');
    }
    

    return this.suggestionsService.getLocalSuggestions(userQuestion);
  }

  async sendMessage() {
    const text = this.userInput.trim();
    if (!text || this.isLoading) return;

    this.isUserTyping = false;
    if (this.typingTimer) clearTimeout(this.typingTimer);


    this.messages.forEach(message => {
      if (message.user === 'bot' && message.suggestions) {
        message.showSuggestions = false;

        message.suggestions = [];
      }
    });

    this.addMessage({ 
      user: 'you', 
      text, 
      time: Date.now(),
      timestamp: this.getCurrentTime()
    });
    this.userInput = '';
    this.isLoading = true;

    try {

      const response = await this.http.post<ApiResponse>(environment.apiUrl, { message: text }, {
        headers: { 'Content-Type': 'application/json' }
      }).toPromise();

      this.updateApiStatus(true);
      const reply = response?.isSuccess && response?.data?.answer
        ? response.data.answer
        : 'Üzgünüm, şu anda cevap veremiyorum.';


      const suggestions = await this.fetchDynamicSuggestions(text);

      this.addMessage({ 
        user: 'bot', 
        text: reply, 
        time: Date.now(),
        timestamp: this.getCurrentTime(),
        suggestions: suggestions,
        showSuggestions: false
      });
      
      this.isLoading = false;
      setTimeout(() => this.scrollToBottom(), 200);
    } catch (error) {
      this.updateApiStatus(false);
      this.addMessage({ 
        user: 'bot', 
        text: 'Bir hata oluştu. Lütfen tekrar deneyin.', 
        time: Date.now(),
        timestamp: this.getCurrentTime(),
        showSuggestions: false
      });
      this.isLoading = false;
      setTimeout(() => this.scrollToBottom(), 200);
    }
  }
}
