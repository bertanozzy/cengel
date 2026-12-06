// Pöti Salon — "Yakin" Capacitor eklentisi
// Telefonları internetsiz (Bluetooth + esler arası Wi-Fi) birbirine bağlar: Apple MultipeerConnectivity.
// JS tarafı: ../../yakin.js (YerelTasiyici). Olaylar: katilmaIstegi, baglandi, koptu, mesaj, bulundu, kayboldu.
import Foundation
import Capacitor
import MultipeerConnectivity

@objc(YakinPlugin)
public class YakinPlugin: CAPPlugin, CAPBridgedPlugin, MCSessionDelegate, MCNearbyServiceAdvertiserDelegate, MCNearbyServiceBrowserDelegate {
    public let identifier = "YakinPlugin"
    public let jsName = "Yakin"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "masaAc", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ara", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "katil", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "istegiYanitla", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "gonder", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "kapat", returnType: CAPPluginReturnPromise)
    ]
    private let servis = "poti-salon"          // Info.plist NSBonjourServices: _poti-salon._tcp ve _poti-salon._udp
    private var ben: MCPeerID?
    private var oturum: MCSession?
    private var ilanci: MCNearbyServiceAdvertiser?
    private var arayici: MCNearbyServiceBrowser?
    private var esler: [String: MCPeerID] = [:]
    private var bekleyen: [String: (Bool, MCSession?) -> Void] = [:]
    private var kisiSayisi = 1

    private func kimlik(_ p: MCPeerID) -> String { return "\(p.displayName)#\(p.hash)" }
    private func hazirla(ad: String) {
        kapatHepsi()
        let p = MCPeerID(displayName: String(ad.prefix(30)).isEmpty ? UIDevice.current.name : String(ad.prefix(30)))
        ben = p
        let o = MCSession(peer: p, securityIdentity: nil, encryptionPreference: .required)
        o.delegate = self
        oturum = o
    }
    private func kapatHepsi() {
        ilanci?.stopAdvertisingPeer(); arayici?.stopBrowsingForPeers(); oturum?.disconnect()
        ilanci = nil; arayici = nil; oturum = nil; esler = [:]; bekleyen = [:]; kisiSayisi = 1
    }

    // Masa aç (ev sahibi): yakındaki telefonlara "oyun + ad" ilanı verir
    @objc func masaAc(_ call: CAPPluginCall) {
        let ad = call.getString("ad") ?? "Masa"; let oyun = call.getString("oyun") ?? "okey"
        hazirla(ad: ad)
        guard let p = ben else { call.reject("hazırlanamadı"); return }
        let i = MCNearbyServiceAdvertiser(peer: p, discoveryInfo: ["oyun": oyun, "kisi": "1"], serviceType: servis)
        i.delegate = self; i.startAdvertisingPeer(); ilanci = i
        call.resolve()
    }
    // Ara (misafir)
    private var arananOyun = ""
    @objc func ara(_ call: CAPPluginCall) {
        arananOyun = call.getString("oyun") ?? "okey"
        hazirla(ad: UIDevice.current.name)
        guard let p = ben else { call.reject("hazırlanamadı"); return }
        let b = MCNearbyServiceBrowser(peer: p, serviceType: servis); b.delegate = self; b.startBrowsingForPeers(); arayici = b
        call.resolve()
    }
    @objc func katil(_ call: CAPPluginCall) {
        guard let id = call.getString("peer"), let hedef = esler[id], let o = oturum, let b = arayici else { call.reject("masa bulunamadı"); return }
        let bilgi = (call.getString("bilgi") ?? "{}").data(using: .utf8)
        b.invitePeer(hedef, to: o, withContext: bilgi, timeout: 30)
        call.resolve()
    }
    @objc func istegiYanitla(_ call: CAPPluginCall) {
        guard let id = call.getString("peer"), let cevap = bekleyen.removeValue(forKey: id) else { call.resolve(); return }
        let kabul = call.getBool("kabul") ?? false
        cevap(kabul, kabul ? oturum : nil)
        if kabul { kisiSayisi += 1 }
        call.resolve()
    }
    @objc func gonder(_ call: CAPPluginCall) {
        guard let o = oturum, let veri = (call.getString("veri") ?? "").data(using: .utf8) else { call.resolve(); return }
        let id = call.getString("peer") ?? ""
        let hedefler = id.isEmpty ? o.connectedPeers : o.connectedPeers.filter { kimlik($0) == id }
        if !hedefler.isEmpty { try? o.send(veri, toPeers: hedefler, with: .reliable) }
        call.resolve()
    }
    @objc func kapat(_ call: CAPPluginCall) { kapatHepsi(); call.resolve() }

    // MARK: ilan veren
    public func advertiser(_ advertiser: MCNearbyServiceAdvertiser, didReceiveInvitationFromPeer peerID: MCPeerID, withContext context: Data?, invitationHandler: @escaping (Bool, MCSession?) -> Void) {
        let id = kimlik(peerID); esler[id] = peerID; bekleyen[id] = invitationHandler
        let bilgi = context.flatMap { String(data: $0, encoding: .utf8) } ?? "{}"
        notifyListeners("katilmaIstegi", data: ["peer": id, "ad": peerID.displayName, "bilgi": bilgi])
    }
    // MARK: arayan
    public func browser(_ browser: MCNearbyServiceBrowser, foundPeer peerID: MCPeerID, withDiscoveryInfo info: [String: String]?) {
        guard (info?["oyun"] ?? "") == arananOyun else { return }
        let id = kimlik(peerID); esler[id] = peerID
        notifyListeners("bulundu", data: ["peer": id, "ad": peerID.displayName, "kisi": info?["kisi"] ?? "1"])
    }
    public func browser(_ browser: MCNearbyServiceBrowser, lostPeer peerID: MCPeerID) {
        notifyListeners("kayboldu", data: ["peer": kimlik(peerID)])
    }
    // MARK: oturum
    public func session(_ session: MCSession, peer peerID: MCPeerID, didChange state: MCSessionState) {
        let id = kimlik(peerID); esler[id] = peerID
        DispatchQueue.main.async {
            switch state {
            case .connected: self.notifyListeners("baglandi", data: ["peer": id])
            case .notConnected: self.notifyListeners("koptu", data: ["peer": id])
            default: break
            }
        }
    }
    public func session(_ session: MCSession, didReceive data: Data, fromPeer peerID: MCPeerID) {
        let metin = String(data: data, encoding: .utf8) ?? ""
        let id = kimlik(peerID)
        DispatchQueue.main.async { self.notifyListeners("mesaj", data: ["peer": id, "veri": metin]) }
    }
    public func session(_ session: MCSession, didReceive stream: InputStream, withName streamName: String, fromPeer peerID: MCPeerID) {}
    public func session(_ session: MCSession, didStartReceivingResourceWithName resourceName: String, fromPeer peerID: MCPeerID, with progress: Progress) {}
    public func session(_ session: MCSession, didFinishReceivingResourceWithName resourceName: String, fromPeer peerID: MCPeerID, at localURL: URL?, withError error: Error?) {}
}
