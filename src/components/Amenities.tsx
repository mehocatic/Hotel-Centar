import { Wifi, Car, Clock, Wind, Shield, Bed, MapPin, Utensils } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Amenities = () => {
  const { t } = useLanguage();

  const amenities = [
    {
      icon: Car,
      title: t.amenityParking,
      description: t.amenityParkingDesc,
    },
    {
      icon: Wifi,
      title: t.amenityWifi,
      description: t.amenityWifiDesc,
    },
    {
      icon: Clock,
      title: t.amenityReception,
      description: t.amenityReceptionDesc,
    },
    {
      icon: Wind,
      title: t.amenityAC,
      description: t.amenityACDesc,
    },
    {
      icon: Bed,
      title: t.amenityPremium,
      description: t.amenityPremiumDesc,
    },
    {
      icon: Shield,
      title: t.amenitySecurity,
      description: t.amenitySecurityDesc,
    },
    {
      icon: Utensils,
      title: t.amenityDining,
      description: t.amenityDiningDesc,
    },
    {
      icon: MapPin,
      title: t.amenityLocation,
      description: t.amenityLocationDesc,
    },
  ];
  return (
    <section className="py-24 bg-navy-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <div className="h-px w-16 bg-gold-luxury mx-auto mb-4" />
              <p className="text-gold-luxury text-sm uppercase tracking-widest font-medium">
                {t.amenitiesLabel}
              </p>
            </div>
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
              {t.amenitiesTitle}
            </h2>
            <p className="text-lg text-white/70 max-w-3xl mx-auto">
              {t.amenitiesDescription}
            </p>
          </div>

          {/* Amenities Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className="group text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-gold-luxury to-amber-600 rounded-full flex items-center justify-center mx-auto transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-xl shadow-gold-luxury/60">
                    <amenity.icon className="w-10 h-10 text-navy-dark" strokeWidth={2.5} />
                  </div>
                  {/* Decorative ring */}
                  <div className="absolute inset-0 w-20 h-20 border-2 border-gold-luxury/50 rounded-full mx-auto group-hover:animate-pulse" />
                </div>
                
                <h3 className="text-lg font-heading font-semibold text-white mb-2 group-hover:text-gold-luxury transition-colors">
                  {amenity.title}
                </h3>
                
                <p className="text-sm text-white/60 leading-relaxed">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16 pt-16 border-t border-gold-luxury/20 animate-fade-in-up">
            <p className="text-white/70 text-lg mb-2">
              {t.amenitiesBottomText1}
            </p>
            <p className="text-gold-luxury font-heading text-2xl font-semibold">
              {t.amenitiesBottomText2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;
