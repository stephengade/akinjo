"use client";

import { AMENITIES } from "@/lib/constants";

export default function Amenities() {
  return (
    <section
      id="amenities"
      className="py-12 bg-white border-t border-[#EBEBEB]"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-20">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-[#222222]">
            What this place offers
          </h2>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {AMENITIES.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <div key={index} className="flex items-center gap-4 py-3">
                <Icon className="w-6 h-6 text-[#222222]" />
                <span className="text-[#222222]">{amenity.name}</span>
              </div>
            );
          })}
        </div>

        {/* Button */}
        <div className="mt-6">
          <button className="px-5 py-2.5 border border-[#222222] rounded-lg font-medium hover:bg-[#F7F7F7] transition-colors">
            Show all amenities
          </button>
        </div>
      </div>
    </section>
  );
}
