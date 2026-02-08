import { MapPin, Phone, Mail, Facebook, Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import halalLogo from "@/assets/halal-certified.png";

const Footer = () => {
  const { t, language } = useLanguage();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { labelBA: "Početna", labelEN: "Home", id: "hero" },
    { labelBA: "Sobe", labelEN: "Rooms", id: "rooms" },
    { labelBA: "Pizzeria", labelEN: "Pizzeria", id: "pizzeria" },
    { labelBA: "Galerija", labelEN: "Gallery", id: "gallery" },
    { labelBA: "Kontakt", labelEN: "Contact", id: "contact" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-navy-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand Column */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-heading font-bold text-gold-luxury mb-4">
                HOTEL CENTAR
              </h3>
              <img
                src={halalLogo}
                alt="Halal Certified"
                className="w-20 h-20 object-contain mb-4"
              />
              <p className="text-white/70 mb-6 leading-relaxed">
                {t.footerAbout}
              </p>
              <div className="flex gap-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-navy-royal hover:bg-gold-luxury rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                >
                  <Facebook size={20} className="text-gold-luxury group-hover:text-navy-dark transition-colors" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-navy-royal hover:bg-gold-luxury rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                >
                  <Instagram size={20} className="text-gold-luxury group-hover:text-navy-dark transition-colors" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-semibold text-gold-luxury mb-4">
                {language === "BA" ? "Brzi Linkovi" : "Quick Links"}
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-white/70 hover:text-gold-luxury transition-colors text-sm"
                    >
                      {language === "BA" ? link.labelBA : link.labelEN}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-heading font-semibold text-gold-luxury mb-4">
                {language === "BA" ? "Kontakt" : "Contact"}
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-gold-luxury flex-shrink-0 mt-1" />
                  <span className="text-sm text-white/70">
                    City Center<br />
                    Sanski Most, BiH
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-gold-luxury flex-shrink-0" />
                  <a href="tel:+38761652800" className="text-sm text-white/70 hover:text-gold-luxury transition-colors">
                    061 652 800
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-gold-luxury flex-shrink-0" />
                  <a href="mailto:info@hotelcentar.ba" className="text-sm text-white/70 hover:text-gold-luxury transition-colors">
                    info@hotelcentar.ba
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gold-luxury/20 mb-8" />

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>
              © {currentYear} Hotel Centar. {language === "BA" ? "Sva prava zadržana." : "All rights reserved."}
            </p>
            <p className="text-gold-luxury/60">
              {language === "BA" ? "Kreirano s izvrsnošću u Sanskom Mostu" : "Crafted with excellence in Sanski Most"}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
