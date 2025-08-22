import { Component } from '@angular/core';
import { IonicModule, PopoverController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu-popover',
  standalone: true,
  imports: [IonicModule, CommonModule],
  template: `
    <div class="menu-container">
      <ion-list class="menu-list">
        <ion-item button class="menu-item" (click)="dismiss('clear')">
          <ion-icon name="trash-outline" slot="start" class="menu-icon"></ion-icon>
          <ion-label>Sohbeti temizle</ion-label>
        </ion-item>
        <ion-item button class="menu-item" (click)="dismiss('toggle-theme')">
          <ion-icon [name]="getThemeIcon()" slot="start" class="menu-icon"></ion-icon>
          <ion-label>{{ getThemeText() }}</ion-label>
        </ion-item>
        <ion-item button class="menu-item" (click)="dismiss()">
          <ion-icon name="close-outline" slot="start" class="menu-icon"></ion-icon>
          <ion-label>Kapat</ion-label>
        </ion-item>
      </ion-list>
    </div>
  `,
  styles: [`
    .menu-container {
      background: #2d2d2d;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
      transition: background 0.3s ease;
    }
    
    :host-context(body.light-theme) .menu-container,
    body.light-theme .menu-container {
      background: linear-gradient(135deg, #f8fafc, #e2e8f0) !important;
      box-shadow: 0 8px 32px rgba(30, 58, 138, 0.15) !important;
      border: 2px solid #CBD5E1 !important;
      overflow: hidden !important;
      border-radius: 16px !important;
    }
    
    :host-context(body.light-theme) .menu-container *,
    body.light-theme .menu-container * {
      border-radius: 0 !important;
      border: none !important;
      outline: none !important;
    }
    
    :host-context(body.light-theme) .menu-container ion-list,
    body.light-theme .menu-container ion-list {
      border-radius: 0 !important;
      border: none !important;
      outline: none !important;
      background: transparent !important;
    }
    
    :host-context(body.light-theme) .menu-container ion-item,
    body.light-theme .menu-container ion-item {
      border-radius: 0 !important;
      border: none !important;
      outline: none !important;
      --border-style: none !important;
      --border-width: 0 !important;
    }
    
    .menu-list {
      margin: 0;
      padding: 8px 0;
      background: transparent;
    }
    
    .menu-item {
      --background: transparent;
      --color: #ffffff;
      --border-color: transparent;
      --padding-start: 20px;
      --padding-end: 20px;
      --min-height: 48px;
      --border-radius: 0;
      --ripple-color: rgba(139, 92, 246, 0.2);
      transition: background-color 0.3s ease, color 0.3s ease;
      
      &:hover {
        background: rgba(139, 92, 246, 0.1);
      }
      
      &:active {
        background: rgba(139, 92, 246, 0.2);
      }
    }
    
    :host-context(body.light-theme) .menu-item,
    body.light-theme .menu-item {
      --color: #1E3A8A !important;
      --ripple-color: rgba(30, 58, 138, 0.15) !important;
      --border-style: none !important;
      --border-width: 0 !important;
      --border-color: transparent !important;
      border: none !important;
      border-radius: 0 !important;
      outline: none !important;
      
      &:hover {
        background: rgba(30, 58, 138, 0.08) !important;
        border: none !important;
        border-radius: 0 !important;
      }
      
      &:active {
        background: rgba(30, 58, 138, 0.15) !important;
        border: none !important;
        border-radius: 0 !important;
      }
    }
    
    .menu-icon {
      color: #8b5cf6;
      font-size: 20px;
      margin-right: 12px;
      transition: color 0.3s ease;
    }
    
    :host-context(body.light-theme) .menu-icon,
    body.light-theme .menu-icon {
      color: var(--accent-purple) !important;
    }
    
    ion-label {
      font-weight: 600 !important;
      font-size: 16px;
      transition: color 0.3s ease;
    }
    
    :host-context(body.light-theme) ion-label,
    body.light-theme ion-label {
      color: #1E3A8A !important;
      font-weight: 700 !important;
    }
  `]
})
export class MenuPopoverComponent {
  constructor(private popover: PopoverController) {}
  
  dismiss(data?: any) { 
    this.popover.dismiss(data); 
  }
  
  getThemeIcon(): string {
    const body = document.body;
    return body.classList.contains('light-theme') ? 'moon-outline' : 'sunny-outline';
  }
  
  getThemeText(): string {
    const body = document.body;
    return body.classList.contains('light-theme') ? 'Koyu temaya geç' : 'Açık temaya geç';
  }
}


