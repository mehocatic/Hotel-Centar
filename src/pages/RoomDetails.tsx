import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Users, Maximize, Bed, Star, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import room3 from "@/assets/room-3.jpg";
import room4 from "@/assets/room-4.jpg";

const RoomDetails = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const roomsData = {
    deluxe: {
      id: "deluxe",
      name: language === "BA" ? "Deluxe Soba" : "Deluxe Room",
      subtitle: language === "BA" ? "Moderna elegancija sa premium sadržajima" : "Modern elegance with premium amenities",
      image: room1,
      gallery: [room1, room2, room3, room4],
      description: language === "BA"
        ? "Naša Deluxe soba nudi savršen spoj moderne elegancije i vrhunskog komfora. Prostrana i pažljivo dizajnirana, opremljena je svim potrebnim sadržajima za nezaboravan boravak. Uživajte u luksuzu koji zaslužujete."
        : "Our Deluxe Room offers the perfect blend of modern elegance and premium comfort. Spacious and carefully designed, it's equipped with all necessary amenities for an unforgettable stay. Enjoy the luxury you deserve.",
      size: "32m²",
      bed: language === "BA" ? "King size krevet" : "King size bed",
      guests: "2",
      view: language === "BA" ? "Pogled na grad" : "City view",
      amenities: [
        language === "BA" ? "Flat screen TV" : "Flat screen TV",
        language === "BA" ? "Mini bar" : "Mini bar",
        language === "BA" ? "Besplatan WiFi" : "Free WiFi",
        language === "BA" ? "Klima uređaj" : "Air conditioning",
        language === "BA" ? "Radni sto" : "Work desk",
        language === "BA" ? "Sef" : "Safe"
      ]
    },
    executive: {
      id: "executive",
      name: language === "BA" ? "Executive Suite" : "Executive Suite",
      subtitle: language === "BA" ? "Prostrani luksuz sa dnevnim boravkom" : "Spacious luxury with living area",
      image: room2,
      gallery: [room2, room1, room3, room4],
      description: language === "BA"
        ? "Executive Suite je vrhunac luksuza sa odvojenim dnevnim boravkom i spavaćom sobom. Savršen za duži boravak ili poslovne goste koji žele dodatnu prostoriju i privatnost."
        : "Executive Suite is the pinnacle of luxury with separate living room and bedroom. Perfect for extended stays or business guests who want extra space and privacy.",
      size: "45m²",
      bed: language === "BA" ? "King size krevet" : "King size bed",
      guests: "2-3",
      view: language === "BA" ? "Panoramski pogled" : "Panoramic view",
      amenities: [
        language === "BA" ? "Dnevni boravak" : "Living area",
        language === "BA" ? "Flat screen TV" : "Flat screen TV",
        language === "BA" ? "Mini bar" : "Mini bar",
        language === "BA" ? "Besplatan WiFi" : "Free WiFi",
        language === "BA" ? "Klima uređaj" : "Air conditioning",
        language === "BA" ? "Radni sto" : "Work desk",
        language === "BA" ? "Premium kupatilo" : "Premium bathroom"
      ]
    },
    premium: {
      id: "premium",
      name: language === "BA" ? "Premium Soba" : "Premium Room",
      subtitle: language === "BA" ? "Isključivi luksuz sa premium kupatilom" : "Exclusive luxury with premium bathroom",
      image: room3,
      gallery: [room3, room4, room1, room2],
      description: language === "BA"
        ? "Premium soba sa luksuznim kupatilom opremljenim najkvalitetnijim sanitarijama. Savršen izbor za goste koji traže najviši nivo komfora i luksuza."
        : "Premium room with luxurious bathroom equipped with the highest quality fixtures. Perfect choice for guests seeking the highest level of comfort and luxury.",
      size: "35m²",
      bed: language === "BA" ? "Queen size krevet" : "Queen size bed",
      guests: "2",
      view: language === "BA" ? "Pogled na grad" : "City view",
      amenities: [
        language === "BA" ? "Luksuzno kupatilo" : "Luxury bathroom",
        language === "BA" ? "Flat screen TV" : "Flat screen TV",
        language === "BA" ? "Mini bar" : "Mini bar",
        language === "BA" ? "Besplatan WiFi" : "Free WiFi",
        language === "BA" ? "Klima uređaj" : "Air conditioning",
        language === "BA" ? "Premium posteljina" : "Premium bedding"
      ]
    }
  };

  const room = roomsData[roomId as keyof typeof roomsData];

  if (!room) {
    navigate("/");
    return null;
  }

  const scrollToContact = () => {
    navigate("/");
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % room.gallery.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + room.gallery.length) % room.gallery.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Fullscreen Hero Image */}
      <div className="relative h-screen w-full overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover object-center scale-105"
          loading="eager"
          style={{
            imageRendering: 'auto',
            WebkitBackfaceVisibility: 'hidden',
            backfaceVisibility: 'hidden'
          }}
        />
        {/* Identical overlay to homepage hero */}
        <div className="absolute inset-0 bg-[#0F1F49]/60" />

        {/* Back Button - Top Left with proper spacing below navbar */}
        <Button
          onClick={() => navigate("/")}
          variant="ghost"
          className="absolute top-24 md:top-28 left-6 md:left-8 text-white hover:text-gold-luxury hover:bg-transparent z-10"
          style={{ textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}
        >
          <ArrowLeft className="mr-2" />
          {language === "BA" ? "Nazad na sobe" : "Back to rooms"}
        </Button>

        {/* Room Title - Left aligned */}
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl -mt-16 md:-mt-8">
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
            >
              {room.name}
            </h1>
            <p
              className="text-xl md:text-2xl text-gold-luxury font-light"
              style={{ textShadow: "0 2px 4px rgba(0,0,0,0.4)" }}
            >
              {room.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Room Details */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-7xl">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div>
              <h2 className="text-3xl font-heading font-bold text-navy-dark mb-4">
                {language === "BA" ? "O Sobi" : "About Room"}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {room.description}
              </p>
            </div>

            {/* Room Info Grid */}
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-3 p-4 bg-navy-dark/5 rounded-[18px] border border-gold-luxury/20">
                <Maximize className="w-6 h-6 text-gold-luxury" />
                <div>
                  <p className="text-sm text-muted-foreground">{language === "BA" ? "Veličina" : "Size"}</p>
                  <p className="font-semibold text-navy-dark">{room.size}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-navy-dark/5 rounded-[18px] border border-gold-luxury/20">
                <Bed className="w-6 h-6 text-gold-luxury" />
                <div>
                  <p className="text-sm text-muted-foreground">{language === "BA" ? "Krevet" : "Bed"}</p>
                  <p className="font-semibold text-navy-dark">{room.bed}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-navy-dark/5 rounded-[18px] border border-gold-luxury/20">
                <Users className="w-6 h-6 text-gold-luxury" />
                <div>
                  <p className="text-sm text-muted-foreground">{language === "BA" ? "Gosti" : "Guests"}</p>
                  <p className="font-semibold text-navy-dark">{room.guests}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-navy-dark/5 rounded-[18px] border border-gold-luxury/20">
                <Eye className="w-6 h-6 text-gold-luxury" />
                <div>
                  <p className="text-sm text-muted-foreground">{language === "BA" ? "Pogled" : "View"}</p>
                  <p className="font-semibold text-navy-dark">{room.view}</p>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h3 className="text-2xl font-heading font-bold text-navy-dark mb-4">
                {language === "BA" ? "Sadržaji" : "Amenities"}
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {room.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Star className="w-5 h-5 text-gold-luxury fill-gold-luxury" />
                    <span className="text-muted-foreground">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery with Slider */}
            <div>
              <h3 className="text-2xl font-heading font-bold text-navy-dark mb-4">
                {language === "BA" ? "Galerija" : "Gallery"}
              </h3>

              {/* Main Slider Image */}
              <div className="relative overflow-hidden rounded-[22px] mb-4 shadow-[0_10px_40px_rgba(212,160,20,0.15)]">
                <img
                  src={room.gallery[currentSlide]}
                  alt={`${room.name} ${currentSlide + 1}`}
                  className="w-full h-80 md:h-96 object-cover transition-all duration-500"
                  loading="lazy"
                />

                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-dark/60 hover:bg-navy-dark/80 flex items-center justify-center text-white transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-dark/60 hover:bg-navy-dark/80 flex items-center justify-center text-white transition-colors"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Slide Indicator */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {room.gallery.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`w-2 h-2 rounded-full transition-colors ${idx === currentSlide ? "bg-gold-luxury" : "bg-white/50"
                        }`}
                    />
                  ))}
                </div>
              </div>

              {/* Thumbnail Grid */}
              <div className="grid grid-cols-4 gap-3">
                {room.gallery.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`overflow-hidden rounded-[14px] transition-all duration-300 ${index === currentSlide
                        ? "ring-2 ring-gold-luxury ring-offset-2"
                        : "opacity-70 hover:opacity-100"
                      }`}
                  >
                    <img
                      src={img}
                      alt={`${room.name} thumbnail ${index + 1}`}
                      className="w-full h-20 object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-navy-dark p-8 rounded-[22px] shadow-[0_10px_40px_rgba(212,160,20,0.15)]">
              <h3 className="text-2xl font-heading font-bold text-gold-luxury mb-4">
                {language === "BA" ? "Zainteresovani?" : "Interested?"}
              </h3>
              <p className="text-white/80 mb-6">
                {language === "BA"
                  ? "Kontaktirajte nas za više informacija o dostupnosti i cijenama."
                  : "Contact us for more information about availability and pricing."}
              </p>
              <Button
                onClick={scrollToContact}
                className="w-full bg-gold-luxury hover:bg-gold-bright text-navy-dark font-semibold py-6 text-lg gold-glow"
              >
                {language === "BA" ? "Kontaktirajte Nas" : "Contact Us"}
              </Button>

              <div className="mt-6 pt-6 border-t border-gold-luxury/20">
                <p className="text-white/60 text-sm mb-2">
                  {language === "BA" ? "Ili pozovite direktno:" : "Or call directly:"}
                </p>
                <a
                  href="tel:+38761652800"
                  className="text-gold-luxury hover:text-gold-bright font-semibold text-lg"
                >
                  061 652 800
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default RoomDetails;