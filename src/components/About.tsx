import waterDetail from "@/assets/water-detail.jpg";
import coffeeDetail from "@/assets/coffee-detail.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  
  return <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <div className="h-px w-16 bg-gold-luxury mx-auto mb-4" />
              <p className="text-gold-luxury text-sm uppercase tracking-widest font-medium">
                {t.aboutLabel}
              </p>
            </div>
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-navy-dark mb-6">
              {t.aboutTitle}
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {t.aboutDescription}
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-2xl font-heading font-semibold text-navy-dark">
                {t.aboutFeature1Title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t.aboutFeature1Desc}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {t.aboutFeature2Desc}
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="text-center p-6 bg-muted rounded-lg">
                  <div className="text-3xl font-heading font-bold text-gold-luxury mb-2">{t.aboutYear}</div>
                  <div className="text-sm text-muted-foreground">{t.aboutYearLabel}</div>
                </div>
                <div className="text-center p-6 bg-muted rounded-lg">
                  <div className="text-3xl font-heading font-bold text-gold-luxury mb-2">{t.aboutFirst}</div>
                  <div className="text-sm text-muted-foreground">{t.aboutFirstLabel}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 animate-scale-in">
              <img src={waterDetail} alt="Premium hotel amenities - Hotel Centar water service" className="w-full h-64 object-cover rounded-lg luxury-shadow" />
              <img src={coffeeDetail} alt="Luxury coffee service at Hotel Centar" className="w-full h-64 object-cover rounded-lg luxury-shadow mt-8" />
            </div>
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-3 gap-8 pt-12 border-t border-gold-luxury/20">
            <div className="text-center animate-fade-in-up">
              <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-navy-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="font-heading font-semibold text-navy-dark mb-2">{t.aboutFeature2Title}</h4>
              <p className="text-sm text-muted-foreground">
                {t.locationDescription}
              </p>
            </div>

            <div className="text-center animate-fade-in-up" style={{
            animationDelay: "0.1s"
          }}>
              <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-navy-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-heading font-semibold text-navy-dark mb-2">{t.aboutModernDesignTitle}</h4>
              <p className="text-sm text-muted-foreground">
                {t.aboutModernDesignDesc}
              </p>
            </div>

            <div className="text-center animate-fade-in-up" style={{
            animationDelay: "0.2s"
          }}>
              <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-navy-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
              </div>
              <h4 className="font-heading font-semibold text-navy-dark mb-2">{t.aboutExceptionalServiceTitle}</h4>
              <p className="text-sm text-muted-foreground">
                {t.aboutExceptionalServiceDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default About;