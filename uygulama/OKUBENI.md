# Pöti Salon — iOS uygulaması

Bu klasör, web oyunlarını (repo kökündeki dosyalar) gerçek bir iPhone uygulamasına çevirir.
Uygulama internetsiz çalışır; **Yakındakilerle oyna** telefonları Bluetooth / eşler arası Wi-Fi ile bağlar (Apple MultipeerConnectivity, sunucu yok).

## Mac'te bir kez yapılacaklar
1. Xcode'u App Store'dan kur, açıp ek bileşenleri yüklemesine izin ver.
2. Terminal: `cd uygulama && npm install && npx cap add ios`
3. `ios-eklenti/` içindeki iki Swift dosyasını Xcode'da **App/App** klasörüne sürükle ("Copy items if needed"). `Main.storyboard` içinde Bridge View Controller'ın **Custom Class** alanını `SalonViewController` yap.
4. `ios/App/App/Info.plist` içine ekle:
   - `NSLocalNetworkUsageDescription` → "Yakındaki arkadaşlarınla internetsiz oynamak için"
   - `NSBluetoothAlwaysUsageDescription` → "Yakındaki arkadaşlarınla internetsiz oynamak için"
   - `NSBonjourServices` → `_poti-salon._tcp`, `_poti-salon._udp`
5. Xcode › Signing & Capabilities › Team: kendi Apple Developer hesabını seç.

## Her güncellemede
`npm run ios` → oyunları kopyalar, Xcode'u açar → ▶︎ ile telefonda dene, **Product › Archive** ile TestFlight'a gönder.

## Notlar
- Paket kimliği: `com.bertanozzy.potisalon` (istersen değiştirilebilir).
- Veri telefonun içinde kalır; yedek ve ebeveyn kontrolü kendi Google hesabındaki ev uygulaması sunucusunu kullanır.
