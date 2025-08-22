const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const suggestionsDatabase = {
  'ekonomi': [
    'Enflasyon nedir ve nasıl hesaplanır?',
    'Faiz oranları nasıl belirlenir?',
    'GSYH nedir ve nasıl ölçülür?',
    'Merkez bankası politikaları nelerdir?',
    'Para politikası araçları nelerdir?',
    'Ekonomik büyüme nasıl hesaplanır?',
    'İşsizlik oranı nasıl belirlenir?',
    'Ekonomik döngüler nasıl işler?'
  ],
  
  'finans': [
    'Borsa nasıl çalışır?',
    'Yatırım yaparken nelere dikkat edilmeli?',
    'Kredi çekerken dikkat edilecekler neler?',
    'Sigorta türleri nelerdir?',
    'Emeklilik planlaması nasıl yapılır?',
    'Vergi hesaplama nasıl yapılır?',
    'Portföy çeşitlendirme nedir?',
    'Risk yönetimi nasıl yapılır?'
  ],
  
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
  
  'borsa': [
    'Hisse senedi nedir?',
    'Borsa endeksleri nasıl hesaplanır?',
    'Teknik analiz nedir?',
    'Temel analiz nasıl yapılır?',
    'Stop-loss nedir?',
    'Margin trading nasıl çalışır?',
    'Borsa emirleri nelerdir?',
    'Borsa psikolojisi nedir?'
  ],
  
  'yatırım': [
    'Yatırım türleri nelerdir?',
    'Risk-getiri ilişkisi nedir?',
    'Dollar cost averaging nedir?',
    'Compound interest nasıl çalışır?',
    'Yatırım stratejileri nelerdir?',
    'Portföy yönetimi nasıl yapılır?',
    'Yatırım fonları nedir?',
    'Altın yatırımı nasıl yapılır?'
  ],
  
  'kredi': [
    'Kredi türleri nelerdir?',
    'Kredi notu nedir?',
    'Kredi faiz oranları nasıl belirlenir?',
    'Kredi ödeme planı nasıl hesaplanır?',
    'Kredi erken ödeme avantajları',
    'Kredi kartı vs taksitli kredi',
    'Kredi limiti nasıl artırılır?',
    'Kredi çekme şartları nelerdir?'
  ],
  
  'sigorta': [
    'Sigorta türleri nelerdir?',
    'Hayat sigortası nasıl çalışır?',
    'Sağlık sigortası avantajları',
    'Araç sigortası türleri',
    'Konut sigortası kapsamı',
    'Sigorta primi nasıl hesaplanır?',
    'Sigorta tazminatı nasıl alınır?',
    'Sigorta şirketi seçimi nasıl yapılır?'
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
  
  'vergi': [
    'Vergi türleri nelerdir?',
    'Gelir vergisi nasıl hesaplanır?',
    'KDV nasıl hesaplanır?',
    'Vergi beyannamesi nasıl verilir?',
    'Vergi indirimleri nelerdir?',
    'Vergi muafiyetleri nelerdir?',
    'Vergi planlaması nasıl yapılır?',
    'Vergi iadesi nasıl alınır?'
  ],
  
  'döviz': [
    'Döviz kurları nasıl belirlenir?',
    'Forex piyasası nasıl çalışır?',
    'Döviz riski nasıl yönetilir?',
    'Döviz çiftleri nelerdir?',
    'Döviz arbitrajı nedir?',
    'Döviz swap işlemleri',
    'Döviz forward işlemleri',
    'Döviz opsiyonları nasıl çalışır?'
  ],
  
  'altın': [
    'Altın fiyatı nasıl belirlenir?',
    'Altın yatırımı nasıl yapılır?',
    'Altın türleri nelerdir?',
    'Altın vs altın hisse senetleri',
    'Altın ETF nedir?',
    'Altın madenciliği nasıl çalışır?',
    'Altın rezervleri nelerdir?',
    'Altın standardı nedir?'
  ],
  
  'gayrimenkul': [
    'Gayrimenkul yatırımı nasıl yapılır?',
    'Konut kredisi nasıl alınır?',
    'Gayrimenkul değerleme nasıl yapılır?',
    'Kira geliri vergisi nasıl hesaplanır?',
    'Gayrimenkul yatırım fonları',
    'REIT nedir?',
    'Gayrimenkul piyasası döngüleri',
    'Gayrimenkul yatırım stratejileri'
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
