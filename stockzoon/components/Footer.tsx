import { TrendingUp, Mail, Phone, MapPin, Share2, MessageCircle, Play, Camera } from "lucide-react"

export default function Footer() {
  const quickLinks = ["Home", "About", "Services", "Pricing", "Contact"]
  const services = [
    "Intraday Calls",
    "Swing Trading",
    "F&O Advisory",
    "Portfolio Management",
    "Market Research",
  ]

  return (
    <footer className="bg-[#0B0F19] border-t border-gray-800 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-8 h-8 text-electric-blue" />
              <span className="text-2xl font-bold gradient-text">STOCKZOON</span>
            </div>
            <p className="text-gray-400 mb-6">
              Trade Smarter. Grow Faster. India's premium stock market advisory platform powered by AI.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-electric-blue transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-electric-blue transition-colors">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-electric-blue transition-colors">
                <Play className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-electric-blue transition-colors">
                <Camera className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-electric-blue transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-400 hover:text-electric-blue transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-electric-blue" />
                <span>support@stockzoon.com</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-electric-blue" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-electric-blue" />
                <span>Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 STOCKZOON. All rights reserved.
            </p>
            <div className="text-gray-400 text-xs text-center md:text-right max-w-2xl">
              <p className="mb-2">
                <strong>Disclaimer:</strong> Stock market investments are subject to market risks. Past performance is not indicative of future returns. Please read all related documents carefully before investing.
              </p>
              <p>
                SEBI Registered Research Analyst | Registration No: INH000XXXXX
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
