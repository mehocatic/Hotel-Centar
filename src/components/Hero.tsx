import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import hotelMain from "@/assets/hotel-main.jpg";

const Hero = () => {
  const { t } = useLanguage();
  const [offsetY, setOffsetY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    // Trigger animations after mount
    const timer = setTimeout(() => setIsLoaded(true), 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const scrollToRooms = () => {
    document.getElementById("rooms")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const scrollToLocation = () => {
    const locationSection = document.getElementById("location");
    if (locationSection) {
      const offsetTop = locationSection.offsetTop;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Cinematic Background Image with slow zoom */}
      <div
        className={`absolute inset-0 w-full h-full transition-all duration-[2000ms] ease-out ${isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.02]"
          }`}
        style={{
          transform: `translateY(${offsetY * 0.4}px) scale(${isLoaded ? 1 : 1.02})`,
          willChange: "transform, opacity"
        }}
      >
        <img
          src={hotelMain}
          alt="Hotel Centar Exterior - Modern Luxury Hotel in Sanski Most"
          className="w-full h-[120%] object-cover"
          loading="eager"
        />
        {/* Navy blue overlay */}
        <div className="absolute inset-0 bg-[#0F1F49]/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div>
            {/* Gold divider line */}
            <div
              className={`inline-block mb-6 transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"
                }`}
              style={{ transitionDelay: "0.4s" }}
            >
              <div className="h-px w-16 bg-gold-luxury mx-auto mb-6" />
            </div>

            {/* Title with animated gold underline */}
            <div
              className={`transition-all duration-[850ms] ${isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
                }`}
              style={{
                transitionDelay: "0.4s",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
              }}
            >
              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold text-white mb-2 leading-tight"
                style={{ textShadow: "0 2px 8px rgba(0, 0, 0, 0.4)" }}
              >
                {t.heroTitle}
              </h1>

              {/* Animated gold underline */}
              <div className="flex justify-center mb-6">
                <div
                  className={`h-[2px] bg-[#D4A014] transition-all duration-[900ms] ease-in-out ${isLoaded ? "w-32 sm:w-40" : "w-0"
                    }`}
                  style={{ transitionDelay: "0.7s" }}
                />
              </div>
            </div>

            {/* Subtitle */}
            <p
              className={`text-xl sm:text-2xl lg:text-3xl font-light text-gold-luxury mb-4 transition-all duration-[850ms] ${isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
                }`}
              style={{
                textShadow: "0 2px 6px rgba(0, 0, 0, 0.3)",
                transitionDelay: "0.55s",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
              }}
            >
              {t.heroSubtitle}
            </p>

            {/* Welcome text */}
            <p
              className={`text-lg sm:text-xl text-white/90 mb-12 max-w-2xl mx-auto transition-all duration-[850ms] ${isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
                }`}
              style={{
                textShadow: "0 1px 4px rgba(0, 0, 0, 0.3)",
                transitionDelay: "0.65s",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
              }}
            >
              {t.heroWelcome}
            </p>

            {/* Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-[850ms] ${isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
                }`}
              style={{
                transitionDelay: "0.75s",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
              }}
            >
              <Button
                onClick={scrollToLocation}
                size="lg"
                className="bg-gold-luxury hover:bg-gold-bright text-navy-dark font-semibold px-8 py-6 text-lg gold-glow transition-all duration-300 hover:scale-105"
              >
                {t.navContact}
              </Button>
              <Button
                onClick={scrollToRooms}
                size="lg"
                variant="outline"
                className="border-2 border-gold-luxury text-gold-luxury hover:bg-gold-luxury hover:text-navy-dark font-semibold px-8 py-6 text-lg transition-all duration-300 hover:scale-105"
              >
                {t.heroExplore}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;