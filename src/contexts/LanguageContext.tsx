import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'BA' | 'ENG';

interface Translations {
  // Navigation
  navHome: string;
  navRooms: string;
  navPizzeria: string;
  navGallery: string;
  navContact: string;
  navBookNow: string;

  // Hero
  heroTitle: string;
  heroSubtitle: string;
  heroBookRoom: string;
  heroExplore: string;
  heroWelcome: string;

  // About
  aboutLabel: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutFeature1Title: string;
  aboutFeature1Desc: string;
  aboutFeature2Title: string;
  aboutFeature2Desc: string;
  aboutFeature3Title: string;
  aboutFeature3Desc: string;
  aboutModernDesignTitle: string;
  aboutModernDesignDesc: string;
  aboutExceptionalServiceTitle: string;
  aboutExceptionalServiceDesc: string;
  aboutCTA: string;
  aboutYear: string;
  aboutYearLabel: string;
  aboutFirst: string;
  aboutFirstLabel: string;

  // Rooms
  roomsLabel: string;
  roomsTitle: string;
  roomsDescription: string;
  roomsRoomDetails: string;
  roomDeluxeName: string;
  roomDeluxeDesc: string;
  roomDeluxeAmenity1: string;
  roomDeluxeAmenity2: string;
  roomDeluxeAmenity3: string;
  roomExecutiveName: string;
  roomExecutiveDesc: string;
  roomExecutiveAmenity1: string;
  roomExecutiveAmenity2: string;
  roomExecutiveAmenity3: string;
  roomPremiumName: string;
  roomPremiumDesc: string;
  roomPremiumAmenity1: string;
  roomPremiumAmenity2: string;
  roomPremiumAmenity3: string;

  // Legacy room keys (keeping for compatibility)
  roomDeluxe: string;
  roomExecutive: string;
  roomPremium: string;
  roomAmenities: string;
  roomBook: string;
  roomKingBed: string;
  roomCityView: string;
  roomPremiumBath: string;
  roomSmartTV: string;
  roomLivingArea: string;
  roomPremiumSuite: string;
  roomWorkDesk: string;
  roomMinibar: string;
  roomRainShower: string;
  roomPremiumToiletries: string;
  roomHeatedFloors: string;
  roomDesignerFixtures: string;

  // Pizzeria
  pizzeriaTitle: string;
  pizzeriaSubtitle: string;
  pizzeriaDescription: string;
  pizzeriaLabel: string;
  pizzeriaArchTitle: string;
  pizzeriaArchDesc: string;
  pizzeriaFeature1Title: string;
  pizzeriaFeature1Desc: string;
  pizzeriaFeature2Title: string;
  pizzeriaFeature2Desc: string;
  pizzeriaFeature3Title: string;
  pizzeriaFeature3Desc: string;

  // Amenities
  amenitiesLabel: string;
  amenitiesTitle: string;
  amenitiesDescription: string;
  amenityParking: string;
  amenityParkingDesc: string;
  amenityWifi: string;
  amenityWifiDesc: string;
  amenityReception: string;
  amenityReceptionDesc: string;
  amenityAC: string;
  amenityACDesc: string;
  amenityPremium: string;
  amenityPremiumDesc: string;
  amenitySecurity: string;
  amenitySecurityDesc: string;
  amenityDining: string;
  amenityDiningDesc: string;
  amenityLocation: string;
  amenityLocationDesc: string;
  amenitiesBottomText1: string;
  amenitiesBottomText2: string;

  // Gallery
  galleryLabel: string;
  galleryTitle: string;
  galleryDescription: string;

  // Location
  locationLabel: string;
  locationTitle: string;
  locationDescription: string;
  locationVisitTitle: string;
  locationVisitDesc: string;
  locationAddress: string;
  locationAddressText: string;
  locationPhone: string;
  locationPhoneText: string;
  locationPhoneNote: string;
  locationEmail: string;
  locationEmailText: string;
  locationEmailNote: string;
  locationWalkTime: string;
  locationWalkText: string;
  locationParkingTitle: string;
  locationParkingText: string;
  locationCentralTitle: string;
  locationCentralText: string;
  locationComfortTitle: string;
  locationComfortText: string;

  // Contact
  contactLabel: string;
  contactTitle: string;
  contactDescription: string;
  contactName: string;
  contactNameLabel: string;
  contactNamePlaceholder: string;
  contactEmail: string;
  contactEmailLabel: string;
  contactEmailPlaceholder: string;
  contactPhone: string;
  contactPhoneLabel: string;
  contactRoomType: string;
  contactMessage: string;
  contactMessageLabel: string;
  contactMessagePlaceholder: string;
  contactSubmit: string;
  contactSubmitting: string;
  contactSuccessTitle: string;
  contactSuccessDesc: string;
  contactPrivacy: string;
  contactCallPrefer: string;
  contactSelectRoom: string;
  contactDeluxe: string;
  contactExecutive: string;
  contactPremium: string;

  // Footer
  footerAbout: string;
  footerQuickLinks: string;
  footerContact: string;
  footerRights: string;
}

const translations: Record<Language, Translations> = {
  BA: {
    // Navigation
    navHome: 'Početna',
    navRooms: 'Sobe',
    navPizzeria: 'Pizzeria',
    navGallery: 'Galerija',
    navContact: 'Kontakt',
    navBookNow: 'Rezerviši Sada',

    // Hero
    heroTitle: 'Hotel Centar',
    heroSubtitle: 'Luksuz u srcu Sanskog Mosta',
    heroBookRoom: 'Rezerviši Sobu',
    heroExplore: 'Istraži Hotel',
    heroWelcome: 'Moderno. Elegantno. Izuzetna udobnost.',

    // About
    aboutLabel: 'Dobrodošli',
    aboutTitle: 'Novi Standard Luksuza',
    aboutDescription: 'Hotel Centar predstavlja revolucionarni trenutak za Sanski Most—prvi ultra-moderni luksuzni hotel u istoriji grada.',
    aboutFeature1Title: 'Redefinišemo Gostoljubivost',
    aboutFeature1Desc: 'Smješten u samom centru Sanskog Mosta, Hotel Centar kombinuje arhitektonsku izvrsnost sa neuporedivom udobnošću. Svaki detalj je pažljivo osmišljen da stvori atmosferu rafinirane elegancije i moderne sofisticiranosti.',
    aboutFeature2Title: 'Centralna Lokacija',
    aboutFeature2Desc: 'Naš butik hotel sadrži luksuzne sobe dizajnirane sa čistim geometrijskim linijama, premium materijalima i najsavremenijim sadržajima. Upečatljiv tamnosplavi i zlatni enterijer odražava našu posvećenost bezvremenom stilu i savremenom dizajnu.',
    aboutFeature3Title: 'Vrhunska Usluga',
    aboutFeature3Desc: 'Izuzetno gostoljubivost i 24/7 podrška',
    aboutModernDesignTitle: 'Moderan dizajn',
    aboutModernDesignDesc: 'Ultramoderna arhitektura i premium enterijer',
    aboutExceptionalServiceTitle: 'Izvanredna usluga',
    aboutExceptionalServiceDesc: '24/7 recepcija i personalizirana briga o gostima',
    aboutCTA: 'Rezerviši Svoj Boravak',
    aboutYear: '2025',
    aboutYearLabel: 'Svečano Otvaranje',
    aboutFirst: '1.',
    aboutFirstLabel: 'Luksuzni Hotel u Gradu',

    // Rooms
    roomsLabel: 'Smještaj',
    roomsTitle: 'Luksuzne Sobe & Apartmani',
    roomsDescription: 'Doživite neuporedivu udobnost u našim pažljivo dizajniranim sobama, gdje se moderni luksuz susreće sa promišljenim detaljima.',
    roomDeluxe: 'Deluxe Soba',
    roomDeluxeDesc: 'Elegantna soba sa king size krevetom, premium sadržajima i zadivljujućim pogledom na grad.',
    roomExecutive: 'Executive Apartman',
    roomExecutiveDesc: 'Prostrani apartman sa odvojenim dnevnim boravkom, luksuznim završnicama i ekskluzivnom udobnošću.',
    roomPremium: 'Premium Kupatilo',
    roomPremiumDesc: 'Luksuzna mramorna kupatila sa kišnim tušem i dizajnerskim elementima.',
    roomAmenities: 'Sadržaji',
    roomBook: 'Rezerviši Ovu Sobu',
    roomKingBed: 'King Krevet',
    roomCityView: 'Pogled na Grad',
    roomPremiumBath: 'Premium Kupatilo',
    roomSmartTV: 'Smart TV',
    roomLivingArea: 'Dnevni Boravak',
    roomPremiumSuite: 'Premium Apartman',
    roomWorkDesk: 'Radni Sto',
    roomMinibar: 'Minibar',
    roomRainShower: 'Kišni Tuš',
    roomPremiumToiletries: 'Premium Toaletarija',
    roomHeatedFloors: 'Grijani Podovi',
    roomDesignerFixtures: 'Dizajnerski Elementi',
    roomsRoomDetails: 'Detaljnije o sobi',
    roomDeluxeName: 'Deluxe Soba',
    roomDeluxeAmenity1: '2 Gosta',
    roomDeluxeAmenity2: '32m²',
    roomDeluxeAmenity3: 'King Size Krevet',
    roomExecutiveName: 'Executive Suite',
    roomExecutiveAmenity1: 'King Size Krevet',
    roomExecutiveAmenity2: '45m²',
    roomExecutiveAmenity3: '2-3 Gosta',
    roomPremiumName: 'Premium Soba',
    roomPremiumAmenity1: 'Luksuzno Kupatilo',
    roomPremiumAmenity2: 'Queen Size Krevet',
    roomPremiumAmenity3: '2 Gosta',

    // Pizzeria
    pizzeriaTitle: 'Pizzeria Centar',
    pizzeriaSubtitle: 'Moderan ukus u luksuznom ambijentu',
    pizzeriaDescription: 'Doživite kulinarsku izvrsnost u našoj ultra-modernoj pizzeriji. Sa savremenim dizajnom koji uključuje tamnoplave plafone i zlatne akcente, naš restoran nudi nezaboravnu atmosferu za objedovanje u srcu Sanskog Mosta.',
    pizzeriaLabel: 'Gastronomsko Iskustvo',
    pizzeriaArchTitle: 'Gdje se Arhitektura Susreće sa Gastronomijom',
    pizzeriaArchDesc: 'Naša pizzeria je remek-djelo modernog dizajna, sa upečatljivim geometrijskim šarama, premium materijalima i ambijentom koji pretvara svaki obrok u posebnu priliku.',
    pizzeriaFeature1Title: 'Pizze',
    pizzeriaFeature1Desc: 'Ručno pravljene sa premium sastojcima i tradicionalnim tehnikama',
    pizzeriaFeature2Title: 'Moderna Atmosfera',
    pizzeriaFeature2Desc: 'Zadivljujući dizajn enterijera sa tamnoplavm i zlatnim luksuznim završnicama',
    pizzeriaFeature3Title: 'Premium Usluga',
    pizzeriaFeature3Desc: 'Pažljivo osoblje posvećeno izuzetnim gastronomskim iskustvima',

    // Amenities
    amenitiesLabel: 'Pogodnosti',
    amenitiesTitle: 'Premium Sadržaji',
    amenitiesDescription: 'Svaki detalj dizajniran da unaprijedi vašu udobnost i praktičnost',
    amenityParking: 'Privatni Parking',
    amenityParkingDesc: 'Siguran parking prostor za sve goste',
    amenityWifi: 'Brzi WiFi',
    amenityWifiDesc: 'Besplatan optički internet',
    amenityReception: '24/7 Recepcija',
    amenityReceptionDesc: 'Neprekidna usluga i podrška',
    amenityAC: 'Klima Uređaj',
    amenityACDesc: 'Kontrola temperature u svim sobama',
    amenityPremium: 'Premium Sadržaji',
    amenityPremiumDesc: 'Luksuzni sadržaji u kupatilu i sobi',
    amenitySecurity: 'Sigurnost',
    amenitySecurityDesc: 'Napredni sigurnosni i zaštitni sistemi',
    amenityDining: 'Moderna Pizzeria',
    amenityDiningDesc: 'Restoran u objektu sa izuzetnom kuhinjom',
    amenityLocation: 'Centralna Lokacija',
    amenityLocationDesc: 'U srcu Sanskog Mosta',
    amenitiesBottomText1: 'Doživite luksuz kao nikada prije',
    amenitiesBottomText2: 'Gdje svaki detalj ima značaj',

    // Gallery
    galleryLabel: 'Istraži',
    galleryTitle: 'Galerija',
    galleryDescription: 'Otkrijte eleganciju i moderni luksuz Hotela Centar',

    // Location
    locationLabel: 'Pronađi Nas',
    locationTitle: 'Savršena Lokacija',
    locationDescription: 'Smješten u samom centru Sanskog Mosta, sa privatnim parkingom i odličnim pristupom',
    locationVisitTitle: 'Posjetite Nas',
    locationVisitDesc: 'Doživite savršenu kombinaciju luksuza i praktičnosti u srcu Sanskog Mosta. Naša vrhunska lokacija nudi lak pristup gradskim atrakcijama uz miran odmor.',
    locationAddress: 'Adresa',
    locationAddressText: 'Prijedorska, Sanski Most',
    locationPhone: 'Telefon',
    locationPhoneText: '061 652 800',
    locationPhoneNote: '24/7 Recepcija',
    locationEmail: 'Email',
    locationEmailText: 'info@hotelcentar.ba',
    locationEmailNote: 'Odgovaramo u roku od 24 sata',
    locationWalkTime: '5 min',
    locationWalkText: 'Šetnja do centra',
    locationParkingTitle: 'BESPLATAN',
    locationParkingText: 'Privatni parking',
    locationCentralTitle: 'CENTRALNA LOKACIJA',
    locationCentralText: 'Nalazimo se u srcu Sanskog Mosta',
    locationComfortTitle: 'VRHUNSKA UDOBNOST',
    locationComfortText: 'Moderan ambijent i luksuzni sadržaji',

    // Contact
    contactLabel: 'Rezervacija',
    contactTitle: 'Kontaktirajte Nas',
    contactDescription: 'Spremni smo da učinimo vaš boravak nezaboravnim. Kontaktirajte nas za rezervacije ili bilo koja pitanja.',
    contactName: 'Ime i Prezime',
    contactNameLabel: 'Ime i Prezime *',
    contactNamePlaceholder: 'Vaše ime i prezime',
    contactEmail: 'Email Adresa',
    contactEmailLabel: 'Email Adresa *',
    contactEmailPlaceholder: 'vas.email@primjer.ba',
    contactPhone: 'Broj Telefona',
    contactPhoneLabel: 'Broj Telefona *',
    contactRoomType: 'Tip Sobe',
    contactMessage: 'Poruka',
    contactMessageLabel: 'Vaša Poruka ili Pitanja',
    contactMessagePlaceholder: 'Imate li posebnih zahtjeva ili pitanja?',
    contactSubmit: 'Pošalji Upit',
    contactSubmitting: 'Slanje...',
    contactSuccessTitle: 'Upit uspješno poslan!',
    contactSuccessDesc: 'Kontaktiraćemo vas u roku od 24 sata.',
    contactPrivacy: 'Slanjem ovog upita, slažete se da vas Hotel Centar kontaktira u vezi vašeg upita.',
    contactCallPrefer: 'Radije zovite? Dostupni smo 24/7',
    contactSelectRoom: 'Izaberite tip sobe',
    contactDeluxe: 'Deluxe Soba',
    contactExecutive: 'Executive Apartman',
    contactPremium: 'Premium Apartman',

    // Footer
    footerAbout: 'O Hotelu Centar',
    footerQuickLinks: 'Brzi Linkovi',
    footerContact: 'Kontakt Informacije',
    footerRights: 'Sva prava zadržana.',
  },
  ENG: {
    // Navigation
    navHome: 'Home',
    navRooms: 'Rooms',
    navPizzeria: 'Pizzeria',
    navGallery: 'Gallery',
    navContact: 'Contact',
    navBookNow: 'Book Now',

    // Hero
    heroTitle: 'Hotel Centar',
    heroSubtitle: 'Luxury in the Heart of Sanski Most',
    heroBookRoom: 'Book a Room',
    heroExplore: 'Explore the Hotel',
    heroWelcome: 'Modern. Elegant. Exceptional comfort.',

    // About
    aboutLabel: 'Welcome',
    aboutTitle: 'A New Standard of Luxury',
    aboutDescription: 'Hotel Centar represents a groundbreaking moment for Sanski Most—the first ultra-modern luxury hotel in the city\'s history.',
    aboutFeature1Title: 'Redefining Hospitality',
    aboutFeature1Desc: 'Located in the exact center of Sanski Most, Hotel Centar combines architectural excellence with unparalleled comfort. Every detail has been meticulously crafted to create an atmosphere of refined elegance and modern sophistication.',
    aboutFeature2Title: 'Central Location',
    aboutFeature2Desc: 'Our boutique hotel features luxury rooms designed with clean geometric lines, premium materials, and state-of-the-art amenities. The striking navy and gold interior reflects our commitment to timeless style and contemporary design.',
    aboutFeature3Title: 'Premium Service',
    aboutFeature3Desc: 'Exceptional hospitality and 24/7 support',
    aboutModernDesignTitle: 'Modern Design',
    aboutModernDesignDesc: 'Ultra-modern architecture and premium interiors',
    aboutExceptionalServiceTitle: 'Exceptional Service',
    aboutExceptionalServiceDesc: '24/7 reception and personalized attention',
    aboutCTA: 'Reserve Your Stay',
    aboutYear: '2025',
    aboutYearLabel: 'Grand Opening',
    aboutFirst: '1st',
    aboutFirstLabel: 'Luxury Hotel in City',

    // Rooms
    roomsLabel: 'Accommodation',
    roomsTitle: 'Rooms & Suites',
    roomsDescription: 'Experience unparalleled comfort in our meticulously designed rooms, where modern luxury meets thoughtful details.',
    roomDeluxe: 'Deluxe Room',
    roomDeluxeDesc: 'Elegant room with king-size bed, premium amenities, and stunning city views.',
    roomExecutive: 'Executive Suite',
    roomExecutiveDesc: 'Spacious suite with separate living area, luxury finishes, and exclusive comfort.',
    roomPremium: 'Premium Bathroom',
    roomPremiumDesc: 'Luxury marble bathrooms with rain showers and designer fixtures.',
    roomAmenities: 'Amenities',
    roomBook: 'Book This Room',
    roomKingBed: 'King Bed',
    roomCityView: 'City View',
    roomPremiumBath: 'Premium Bath',
    roomSmartTV: 'Smart TV',
    roomLivingArea: 'Living Area',
    roomPremiumSuite: 'Premium Suite',
    roomWorkDesk: 'Work Desk',
    roomMinibar: 'Minibar',
    roomRainShower: 'Rain Shower',
    roomPremiumToiletries: 'Premium Toiletries',
    roomHeatedFloors: 'Heated Floors',
    roomDesignerFixtures: 'Designer Fixtures',
    roomsRoomDetails: 'Room Details',
    roomDeluxeName: 'Deluxe Room',
    roomDeluxeAmenity1: '2 Guests',
    roomDeluxeAmenity2: '32m²',
    roomDeluxeAmenity3: 'King Size Bed',
    roomExecutiveName: 'Executive Suite',
    roomExecutiveAmenity1: 'King Size Bed',
    roomExecutiveAmenity2: '45m²',
    roomExecutiveAmenity3: '2-3 Guests',
    roomPremiumName: 'Premium Room',
    roomPremiumAmenity1: 'Luxury Bathroom',
    roomPremiumAmenity2: 'Queen Size Bed',
    roomPremiumAmenity3: '2 Guests',

    // Pizzeria
    pizzeriaTitle: 'Pizzeria Centar',
    pizzeriaSubtitle: 'Modern taste in a luxury setting',
    pizzeriaDescription: 'Experience culinary excellence in our ultra-modern pizzeria. Featuring contemporary design with navy ceilings and gold accents, our restaurant offers an unforgettable dining atmosphere in the heart of Sanski Most.',
    pizzeriaLabel: 'Dining Experience',
    pizzeriaArchTitle: 'Where Architecture Meets Gastronomy',
    pizzeriaArchDesc: 'Our pizzeria is a masterpiece of modern design, featuring striking geometric patterns, premium materials, and an ambiance that transforms every meal into a special occasion.',
    pizzeriaFeature1Title: 'Artisan Pizzas',
    pizzeriaFeature1Desc: 'Handcrafted with premium ingredients and traditional techniques',
    pizzeriaFeature2Title: 'Modern Atmosphere',
    pizzeriaFeature2Desc: 'Stunning interior design with navy and gold luxury finishes',
    pizzeriaFeature3Title: 'Premium Service',
    pizzeriaFeature3Desc: 'Attentive staff dedicated to exceptional dining experiences',

    // Amenities
    amenitiesLabel: 'Facilities',
    amenitiesTitle: 'Premium Amenities',
    amenitiesDescription: 'Every detail designed to enhance your comfort and convenience',
    amenityParking: 'Private Parking',
    amenityParkingDesc: 'Secure parking facility for all guests',
    amenityWifi: 'High-Speed WiFi',
    amenityWifiDesc: 'Complimentary fiber-optic internet',
    amenityReception: '24/7 Reception',
    amenityReceptionDesc: 'Round-the-clock service and support',
    amenityAC: 'Air Conditioning',
    amenityACDesc: 'Climate control in all rooms',
    amenityPremium: 'Premium Amenities',
    amenityPremiumDesc: 'Luxury bathroom and room facilities',
    amenitySecurity: 'Security',
    amenitySecurityDesc: 'Advanced security and safety systems',
    amenityDining: 'Modern Pizzeria',
    amenityDiningDesc: 'On-site dining with exceptional cuisine',
    amenityLocation: 'Central Location',
    amenityLocationDesc: 'In the heart of Sanski Most',
    amenitiesBottomText1: 'Experience luxury like never before',
    amenitiesBottomText2: 'Where every detail matters',

    // Gallery
    galleryLabel: 'Explore',
    galleryTitle: 'Gallery',
    galleryDescription: 'Discover the elegance and modern luxury of Hotel Centar',

    // Location
    locationLabel: 'Find Us',
    locationTitle: 'Perfect Location',
    locationDescription: 'Located in the very center of Sanski Most, with private parking and excellent access',
    locationVisitTitle: 'Visit Us',
    locationVisitDesc: 'Experience the perfect blend of luxury and convenience in the heart of Sanski Most. Our prime location offers easy access to the city\'s attractions while providing a peaceful retreat.',
    locationAddress: 'Address',
    locationAddressText: 'Prijedorska, Sanski Most',
    locationPhone: 'Phone',
    locationPhoneText: '061 652 800',
    locationPhoneNote: '24/7 Reception',
    locationEmail: 'Email',
    locationEmailText: 'info@hotelcentar.ba',
    locationEmailNote: 'We reply within 24 hours',
    locationWalkTime: '5 min',
    locationWalkText: 'Walk to city center',
    locationParkingTitle: 'FREE',
    locationParkingText: 'Private parking',
    locationCentralTitle: 'CENTRAL LOCATION',
    locationCentralText: 'Located in the heart of Sanski Most',
    locationComfortTitle: 'PREMIUM COMFORT',
    locationComfortText: 'Modern ambiance and luxury amenities',

    // Contact
    contactLabel: 'Booking',
    contactTitle: 'Contact Us',
    contactDescription: 'We\'re ready to make your stay unforgettable. Contact us for reservations or any inquiries.',
    contactName: 'Full Name',
    contactNameLabel: 'Full Name *',
    contactNamePlaceholder: 'Your full name',
    contactEmail: 'Email Address',
    contactEmailLabel: 'Email Address *',
    contactEmailPlaceholder: 'your.email@example.com',
    contactPhone: 'Phone Number',
    contactPhoneLabel: 'Phone Number *',
    contactRoomType: 'Room Type',
    contactMessage: 'Message',
    contactMessageLabel: 'Your Message or Questions',
    contactMessagePlaceholder: 'Any special requirements or questions?',
    contactSubmit: 'Send Inquiry',
    contactSubmitting: 'Submitting...',
    contactSuccessTitle: 'Inquiry sent successfully!',
    contactSuccessDesc: 'We\'ll contact you within 24 hours.',
    contactPrivacy: 'By submitting this form, you agree to be contacted by Hotel Centar regarding your inquiry.',
    contactCallPrefer: 'Prefer to call? We\'re available 24/7',
    contactSelectRoom: 'Select room type',
    contactDeluxe: 'Deluxe Room',
    contactExecutive: 'Executive Suite',
    contactPremium: 'Premium Suite',

    // Footer
    footerAbout: 'About Hotel Centar',
    footerQuickLinks: 'Quick Links',
    footerContact: 'Contact Information',
    footerRights: 'All rights reserved.',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('BA');

  const value = {
    language,
    setLanguage,
    t: translations[language]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
