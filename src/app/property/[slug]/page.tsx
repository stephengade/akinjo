import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { APARTMENTS, LOCATIONS, GALLERY_IMAGES, AMENITIES_ICONS } from "@/lib/constants";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import PropertyBookingSidebar from "../components/PropertyBookingSidebar";
import { ChevronLeft, Heart, MapPin, Share, Star } from "lucide-react";


export function generateStaticParams() {
  return APARTMENTS.map((apt) => ({
    slug: apt.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const apartment = APARTMENTS.find((apt) => apt.slug === slug);

  if (!apartment) {
    return {
      title: "Property Not Found | Akinjo Properties",
    };
  }

  return {
    title: `${apartment.name} in ${apartment.location} | Akinjo Properties Akure`,
    description: `${apartment.description} Book your stay at ${apartment.priceFormatted} per night. ${apartment.beds} bedroom, ${apartment.baths} bathroom apartment in ${apartment.location}, Akure.`,
    openGraph: {
      title: `${apartment.name} Shortlet in ${apartment.location} | Akinjo Properties`,
      description: apartment.description,
      images: [apartment.image],
    },
    keywords: [
      `shortlet ${apartment.location}`,
      `${apartment.name} Akure`,
      "shortlet apartment Akure",
      `${apartment.beds} bedroom shortlet`,
      "Akinjo Properties",
    ],
  };
}


export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const apartment = APARTMENTS.find((apt) => apt.slug === slug);

  if (!apartment) {
    notFound();
  }

  const location =
    LOCATIONS.find((l) => l.id === apartment.locationId) || LOCATIONS[0];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-20">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/#properties"
              className="flex items-center gap-2 text-[#717171] hover:text-[#222222] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Back to listings</span>
            </Link>

            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-sm font-medium hover:bg-[#F7F7F7] px-3 py-2 rounded-lg transition-colors">
                <Share className="w-4 h-4" />
                Share
              </button>
              <button className="flex items-center gap-2 text-sm font-medium hover:bg-[#F7F7F7] px-3 py-2 rounded-lg transition-colors">
                <Heart className="w-4 h-4" />
                Save
              </button>
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 pb-4">
          <h1 className="text-2xl md:text-3xl font-semibold text-[#222222]">
            {apartment.name} in {apartment.location}
          </h1>
          <div className="flex items-center gap-2 mt-2 text-sm">
            <Star className="w-4 h-4 fill-[#222222]" />
            <span className="font-medium">4.9</span>
            <span className="text-[#717171]">· 3 reviews ·</span>
            <span className="underline">{apartment.location}, Akure</span>
          </div>
        </div>

        {/* Hero Image Grid */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 pb-8">
          <div className="grid grid-cols-4 gap-2 h-[400px] rounded-xl overflow-hidden">
            <div className="col-span-2 row-span-2">
              <img
                src={apartment.image}
                alt={apartment.name}
                className="w-full h-full object-cover"
              />
            </div>
            {GALLERY_IMAGES.slice(1, 5).map((img) => (
              <div key={img.id} className="overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Content */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Host Info */}
              <div className="flex items-center justify-between border-b border-[#EBEBEB] pb-8">
                <div>
                  <h2 className="text-xl font-semibold">
                    Entire apartment hosted by Akinjo Properties
                  </h2>
                  <p className="text-[#717171] mt-1">
                    {apartment.beds} bedroom · {apartment.baths} bathroom ·{" "}
                    {apartment.guests} guests max
                  </p>
                </div>
                <div className="w-14 h-14 bg-[#2563EB] rounded-full flex items-center justify-center text-white font-bold text-xl">
                  A
                </div>
              </div>

              {/* Description */}
              <div className="border-b border-[#EBEBEB] pb-8">
                <h2 className="text-xl font-semibold mb-4">About this space</h2>
                <p className="text-[#222222] leading-relaxed">
                  {apartment.description}
                </p>
                <p className="text-[#222222] leading-relaxed mt-4">
                  Experience the perfect blend of comfort and convenience at our
                  premium shortlet apartment in {apartment.location}. Whether
                  you&apos;re visiting for business or leisure, our space offers
                  everything you need for a memorable stay.
                </p>
              </div>

              {/* Amenities */}
              <div className="border-b border-[#EBEBEB] pb-8">
                <h2 className="text-xl font-semibold mb-4">
                  What this place offers
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {AMENITIES_ICONS.map((amenity, index) => {
                    const Icon = amenity.icon;
                    return (
                      <div key={index} className="flex items-center gap-4 py-2">
                        <Icon className="w-6 h-6 text-[#222222]" />
                        <span>{amenity.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Location */}
              <div>
                <h2 className="text-xl font-semibold mb-4">
                  Where you&apos;ll be
                </h2>
                <div className="rounded-xl overflow-hidden h-[300px] mb-4">
                  <iframe
                    src={location.embedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title={`Map of ${location.name}`}
                  />
                </div>
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="w-5 h-5 mt-0.5" />
                  <div>
                    <p className="font-medium">{location.name}</p>
                    <p className="text-sm text-[#717171]">Akure, Ondo State</p>
                  </div>
                </div>
                <p className="text-[#222222]">{location.description}</p>
                <div className="mt-4 space-y-1">
                  {location.landmarks.map((landmark, i) => (
                    <p key={i} className="text-sm text-[#717171]">
                      • {landmark}
                    </p>
                  ))}
                </div>
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-sm font-medium underline hover:no-underline"
                >
                  Get directions
                </a>
              </div>
            </div>

            {/* Right Sidebar - Booking Card */}
            <div className="lg:col-span-1">
              <PropertyBookingSidebar apartment={apartment} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
