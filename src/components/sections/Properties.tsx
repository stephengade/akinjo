"use client";

import Link from "next/link";
import { Star, Heart, MapPin } from "lucide-react";
import { APARTMENTS } from "@/lib/constants";

export default function Properties() {
  return (
    <section id="properties" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-[#222222]">
            Available spaces
          </h2>
          <p className="text-[#717171] mt-1">
            {APARTMENTS.length} properties across 2 locations in Akure
          </p>
        </div>

        {/* Property Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {APARTMENTS.map((apartment) => (
            <Link
              key={apartment.id}
              href={`/property/${apartment.slug}`}
              className="group block"
            >
              {/* Image */}
              <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
                <img
                  src={apartment.image}
                  alt={apartment.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Heart Button */}
                <button
                  className="absolute top-3 right-3"
                  onClick={(e) => e.preventDefault()}
                >
                  <Heart
                    className="w-6 h-6 text-white drop-shadow-lg hover:scale-110 transition-transform"
                    strokeWidth={1.5}
                  />
                </button>

                {/* Featured Badge */}
                {apartment.featured && (
                  <div className="absolute top-3 left-3 bg-white px-2.5 py-1 rounded-full text-xs font-medium shadow-sm">
                    Guest favourite
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="space-y-0.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-[#222222]">
                    {apartment.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#222222]" />
                    <span className="text-sm text-[#222222]">4.9</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm text-[#717171]">
                  <MapPin className="w-3.5 h-3.5" />
                  {apartment.location}
                </div>
                <p className="text-sm text-[#717171]">
                  {apartment.beds} bed · {apartment.baths} bath ·{" "}
                  {apartment.guests} guests
                </p>
                <p className="pt-1">
                  <span className="font-medium">
                    {apartment.priceFormatted}
                  </span>
                  <span className="text-[#717171]"> night</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
