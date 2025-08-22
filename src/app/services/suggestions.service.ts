import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';

export interface SuggestionsResponse {
  isSuccess: boolean;
  message: string | null;
  data: { suggestions: string[] };
}

@Injectable({
  providedIn: 'root'
})
export class SuggestionsService {

  constructor(private http: HttpClient) { }

  getSuggestions(question: string): Observable<SuggestionsResponse> {
    return this.http.post<SuggestionsResponse>(
      environment.suggestionsUrl,
      { question: question },
      { headers: { 'Content-Type': 'application/json' } }
    );
  }

  getLocalSuggestions(question: string): string[] {
    const questionLower = question.toLowerCase();
    
    if (questionLower.includes('kripto') || questionLower.includes('bitcoin') || questionLower.includes('blockchain') || questionLower.includes('crypto')) {
      return [
        'Bitcoin nasıl çalışır?',
        'Blockchain teknolojisi nedir?',
        'Altcoin nedir ve nasıl seçilir?',
        'Kripto cüzdanı nasıl oluşturulur?',
        'DeFi protokolleri nelerdir?'
      ];
    }
    
    if (questionLower.includes('eft') || questionLower.includes('elektronik') || questionLower.includes('transfer') || questionLower.includes('havale') || questionLower.includes('para')) {
      return [
        'Banka havalesi nasıl yapılır?',
        'SWIFT transferi nedir?',
        'Kredi kartı ile para transferi mümkün mü?',
        'Uluslararası para transferi nasıl yapılır?',
        'Banka komisyonları ne kadar?'
      ];
    }
    
    if (questionLower.includes('yapay zeka') || questionLower.includes('ai') || questionLower.includes('artificial intelligence') || questionLower.includes('chatgpt') || questionLower.includes('machine learning')) {
      return [
        'Machine learning nedir?',
        'Deep learning nasıl çalışır?',
        'ChatGPT nasıl eğitildi?',
        'AI güvenliği hakkında ne düşünüyorsun?',
        'Yapay zeka işsizliğe neden olur mu?'
      ];
    }
    
    if (questionLower.includes('kod') || questionLower.includes('programlama') || questionLower.includes('yazılım') || questionLower.includes('developer') || questionLower.includes('coding')) {
      return [
        'Hangi programlama dili öğrenmeliyim?',
        'Kod optimizasyonu nasıl yapılır?',
        'Debugging teknikleri nelerdir?',
        'Web geliştirme için hangi teknolojiler?',
        'Mobil uygulama nasıl geliştirilir?'
      ];
    }
    
    if (questionLower.includes('teknoloji') || questionLower.includes('teknolojik') || questionLower.includes('gadget') || questionLower.includes('bilgisayar') || questionLower.includes('internet')) {
      return [
        'Gelecekte hangi teknolojiler öne çıkacak?',
        'IoT cihazları güvenli mi?',
        '5G teknolojisi ne sağlayacak?',
        'Sanal gerçeklik nasıl çalışır?',
        'Artırılmış gerçeklik nedir?'
      ];
    }
    
    if (questionLower.includes('sağlık') || questionLower.includes('hastalık') || questionLower.includes('tedavi') || questionLower.includes('doktor') || questionLower.includes('ilaç')) {
      return [
        'Bu hastalığın belirtileri nelerdir?',
        'Hangi doktora gitmeliyim?',
        'Tedavi süreci nasıl işler?',
        'İlaç kullanımında dikkat edilecekler?',
        'Alternatif tedavi yöntemleri var mı?'
      ];
    }
    
    if (questionLower.includes('eğitim') || questionLower.includes('öğrenme') || questionLower.includes('kurs') || questionLower.includes('okul') || questionLower.includes('üniversite')) {
      return [
        'Online eğitim platformları hangileri?',
        'Yeni bir dil nasıl öğrenilir?',
        'Hangi sertifikalar değerli?',
        'Uzaktan eğitim avantajları neler?',
        'Öğrenme teknikleri nelerdir?'
      ];
    }
    
    if (questionLower.includes('spor') || questionLower.includes('futbol') || questionLower.includes('basketbol') || questionLower.includes('egzersiz') || questionLower.includes('fitness')) {
      return [
        'Bu spor nasıl öğrenilir?',
        'Hangi ekipmanlar gerekli?',
        'Antrenman programı nasıl hazırlanır?',
        'Spor yaralanmaları nasıl önlenir?',
        'Beslenme nasıl olmalı?'
      ];
    }
    
    if (questionLower.includes('yemek') || questionLower.includes('tarif') || questionLower.includes('mutfak') || questionLower.includes('pişirme') || questionLower.includes('beslenme')) {
      return [
        'Bu yemeğin tarifi nedir?',
        'Hangi malzemeler gerekli?',
        'Pişirme süresi ne kadar?',
        'Alternatif malzemeler kullanılabilir mi?',
        'Püf noktaları nelerdir?'
      ];
    }
    
      if (questionLower.includes('seyahat') || questionLower.includes('turizm') || questionLower.includes('tatil') || questionLower.includes('gezi') || questionLower.includes('otel')) {
    return [
      'Bu yere nasıl gidilir?',
      'En iyi sezon ne zaman?',
      'Hangi oteller önerilir?',
      'Gezilecek yerler neler?',
      'Bütçe nasıl planlanır?'
    ];
  }
  
  if (questionLower.includes('ekonomi') || questionLower.includes('finans') || questionLower.includes('borsa') || questionLower.includes('yatırım') || questionLower.includes('enflasyon')) {
    return [
      'Enflasyon nedir ve nasıl hesaplanır?',
      'Faiz oranları nasıl belirlenir?',
      'Borsa nasıl çalışır?',
      'Yatırım yaparken nelere dikkat edilmeli?',
      'Kredi çekerken dikkat edilecekler neler?'
    ];
  }
  
  if (questionLower.includes('bilim') || questionLower.includes('araştırma') || questionLower.includes('laboratuvar') || questionLower.includes('veri') || questionLower.includes('akademik')) {
    return [
      'Bilimsel yöntem nedir?',
      'Araştırma nasıl yapılır?',
      'Bilimsel makale nasıl yazılır?',
      'Laboratuvar güvenliği nasıl sağlanır?',
      'Veri analizi nasıl yapılır?'
    ];
  }
  
  if (questionLower.includes('sanat') || questionLower.includes('kültür') || questionLower.includes('resim') || questionLower.includes('müzik') || questionLower.includes('tiyatro')) {
    return [
      'Resim yapma teknikleri nelerdir?',
      'Fotoğrafçılık nasıl öğrenilir?',
      'Müzik aleti çalmayı nasıl öğrenirim?',
      'Dans türleri nelerdir?',
      'Tiyatro oyunculuğu nasıl öğrenilir?'
    ];
  }
  
  if (questionLower.includes('psikoloji') || questionLower.includes('stres') || questionLower.includes('motivasyon') || questionLower.includes('iletişim') || questionLower.includes('özgüven')) {
    return [
      'Stres nasıl yönetilir?',
      'Motivasyon nasıl artırılır?',
      'İletişim becerileri nasıl geliştirilir?',
      'Özgüven nasıl artırılır?',
      'Zaman yönetimi nasıl yapılır?'
    ];
  }
  
  const generalSuggestions = [
    'Bu konu hakkında daha fazla bilgi almak ister misin?',
    'Benzer konularda başka soruların var mı?',
    'Bu konuyu pratik örneklerle açıklayabilir miyim?',
    'Bu konuyla ilgili güncel gelişmeler neler?',
    'Bu konu hakkında hangi kaynakları önerirsin?'
  ];
  
  return generalSuggestions
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);
  }
}
