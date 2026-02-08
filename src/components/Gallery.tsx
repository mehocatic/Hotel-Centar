import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import hotelMain from "@/assets/hotel-main.jpg";
import pizzeria1 from "@/assets/pizzeria-1.jpg";
import pizzeria2 from "@/assets/pizzeria-2.jpg";
import pizzeria3 from "@/assets/pizzeria-3.jpg";
import pizzeria4 from "@/assets/pizzeria-4.jpg";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import room3 from "@/assets/room-3.jpg";
import room4 from "@/assets/room-4.jpg";

const galleryImages = [
  { src: hotelMain, alt: "Hotel Centar modern exterior architecture" },
  { src: room1, alt: "Luxury hotel room with golden accents" },
  { src: pizzeria1, alt: "Pizzeria Centar luxury interior design" },
  { src: room2, alt: "Premium suite with panoramic view" },
  { src: pizzeria2, alt: "Pizzeria bar and seating area" },
  { src: room3, alt: "Elegant room with artistic decor" },
  { src: pizzeria3, alt: "Modern hotel lounge area" },
  { src: room4, alt: "Contemporary room with city view" },
  { src: pizzeria4, alt: "Hotel entrance and reception" },
];

const Gallery = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <div className="h-px w-16 bg-gold-luxury mx-auto mb-4" />
              <p className="text-gold-luxury text-sm uppercase tracking-widest font-medium">
                {t.galleryLabel}
              </p>
            </div>
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-navy-dark mb-6">
              {t.galleryTitle}
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {t.galleryDescription}
            </p>
          </div>

          {/* Balanced Gallery Grid - 3 columns on desktop, 2 on tablet, 1 on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[20px] cursor-pointer animate-fade-in-up shadow-[0_8px_30px_rgba(212,160,20,0.12)]"
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/40 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-12 h-12 border-2 border-gold-luxury rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-gold-luxury" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-navy-dark/95 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-gold-luxury transition-colors z-10"
          >
            <X size={32} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 text-white hover:text-gold-luxury transition-colors p-2"
          >
            <ChevronLeft size={40} />
          </button>

          <img
            src={galleryImages[selectedImage].src}
            alt={galleryImages[selectedImage].alt}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 text-white hover:text-gold-luxury transition-colors p-2"
          >
            <ChevronRight size={40} />
          </button>

          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm">
            {selectedImage + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;