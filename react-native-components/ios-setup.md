# iOS Kurulum Rehberi

## Ön Gereksinimler

### 1. macOS ve Xcode
- macOS 12.0 veya üzeri
- Xcode 14.0 veya üzeri (App Store'dan indirin)
- Xcode Command Line Tools

### 2. Homebrew (Paket Yöneticisi)
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### 3. Node.js ve Watchman
```bash
# Node.js (v18 veya üzeri)
brew install node

# Watchman
brew install watchman
```

### 4. React Native CLI
```bash
npm install -g @react-native-community/cli
```

## Proje Kurulumu

### 1. Yeni React Native Projesi Oluşturma
```bash
# TypeScript template ile proje oluştur
npx react-native@latest init ChatbotApp --template react-native-template-typescript

# Proje dizinine git
cd ChatbotApp
```

### 2. iOS Bağımlılıklarını Yükleme
```bash
# iOS dizinine git
cd ios

# CocoaPods bağımlılıklarını yükle
pod install

# Ana dizine geri dön
cd ..
```

### 3. Gerekli Paketleri Yükleme
```bash
# React Native Vector Icons
npm install react-native-vector-icons

# Async Storage
npm install @react-native-async-storage/async-storage

# Safe Area Context
npm install react-native-safe-area-context

# iOS için tekrar pod install
cd ios && pod install && cd ..
```

## iOS Simulator'da Çalıştırma

### 1. Simulator'ı Başlatma
```bash
# Varsayılan simulator'da çalıştır
npx react-native run-ios

# Belirli bir simulator'da çalıştır
npx react-native run-ios --simulator="iPhone 15 Pro"

# Mevcut simulator'ları listele
xcrun simctl list devices
```

### 2. Manuel Başlatma
```bash
# Metro bundler'ı başlat
npx react-native start

# Yeni terminal'de iOS simulator'ı başlat
npx react-native run-ios
```

## Gerçek iOS Cihazında Test

### 1. Apple Developer Hesabı
- Apple Developer Program üyeliği gerekli
- https://developer.apple.com/

### 2. Cihaz Kurulumu
```bash
# Cihazı USB ile bağla
# Xcode'da cihazı seç
# Trust this computer seçeneğini onayla
```

### 3. Code Signing
- Xcode'da proje ayarlarını aç
- Signing & Capabilities sekmesine git
- Team seç ve Bundle Identifier ayarla

## Yaygın Sorunlar ve Çözümler

### 1. Pod Install Hatası
```bash
# Pod cache'ini temizle
pod cache clean --all

# Podfile.lock'ı sil
rm ios/Podfile.lock

# Tekrar pod install
cd ios && pod install && cd ..
```

### 2. Metro Bundler Hatası
```bash
# Metro cache'ini temizle
npx react-native start --reset-cache

# Watchman cache'ini temizle
watchman watch-del-all
```

### 3. Build Hatası
```bash
# Xcode'da Clean Build Folder
# Product > Clean Build Folder

# Derived Data'yı temizle
rm -rf ~/Library/Developer/Xcode/DerivedData
```

## App Store'a Yükleme

### 1. Release Build
```bash
# Release build oluştur
cd ios
xcodebuild -workspace ChatbotApp.xcworkspace -scheme ChatbotApp -configuration Release -destination generic/platform=iOS -archivePath ChatbotApp.xcarchive archive
```

### 2. App Store Connect
- https://appstoreconnect.apple.com/
- Yeni app oluştur
- Build yükle
- Metadata ve screenshot'ları ekle
- Review için gönder

## Ek Kaynaklar

- [React Native iOS Setup](https://reactnative.dev/docs/environment-setup)
- [Apple Developer Documentation](https://developer.apple.com/documentation/)
- [React Native Vector Icons](https://github.com/oblador/react-native-vector-icons)
- [React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context) 