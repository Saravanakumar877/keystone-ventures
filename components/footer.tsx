import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary text-white py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">KEYSTONE VENTURES</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Premium real estate developments creating lasting value and growth across Chennai and surrounding areas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#home" className="hover:text-secondary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-secondary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-secondary transition-colors">
                  Properties
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-secondary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p>Plot No.1, Villa B,</p>
                  <p>1st Avenue, Kuthubi Complex,</p>
                  <p>Vettuvankeni,</p>
                  <p>Chennai - 600041</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Reach Out</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start gap-3">
                <Phone size={20} className="mt-0.5 flex-shrink-0" />
                <div className="text-sm space-y-1">
                  <p>9500269869</p>
                  <p>9500269867</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={20} className="mt-0.5 flex-shrink-0" />
                <span className="text-sm">info@keystoneventures.net</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-300 text-sm">
            <p>&copy; 2025 Keystone Ventures. All rights reserved. | Web: www.keystoneventures.net</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-secondary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-secondary transition-colors">
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
