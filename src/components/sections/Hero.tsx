"use client";

import { Star, MapPin } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="pt-28 pb-12 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#F7F7F7] px-3 py-1.5 rounded-full">
              <Star className="w-4 h-4 text-[#2563EB] fill-[#2563EB]" />
              <span className="text-sm font-medium">
                Superhost · 4.9 rating
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[#222222] leading-[1.1]">
              Find your next
              <br />
              <span className="text-[#717171]">stay in Akure</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-[#717171] max-w-md">
              Premium shortlet apartments with all the comforts of home. Perfect
              for business trips or a relaxing getaway.
            </p>

            {/* Location Tags */}
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 border border-[#DDDDDD] px-3 py-2 rounded-full text-sm hover:border-[#222222] transition-colors cursor-pointer">
                <MapPin className="w-4 h-4" />
                Oke-Iya, Ijoka
              </span>
              <span className="inline-flex items-center gap-2 border border-[#DDDDDD] px-3 py-2 rounded-full text-sm hover:border-[#222222] transition-colors cursor-pointer">
                <MapPin className="w-4 h-4" />
                Oba Ile
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`https://wa.me/${CONTACT.whatsapp}?text=Hello! I'm interested in booking.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Reserve on WhatsApp
              </a>
              <a
                href="#properties"
                className="px-6 py-3 rounded-lg font-medium border border-[#222222] hover:bg-[#F7F7F7] transition-colors"
              >
                Explore listings
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4 border-t border-[#EBEBEB]">
              <div>
                <div className="text-xl font-semibold">100+</div>
                <div className="text-sm text-[#717171]">Happy guests</div>
              </div>
              <div>
                <div className="text-xl font-semibold">4.9</div>
                <div className="text-sm text-[#717171]">Rating</div>
              </div>
              <div>
                <div className="text-xl font-semibold">2</div>
                <div className="text-sm text-[#717171]">Locations</div>
              </div>
            </div>
          </div>

          {/* Right Image Grid */}
          <div className="grid grid-cols-2 gap-3 h-[500px]">
            <div className="space-y-3">
              <div className="h-[60%] rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
                  alt="Living room"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-[37%] rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80"
                  alt="Bedroom"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-3 pt-6">
              <div className="h-[37%] rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80"
                  alt="Kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-[60%] rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                  alt="Exterior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
