import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Maximize, Bed, Droplet } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import room3 from "@/assets/room-3.jpg";

const Rooms = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const rooms = [
    {
      id: "deluxe",
      name: t.roomDeluxeName,
      image: room1,
      description: t.roomDeluxeDesc,
      amenities: [t.roomDeluxeAmenity1, t.roomDeluxeAmenity2, t.roomDeluxeAmenity3],
      icons: [Users, Maximize, Bed],
    },
    {
      id: "executive",
      name: t.roomExecutiveName,
      image: room2,
      description: t.roomExecutiveDesc,
      amenities: [t.roomExecutiveAmenity1, t.roomExecutiveAmenity2, t.roomExecutiveAmenity3],
      icons: [Bed, Maximize, Users],
    },
    {
      id: "premium",
      name: t.roomPremiumName,
      image: room3,
      description: t.roomPremiumDesc,
      amenities: [t.roomPremiumAmenity1, t.roomPremiumAmenity2, t.roomPremiumAmenity3],
      icons: [Droplet, Bed, Users],
    },
  ];
  

  return (
    <section id="rooms" className="py-24 bg-navy-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <div className="h-px w-16 bg-gold-luxury mx-auto mb-4" />
              <p className="text-gold-luxury text-sm uppercase tracking-widest font-medium">
                {t.roomsLabel}
              </p>
            </div>
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
              {t.roomsTitle}
            </h2>
            <p className="text-lg text-white/70 max-w-3xl mx-auto">
              {t.roomsDescription}
            </p>
          </div>

          {/* Rooms Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {rooms.map((room, index) => (
              <Card
                key={room.id}
                className="group bg-navy-royal border-gold-luxury/20 overflow-hidden hover:border-gold-luxury transition-all duration-500 hover:scale-105 animate-fade-in-up shadow-[0_10px_40px_rgba(212,160,20,0.1)]"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden rounded-t-[18px]">
                  <img
                    src={room.image}
                    alt={`${room.name} at Hotel Centar - Luxury accommodation in Sanski Most`}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-2xl font-heading font-semibold text-gold-luxury mb-3">
                    {room.name}
                  </h3>
                  <p className="text-white/70 mb-6 leading-relaxed">
                    {room.description}
                  </p>
                  
                   <div className="grid grid-cols-2 gap-3 mb-6">
                    {room.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-white/60">
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-4 mb-6">
                    {room.icons.map((Icon, idx) => (
                      <div key={idx} className="w-10 h-10 rounded-full bg-gold-luxury/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-gold-luxury" strokeWidth={1.5} />
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => navigate(`/room/${room.id}`)}
                    className="w-full bg-gold-luxury hover:bg-gold-bright text-navy-dark font-semibold transition-all duration-300"
                  >
                    {t.roomsRoomDetails}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Rooms;