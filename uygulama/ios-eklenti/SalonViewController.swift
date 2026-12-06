// Yerel "Yakin" eklentisini Capacitor'a tanıtır.
// Main.storyboard'da Bridge View Controller'ın sınıfını "SalonViewController" yap.
import UIKit
import Capacitor

class SalonViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(YakinPlugin())
    }
}
