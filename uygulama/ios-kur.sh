#!/bin/bash
# Pöti Salon iOS projesini tek komutla hazırlar. Mac'te: bash ios-kur.sh
set -e
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "❌ Node.js yok. https://nodejs.org adresinden LTS sürümünü kur, sonra tekrar çalıştır."; exit 1; }
echo "1/5 Paketler kuruluyor…"; npm install --silent
echo "2/5 Oyunlar kopyalanıyor…"; node hazirla.js
if [ ! -d ios ]; then echo "3/5 iOS projesi oluşturuluyor…"; npx cap add ios --packagemanager SPM; else echo "3/5 iOS projesi zaten var"; fi
npx cap sync ios
APP=ios/App/App
echo "4/5 Yakın oyun eklentisi ekleniyor…"
if ! grep -q "class YakinPlugin" "$APP/AppDelegate.swift"; then
  { echo "import MultipeerConnectivity"; cat "$APP/AppDelegate.swift"; echo; grep -v '^import ' ios-eklenti/YakinPlugin.swift; echo; grep -v '^import ' ios-eklenti/SalonViewController.swift; } > /tmp/ad.swift
  mv /tmp/ad.swift "$APP/AppDelegate.swift"
fi
sed -i '' 's/customClass="CAPBridgeViewController" customModule="Capacitor"/customClass="SalonViewController" customModule="App" customModuleProvider="target"/' "$APP/Base.lproj/Main.storyboard"
P="$APP/Info.plist"; PB=/usr/libexec/PlistBuddy
ek(){ $PB -c "Delete :$1" "$P" 2>/dev/null || true; $PB -c "Add :$1 string $2" "$P"; }
ek NSLocalNetworkUsageDescription "Yakındaki arkadaşlarınla internetsiz oynamak için"
ek NSBluetoothAlwaysUsageDescription "Yakındaki arkadaşlarınla internetsiz oynamak için"
$PB -c "Delete :NSBonjourServices" "$P" 2>/dev/null || true
$PB -c "Add :NSBonjourServices array" "$P"; $PB -c "Add :NSBonjourServices:0 string _poti-salon._tcp" "$P"; $PB -c "Add :NSBonjourServices:1 string _poti-salon._udp" "$P"
echo "5/5 Xcode açılıyor…"; npx cap open ios
echo "✅ Hazır. Xcode'da: App › Signing & Capabilities › Team = kendi Apple hesabın, sonra telefonunu seçip ▶︎"
