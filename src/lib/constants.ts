import {
  Wifi,
  AirVent,
  Tv,
  Car,
  UtensilsCrossed,
  ShowerHead,
  Shield,
  Zap,
  Sparkles,
  Star,
  ChevronLeft,
  MapPin,
  Share,
  Heart,
} from "lucide-react";

// Contact Information
export const CONTACT = {
  phone: "+234 801 234 5678",
  whatsapp: "2348012345678",
  email: "bookings@akinjoproperties.com",
};

// Locations
export const LOCATIONS = [
  {
    id: "oke-iya",
    name: "Oke-Iya, Ijoka",
    shortName: "Oke-Iya",
    address: "Oke-Iya, Ijoka, Akure, Ondo State",
    description:
      "Located in the serene Oke-Iya neighborhood in Ijoka, this property offers peace and quiet while remaining close to major attractions.",
    landmarks: [
      "5 mins to Federal University of Technology, Akure (FUTA)",
      "10 mins to Akure City Mall",
      "Close to major banks and eateries",
    ],
    mapUrl: "https://maps.google.com/?q=Oke-Iya,+Ijoka,+Akure,+Ondo+State,+Nigeria",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.7!2d5.13!3d7.27!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sOke-Iya%2C%20Ijoka%2C%20Akure!5e0!3m2!1sen!2sng!4v1600000000000!5m2!1sen!2sng",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
  },
  {
    id: "oba-ile",
    name: "Oba Ile",
    shortName: "Oba Ile",
    address: "Oba Ile, Akure, Ondo State",
    description:
      "Situated in the growing Oba Ile area, this location provides easy access to the industrial zone and major highways.",
    landmarks: [
      "Near Oba Ile Industrial Estate",
      "15 mins to Akure Airport",
      "Easy access to Akure-Owo Expressway",
    ],
    mapUrl: "https://maps.google.com/?q=Oba+Ile,+Akure,+Ondo+State,+Nigeria",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.5!2d5.15!3d7.30!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sOba%20Ile%2C%20Akure!5e0!3m2!1sen!2sng!4v1600000000000!5m2!1sen!2sng",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
  },
];


// Apartment Types with Location
export const APARTMENTS = [
  // Oke-Iya Location
  {
    id: "single-room-oke-iya",
    slug: "single-room-shortlet-in-oke-iya-akure",
    name: "Single Room",
    locationId: "oke-iya",
    location: "Oke-Iya, Ijoka",
    price: 20000,
    priceFormatted: "₦20,000",
    description:
      "Cozy and well-furnished single room perfect for solo travelers or business trips. Located in the peaceful Oke-Iya neighborhood.",
    features: ["1 Bedroom", "1 Bathroom", "Max 2 Guests"],
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    beds: 1,
    baths: 1,
    guests: 2,
  },
  {
    id: "two-bedroom-oke-iya",
    slug: "2-bedroom-apartment-shortlet-in-oke-iya-akure",
    name: "2 Bedroom Apartment",
    locationId: "oke-iya",
    location: "Oke-Iya, Ijoka",
    price: 40000,
    priceFormatted: "₦40,000",
    description:
      "Spacious two-bedroom apartment ideal for couples, small families, or groups visiting Akure.",
    features: ["2 Bedrooms", "2 Bathrooms", "Max 4 Guests"],
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    beds: 2,
    baths: 2,
    guests: 4,
  },
  {
    id: "three-bedroom-oke-iya",
    slug: "3-bedroom-apartment-shortlet-in-oke-iya-akure",
    name: "3 Bedroom Apartment",
    locationId: "oke-iya",
    location: "Oke-Iya, Ijoka",
    price: 100000,
    priceFormatted: "₦100,000",
    description:
      "Luxurious three-bedroom apartment with premium finishes for the ultimate stay in Oke-Iya.",
    features: ["3 Bedrooms", "3 Bathrooms", "Max 6 Guests"],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    beds: 3,
    baths: 3,
    guests: 6,
    featured: true,
  },
  // Oba Ile Location
  {
    id: "single-room-oba-ile",
    slug: "single-room-shortlet-in-oba-ile-akure",
    name: "Single Room",
    locationId: "oba-ile",
    location: "Oba Ile",
    price: 18000,
    priceFormatted: "₦18,000",
    description:
      "Comfortable single room in Oba Ile, perfect for business travelers visiting the industrial area.",
    features: ["1 Bedroom", "1 Bathroom", "Max 2 Guests"],
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    beds: 1,
    baths: 1,
    guests: 2,
  },
  {
    id: "two-bedroom-oba-ile",
    slug: "2-bedroom-apartment-shortlet-in-oba-ile-akure",
    name: "2 Bedroom Apartment",
    locationId: "oba-ile",
    location: "Oba Ile",
    price: 35000,
    priceFormatted: "₦35,000",
    description:
      "Modern two-bedroom apartment in Oba Ile with easy access to the airport and major highways.",
    features: ["2 Bedrooms", "2 Bathrooms", "Max 4 Guests"],
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    beds: 2,
    baths: 2,
    guests: 4,
    featured: true,
  },
  {
    id: "three-bedroom-oba-ile",
    slug: "3-bedroom-apartment-shortlet-in-oba-ile-akure",
    name: "3 Bedroom Apartment",
    locationId: "oba-ile",
    location: "Oba Ile",
    price: 85000,
    priceFormatted: "₦85,000",
    description:
      "Spacious three-bedroom apartment in Oba Ile, perfect for families or large groups.",
    features: ["3 Bedrooms", "3 Bathrooms", "Max 6 Guests"],
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    beds: 3,
    baths: 3,
    guests: 6,
  },
];

// Amenities
export const AMENITIES = [
  { icon: Wifi, name: "High-Speed WiFi", description: "Stay connected" },
  { icon: AirVent, name: "Air Conditioning", description: "Climate control" },
  { icon: Tv, name: "Smart TV", description: "Netflix ready" },
  { icon: Car, name: "Free Parking", description: "Secure parking" },
  { icon: UtensilsCrossed, name: "Fully Equipped Kitchen", description: "Cook at home" },
  { icon: ShowerHead, name: "Hot Water", description: "24/7 hot water" },
  { icon: Shield, name: "24/7 Security", description: "Feel safe" },
  { icon: Zap, name: "Constant Power", description: "Generator backup" },
  { icon: Sparkles, name: "Daily Cleaning", description: "Optional service" },
];

export const AMENITIES_ICONS = [
  { icon: Wifi, name: "High-Speed WiFi" },
  { icon: AirVent, name: "Air Conditioning" },
  { icon: Tv, name: "Smart TV" },
  { icon: Car, name: "Free Parking" },
  { icon: UtensilsCrossed, name: "Fully Equipped Kitchen" },
  { icon: ShowerHead, name: "Hot Water" },
  { icon: Shield, name: "24/7 Security" },
  { icon: Zap, name: "Constant Power" },
  { icon: Sparkles, name: "Daily Cleaning" },
];

// Testimonials
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Adebayo Johnson",
    location: "Lagos, Nigeria",
    rating: 5,
    text: "Absolutely stunning apartment! Clean, modern, and the host was incredibly responsive. Will definitely book again for my next Akure trip.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
  },
  {
    id: 2,
    name: "Chioma Okonkwo",
    location: "Abuja, Nigeria",
    rating: 5,
    text: "The 2-bedroom apartment exceeded my expectations. Perfect location, amazing amenities, and the constant power supply was a huge plus!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
  },
  {
    id: 3,
    name: "Emmanuel Obi",
    location: "Port Harcourt, Nigeria",
    rating: 5,
    text: "Best shortlet experience in Akure! The property was exactly as shown in pictures. Great value for money.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
  },
];

// Gallery Images
export const GALLERY_IMAGES = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    alt: "Modern living room",
    category: "Living Room",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    alt: "Cozy bedroom",
    category: "Bedroom",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    alt: "Modern kitchen",
    category: "Kitchen",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
    alt: "Elegant bathroom",
    category: "Bathroom",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    alt: "Building exterior",
    category: "Exterior",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    alt: "Dining area",
    category: "Dining",
  },
];

// Navigation Links
export const NAV_LINKS = [
  { href: "#properties", label: "Properties" },
  { href: "#amenities", label: "Amenities" },
  { href: "#gallery", label: "Gallery" },
  { href: "#locations", label: "Locations" },
  { href: "#testimonials", label: "Reviews" },
];
