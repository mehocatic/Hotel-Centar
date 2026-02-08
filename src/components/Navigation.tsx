import { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate, useLocation } from "react-router-dom";

const Navigation = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    // If not on homepage, navigate to homepage first
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation and scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      // Already on homepage, just scroll
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      scrollToSection('hero');
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: t.navHome, id: "hero" },
    { label: t.navRooms, id: "rooms" },
    { label: t.navPizzeria, id: "pizzeria" },
    { label: t.navGallery, id: "gallery" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-navy-dark/95 backdrop-blur-md shadow-luxury" : "bg-navy-dark/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={handleLogoClick}
            className="text-2xl font-heading font-bold text-gold-luxury hover:text-gold-bright transition-colors"
          >
            HOTEL CENTAR
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-white hover:text-gold-luxury transition-colors relative group font-medium text-shadow-sm"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-luxury transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-gold-luxury hover:bg-gold-bright text-navy-dark font-semibold px-6"
            >
              {language === "BA" ? "Kontakt" : "Contact"}
            </Button>
            
            {/* Language Toggle */}
            <div className="flex items-center gap-2 ml-2 pl-2 border-l border-gold-luxury/30">
              <Globe className="w-4 h-4 text-gold-luxury" />
              <button
                onClick={() => setLanguage('BA')}
                className={`px-2 py-1 text-sm font-semibold transition-colors ${
                  language === 'BA' ? 'text-gold-luxury' : 'text-white/60 hover:text-white'
                }`}
              >
                BA
              </button>
              <span className="text-gold-luxury/40">|</span>
              <button
                onClick={() => setLanguage('ENG')}
                className={`px-2 py-1 text-sm font-semibold transition-colors ${
                  language === 'ENG' ? 'text-gold-luxury' : 'text-white/60 hover:text-white'
                }`}
              >
                ENG
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gold-luxury hover:text-gold-bright p-2 transition-colors"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-navy-dark/98 backdrop-blur-md border-t border-gold-luxury/20">
          <div className="container mx-auto px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="block w-full text-left text-white hover:text-gold-luxury transition-colors py-2 font-medium"
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => scrollToSection("contact")}
              className="w-full bg-gold-luxury hover:bg-gold-bright text-navy-dark font-semibold"
            >
              {language === "BA" ? "Kontakt" : "Contact"}
            </Button>
            
            {/* Language Toggle Mobile */}
            <div className="flex items-center justify-center gap-3 pt-4 border-t border-gold-luxury/20">
              <Globe className="w-4 h-4 text-gold-luxury" />
              <button
                onClick={() => {
                  setLanguage('BA');
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-1 text-sm font-semibold transition-colors ${
                  language === 'BA' ? 'text-gold-luxury' : 'text-white/60'
                }`}
              >
                BA
              </button>
              <span className="text-gold-luxury/40">|</span>
              <button
                onClick={() => {
                  setLanguage('ENG');
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-1 text-sm font-semibold transition-colors ${
                  language === 'ENG' ? 'text-gold-luxury' : 'text-white/60'
                }`}
              >
                ENG
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
