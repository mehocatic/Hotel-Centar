import pizzeria1 from "@/assets/pizzeria-1.jpg";
import pizzeria2 from "@/assets/pizzeria-2.jpg";
import pizzeria3 from "@/assets/pizzeria-3.jpg";
import pizzeria4 from "@/assets/pizzeria-4.jpg";
import { useLanguage } from "@/contexts/LanguageContext";
import halalLogo from "@/assets/halal-certified.png";

const pizzeriaImages = [
  { src: pizzeria1, alt: "Pizzeria Centar interior - Modern luxury dining" },
  { src: pizzeria2, alt: "Pizzeria Centar bar area - Premium seating" },
  { src: pizzeria3, alt: "Hotel Centar lounge - Contemporary design" },
  { src: pizzeria4, alt: "Hotel Centar entrance - Elegant reception" },
];

const Pizzeria = () => {
  const { t } = useLanguage();

  return (
    <section id="pizzeria" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Title and Description */}
          <div className="mb-12 animate-fade-in text-center max-w-3xl mx-auto">
            <div className="inline-block mb-4">
              <div className="h-px w-16 bg-gold-luxury mb-4 mx-auto" />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-navy-dark mb-4">
              {t.pizzeriaTitle}
            </h2>
            <p className="text-xl md:text-2xl text-gold-luxury font-light mb-6">
              {t.pizzeriaSubtitle}
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              {t.pizzeriaDescription}
            </p>
            {/* HALAL Logo */}
            <div className="flex justify-center mt-6">
              <img 
                src={halalLogo} 
                alt="Halal Certified" 
                className="w-16 h-16 object-contain opacity-90"
              />
            </div>
          </div>

          {/* 2x2 Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {pizzeriaImages.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-[18px] animate-fade-in-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 md:h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Subtle gold glow shadow */}
                <div className="absolute inset-0 rounded-[18px] shadow-[0_0_30px_rgba(212,160,20,0.15)] pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block">
                <div className="h-px w-16 bg-gold-luxury mb-4" />
                <p className="text-gold-luxury text-sm uppercase tracking-widest font-medium">
                  {t.pizzeriaLabel}
                </p>
              </div>
              
              <h3 className="text-3xl font-heading font-bold text-navy-dark">
                {t.pizzeriaArchTitle}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {t.pizzeriaArchDesc}
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gold-luxury rounded-full mt-2" />
                  <div>
                    <h4 className="font-semibold text-navy-dark mb-1">{t.pizzeriaFeature1Title}</h4>
                    <p className="text-sm text-muted-foreground">{t.pizzeriaFeature1Desc}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gold-luxury rounded-full mt-2" />
                  <div>
                    <h4 className="font-semibold text-navy-dark mb-1">{t.pizzeriaFeature2Title}</h4>
                    <p className="text-sm text-muted-foreground">{t.pizzeriaFeature2Desc}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gold-luxury rounded-full mt-2" />
                  <div>
                    <h4 className="font-semibold text-navy-dark mb-1">{t.pizzeriaFeature3Title}</h4>
                    <p className="text-sm text-muted-foreground">{t.pizzeriaFeature3Desc}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-fade-in-up">
              <img
                src={pizzeria1}
                alt="Pizzeria Centar bar area - Luxury dining environment"
                className="w-full h-[500px] object-cover rounded-[18px] shadow-[0_10px_40px_rgba(212,160,20,0.2)]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pizzeria;