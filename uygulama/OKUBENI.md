# Pöti Salon — iOS uygulaması

Web oyunlarını gerçek bir iPhone uygulamasına çevirir. Uygulama internetsiz çalışır; **Yakındakilerle oyna** telefonları Bluetooth / Wi-Fi ile bağlar (Apple MultipeerConnectivity, sunucu yok).

## İlk kurulum (bir kez)
1. Xcode'u aç, lisansı kabul et, iOS bileşenini indirmesine izin ver.
2. Node.js LTS kur: https://nodejs.org
3. Terminal:
   ```
   git clone https://github.com/bertanozzy/petit-salon.git
   bash petit-salon/uygulama/ios-kur.sh
   ```
4. Xcode › Settings › Accounts › **+** ile Apple hesabına gir.
5. Soldan **App** › Signing & Capabilities › **Team**: kendi hesabın.
6. iPhone'u kabloyla bağla, üstten telefonunu seç, ▶︎. (İlk seferde telefonda Ayarlar › Gizlilik ve Güvenlik › **Geliştirici Modu**'nu aç.)

## Güncelleme
```
cd petit-salon && git pull && bash uygulama/ios-kur.sh
```
TestFlight için: Xcode › Product › **Archive** › Distribute App.
