const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const suggestionsDatabase = {
  'kripto': [
    'Bitcoin nasıl çalışır?',
    'Blockchain teknolojisi nedir?',
    'Altcoin nedir ve nasıl seçilir?',
    'Kripto cüzdanı nasıl oluşturulur?',
    'DeFi protokolleri nelerdir?',
    'NFT nedir ve nasıl alınır?',
    'Kripto mining nasıl yapılır?',
    'Kripto borsaları güvenli mi?'
  ],
  'bitcoin': [
    'Bitcoin nasıl çalışır?',
    'Bitcoin cüzdanı nasıl oluşturulur?',
    'Bitcoin fiyatı neden değişir?',
    'Bitcoin halving nedir?',
    'Bitcoin güvenli mi?',
    'Bitcoin nasıl saklanır?',
    'Bitcoin transferi nasıl yapılır?',
    'Bitcoin mining nedir?'
  ],
  'blockchain': [
    'Blockchain teknolojisi nedir?',
    'Smart contract nedir?',
    'Consensus algoritmaları nelerdir?',
    'Public vs private blockchain',
    'Blockchain güvenliği nasıl sağlanır?',
    'Blockchain kullanım alanları',
    'Blockchain vs geleneksel veritabanları',
    'Blockchain ölçeklenebilirlik sorunu'
  ],
  
  'eft': [
    'Banka havalesi nasıl yapılır?',
    'SWIFT transferi nedir?',
    'Kredi kartı ile para transferi mümkün mü?',
    'Uluslararası para transferi nasıl yapılır?',
    'Banka komisyonları ne kadar?',
    'EFT işlem süresi ne kadar?',
    'EFT güvenli mi?',
    'EFT limitleri nelerdir?'
  ],
  'havale': [
    'Banka havalesi nasıl yapılır?',
    'Havale vs EFT farkı nedir?',
    'Havale işlem ücreti ne kadar?',
    'Havale ne kadar sürede ulaşır?',
    'Havale iptal edilebilir mi?',
    'Havale güvenliği nasıl sağlanır?',
    'Havale limitleri nelerdir?',
    'Havale yaparken dikkat edilecekler'
  ],
  
  'yapay zeka': [
    'Machine learning nedir?',
    'Deep learning nasıl çalışır?',
    'ChatGPT nasıl eğitildi?',
    'AI güvenliği hakkında ne düşünüyorsun?',
    'Yapay zeka işsizliğe neden olur mu?',
    'AI etik kuralları nelerdir?',
    'AI vs insan zekası',
    'AI gelecekte ne yapabilir?'
  ],
  'ai': [
    'Machine learning nedir?',
    'Deep learning nasıl çalışır?',
    'ChatGPT nasıl eğitildi?',
    'AI güvenliği hakkında ne düşünüyorsun?',
    'Yapay zeka işsizliğe neden olur mu?',
    'AI etik kuralları nelerdir?',
    'AI vs insan zekası',
    'AI gelecekte ne yapabilir?'
  ],
  
  'kod': [
    'Hangi programlama dili öğrenmeliyim?',
    'Kod optimizasyonu nasıl yapılır?',
    'Debugging teknikleri nelerdir?',
    'Web geliştirme için hangi teknolojiler?',
    'Mobil uygulama nasıl geliştirilir?',
    'Kod kalitesi nasıl artırılır?',
    'Version control nedir?',
    'Test yazma nasıl öğrenilir?'
  ],
  'programlama': [
    'Hangi programlama dili öğrenmeliyim?',
    'Kod optimizasyonu nasıl yapılır?',
    'Debugging teknikleri nelerdir?',
    'Web geliştirme için hangi teknolojiler?',
    'Mobil uygulama nasıl geliştirilir?',
    'Kod kalitesi nasıl artırılır?',
    'Version control nedir?',
    'Test yazma nasıl öğrenilir?'
  ],
  
  'teknoloji': [
    'Gelecekte hangi teknolojiler öne çıkacak?',
    'IoT cihazları güvenli mi?',
    '5G teknolojisi ne sağlayacak?',
    'Sanal gerçeklik nasıl çalışır?',
    'Artırılmış gerçeklik nedir?',
    'Quantum computing nedir?',
    'Edge computing avantajları',
    'Cloud computing güvenliği'
  ],
  
  'sağlık': [
    'Bu hastalığın belirtileri nelerdir?',
    'Hangi doktora gitmeliyim?',
    'Tedavi süreci nasıl işler?',
    'İlaç kullanımında dikkat edilecekler?',
    'Alternatif tedavi yöntemleri var mı?',
    'Koruyucu sağlık önlemleri',
    'Beslenme ve sağlık ilişkisi',
    'Egzersiz ve sağlık'
  ],
  
  'eğitim': [
    'Online eğitim platformları hangileri?',
    'Yeni bir dil nasıl öğrenilir?',
    'Hangi sertifikalar değerli?',
    'Uzaktan eğitim avantajları neler?',
    'Öğrenme teknikleri nelerdir?',
    'Hafıza geliştirme yöntemleri',
    'Hızlı okuma teknikleri',
    'Not alma yöntemleri'
  ],
  
  'spor': [
    'Bu spor nasıl öğrenilir?',
    'Hangi ekipmanlar gerekli?',
    'Antrenman programı nasıl hazırlanır?',
    'Spor yaralanmaları nasıl önlenir?',
    'Beslenme nasıl olmalı?',
    'Spor motivasyonu nasıl artırılır?',
    'Spor ve yaşam dengesi',
    'Profesyonel spor kariyeri'
  ],
  
  'yemek': [
    'Bu yemeğin tarifi nedir?',
    'Hangi malzemeler gerekli?',
    'Pişirme süresi ne kadar?',
    'Alternatif malzemeler kullanılabilir mi?',
    'Püf noktaları nelerdir?',
    'Yemek sunumu nasıl yapılır?',
    'Yemek fotoğrafı nasıl çekilir?',
    'Yemek blogu nasıl başlatılır?'
  ],
  
  'seyahat': [
    'Bu yere nasıl gidilir?',
    'En iyi sezon ne zaman?',
    'Hangi oteller önerilir?',
    'Gezilecek yerler neler?',
    'Bütçe nasıl planlanır?',
    'Seyahat sigortası gerekli mi?',
    'Seyahat belgeleri neler?',
    'Seyahat güvenliği nasıl sağlanır?'
  ],
  
  'ekonomi': [
    'Enflasyon nedir ve nasıl hesaplanır?',
    'Faiz oranları nasıl belirlenir?',
    'Borsa nasıl çalışır?',
    'Yatırım yaparken nelere dikkat edilmeli?',
    'Kredi çekerken dikkat edilecekler neler?',
    'Sigorta türleri nelerdir?',
    'Emeklilik planlaması nasıl yapılır?',
    'Vergi hesaplama nasıl yapılır?'
  ],
  
  'bilim': [
    'Bilimsel yöntem nedir?',
    'Araştırma nasıl yapılır?',
    'Bilimsel makale nasıl yazılır?',
    'Laboratuvar güvenliği nasıl sağlanır?',
    'Veri analizi nasıl yapılır?',
    'İstatistiksel testler nelerdir?',
    'Bilimsel konferanslara nasıl katılınır?',
    'Akademik yayın süreci nasıl işler?'
  ],
  
  'sanat': [
    'Resim yapma teknikleri nelerdir?',
    'Fotoğrafçılık nasıl öğrenilir?',
    'Müzik aleti çalmayı nasıl öğrenirim?',
    'Dans türleri nelerdir?',
    'Tiyatro oyunculuğu nasıl öğrenilir?',
    'Edebiyat türleri nelerdir?',
    'Sinema yapımı nasıl yapılır?',
    'El sanatları nelerdir?'
  ],
  
  'psikoloji': [
    'Stres nasıl yönetilir?',
    'Motivasyon nasıl artırılır?',
    'İletişim becerileri nasıl geliştirilir?',
    'Özgüven nasıl artırılır?',
    'Zaman yönetimi nasıl yapılır?',
    'Çatışma çözümü nasıl yapılır?',
    'Duygusal zeka nasıl geliştirilir?',
    'Hafıza teknikleri nelerdir?'
  ]
};


app.post('/api/suggestions', (req, res) => {
  try {
    const { question } = req.body;
    
    if (!question) {
      return res.status(400).json({
        isSuccess: false,
        message: 'Soru parametresi gerekli',
        data: { suggestions: [] }
      });
    }
    
    const questionLower = question.toLowerCase();
    let suggestions = [];
    

    for (const [keyword, keywordSuggestions] of Object.entries(suggestionsDatabase)) {
      if (questionLower.includes(keyword)) {
        suggestions = [...suggestions, ...keywordSuggestions];
      }
    }
    

    if (suggestions.length === 0) {

      const generalSuggestions = [
        'Bu konu hakkında daha fazla bilgi almak ister misin?',
        'Benzer konularda başka soruların var mı?',
        'Bu konuyu pratik örneklerle açıklayabilir miyim?',
        'Bu konuyla ilgili güncel gelişmeler neler?',
        'Bu konu hakkında hangi kaynakları önerirsin?'
      ];
      

      suggestions = generalSuggestions
        .sort(() => Math.random() - 0.5)
        .slice(0, 5);
    }
    

    suggestions = suggestions
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);
    
    res.json({
      isSuccess: true,
      message: 'Öneriler başarıyla getirildi',
      data: { suggestions }
    });
    
  } catch (error) {
    console.error('Öneriler API hatası:', error);
    res.status(500).json({
      isSuccess: false,
      message: 'Sunucu hatası',
      data: { suggestions: [] }
    });
  }
});


app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Suggestions API çalışıyor' });
});

app.listen(port, () => {
  console.log(`Suggestions API ${port} portunda çalışıyor`);
  console.log(`http://localhost:${port}/api/suggestions`);
});
