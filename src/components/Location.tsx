import { MapPin, Phone, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import halalLogo from "@/assets/halal-certified.png";

const Location = () => {
  const { t } = useLanguage();
  
  return (
    <section id="location" className="py-24 bg-navy-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <div className="h-px w-16 bg-gold-luxury mx-auto mb-4" />
              <p className="text-gold-luxury text-sm uppercase tracking-widest font-medium">
                {t.locationLabel}
              </p>
            </div>
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
              {t.locationTitle}
            </h2>
            <p className="text-lg text-white/70 max-w-3xl mx-auto">
              {t.locationDescription}
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Map */}
            <div className="animate-fade-in">
              <div className="relative h-[400px] lg:h-[500px] rounded-xl overflow-hidden luxury-shadow border-2 border-gold-luxury/20">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2867.7256!2d16.66333804795626!3d44.76561327277553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDQ1JzU2LjIiTiAxNsKwMzknNDguMCJF!5e0!3m2!1sen!2sba!4v1234567890&style=feature:all|element:geometry|color:0x212121&style=feature:all|element:labels.text.fill|color:0x746855&style=feature:all|element:labels.text.stroke|color:0x212121"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Hotel Centar Location Map"
                  className="transition-all duration-500"
                />
                <div className="absolute top-4 left-4 bg-navy-dark/90 backdrop-blur-sm px-4 py-2 rounded-lg border border-gold-luxury/30">
                  <p className="text-gold-luxury font-semibold text-sm">Hotel Centar</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8 animate-fade-in-up">
              <div>
                <h3 className="text-2xl font-heading font-bold text-white mb-6">
                  {t.locationVisitTitle}
                </h3>
                <p className="text-white/70 leading-relaxed mb-8">
                  {t.locationVisitDesc}
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-6 bg-navy-royal rounded-lg border border-gold-luxury/20 hover:border-gold-luxury transition-colors group">
                  <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-navy-dark" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-white mb-2">{t.locationAddress}</h4>
                    <p className="text-white/70 text-sm">
                      {t.locationAddressText}<br />
                      Bosnia and Herzegovina
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-navy-royal rounded-lg border border-gold-luxury/20 hover:border-gold-luxury transition-colors group">
                  <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-navy-dark" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-white mb-2">{t.locationPhone}</h4>
                    <p className="text-white/70 text-sm">
                      {t.locationPhoneText}
                    </p>
                    <p className="text-gold-luxury text-xs mt-1">
                      {t.locationPhoneNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-navy-royal rounded-lg border border-gold-luxury/20 hover:border-gold-luxury transition-colors group">
                  <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-navy-dark" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-white mb-2">{t.locationEmail}</h4>
                    <p className="text-white/70 text-sm">
                      {t.locationEmailText}
                    </p>
                    <p className="text-gold-luxury text-xs mt-1">
                      {t.locationEmailNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Features - Two Cards */}
              <div className="grid md:grid-cols-2 gap-4 pt-4">
                <div className="bg-navy-dark border-2 border-gold-luxury/30 rounded-xl p-6 hover:border-gold-luxury transition-all duration-300 luxury-shadow hover:scale-105 flex flex-col items-center justify-center text-center min-h-[140px]">
                  <h4 className="text-2xl font-heading font-bold text-gold-luxury mb-2">
                    {t.locationParkingTitle}
                  </h4>
                  <p className="text-white/80 text-sm">
                    {t.locationParkingText}
                  </p>
                </div>
                <div className="bg-navy-dark border-2 border-gold-luxury/30 rounded-xl p-6 hover:border-gold-luxury transition-all duration-300 luxury-shadow hover:scale-105 flex items-center justify-center min-h-[140px]">
                  <img 
                    src={halalLogo} 
                    alt="Halal Certified" 
                    className="w-32 h-32 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
