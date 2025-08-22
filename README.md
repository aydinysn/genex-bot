# Genex AI Chatbot - Dinamik Öneriler Sistemi

Bu proje, kullanıcının sorusuna göre dinamik öneriler yapan akıllı bir chatbot uygulamasıdır.

## 🚀 Özellikler

- **Dinamik Öneriler**: Kullanıcının sorusuna göre konuya özel öneriler
- **Akıllı Kategorizasyon**: Kripto, AI, programlama, sağlık, eğitim gibi konularda otomatik öneri
- **API Entegrasyonu**: Backend'den gerçek zamanlı öneriler
- **Fallback Sistemi**: API çalışmazsa yerel öneriler kullanımı
- **Responsive Tasarım**: Mobil ve masaüstü uyumlu

## 📱 Kullanım Örnekleri

### Kripto Sorusu
**Kullanıcı**: "Kripto nedir?"
**Öneriler**:
- Bitcoin nasıl çalışır?
- Blockchain teknolojisi nedir?
- Altcoin nedir ve nasıl seçilir?
- Kripto cüzdanı nasıl oluşturulur?
- DeFi protokolleri nelerdir?

### AI Sorusu
**Kullanıcı**: "Yapay zeka nedir?"
**Öneriler**:
- Machine learning nedir?
- Deep learning nasıl çalışır?
- ChatGPT nasıl eğitildi?
- AI güvenliği hakkında ne düşünüyorsun?
- Yapay zeka işsizliğe neden olur mu?

## 🛠️ Kurulum

### 1. Frontend (Angular)
```bash
cd chatbot-app
npm install
ng serve
```

### 2. Backend (Node.js)
```bash
cd backend
npm install
npm start
```

Backend API'si `http://localhost:3001` portunda çalışacak.

## 🔧 Konfigürasyon

### Environment Variables
`src/environments/environment.ts` dosyasında API URL'lerini ayarlayın:

```typescript
export const environment = {
  production: false,
  apiUrl: '/api/chat',
  suggestionsUrl: '/api/suggestions'
};
```

### Proxy Ayarları
`proxy.conf.json` dosyasında API yönlendirmelerini ayarlayın:

```json
{
  "/api": {
    "target": "https://mobil.geneks.com.tr:4506",
    "secure": false,
    "changeOrigin": true
  },
  "/api/suggestions": {
    "target": "http://localhost:3001",
    "secure": false,
    "changeOrigin": true
  }
}
```

## 📊 Desteklenen Kategoriler

- **Kripto & Blockchain**: Bitcoin, altcoin, DeFi, NFT
- **Finans**: EFT, havale, bankacılık
- **Yapay Zeka**: Machine learning, deep learning, ChatGPT
- **Programlama**: Kod yazma, web geliştirme, mobil uygulama
- **Teknoloji**: IoT, 5G, VR/AR, quantum computing
- **Sağlık**: Hastalık, tedavi, ilaç, alternatif tıp
- **Eğitim**: Online kurs, dil öğrenme, sertifika
- **Spor**: Antrenman, ekipman, beslenme
- **Yemek**: Tarif, malzeme, pişirme teknikleri
- **Seyahat**: Turizm, otel, gezi planı

## 🔄 API Endpoints

### Öneriler API
```
POST /api/suggestions
Content-Type: application/json

{
  "question": "Kullanıcının sorusu"
}
```

**Response**:
```json
{
  "isSuccess": true,
  "message": "Öneriler başarıyla getirildi",
  "data": {
    "suggestions": [
      "Öneri 1",
      "Öneri 2",
      "Öneri 3",
      "Öneri 4",
      "Öneri 5"
    ]
  }
}
```

### Health Check
```
GET /api/health
```

## 🎯 Nasıl Çalışır?

1. **Kullanıcı soru sorar** (örn: "Kripto nedir?")
2. **Sistem soruyu analiz eder** ve anahtar kelimeleri bulur
3. **API'den öneriler çekilir** veya yerel veritabanından alınır
4. **Konuya özel öneriler** kullanıcıya sunulur
5. **Her soru için farklı öneriler** gösterilir

## 🚀 Geliştirme

### Yeni Kategori Ekleme
`backend/suggestions-api.js` dosyasında `suggestionsDatabase` objesine yeni kategori ekleyin:

```javascript
'yeni_kategori': [
  'Öneri 1',
  'Öneri 2',
  'Öneri 3'
]
```

### Frontend'de Öneri Görünümü
`src/app/home/chat/chat.page.html` dosyasında öneri görünümünü özelleştirin.

## 📝 Lisans

MIT License

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Commit yapın (`git commit -m 'Add some AmazingFeature'`)
4. Push yapın (`git push origin feature/AmazingFeature`)
5. Pull Request oluşturun

## 📞 İletişim

Genex AI - [info@geneks.com.tr](mailto:info@geneks.com.tr)

