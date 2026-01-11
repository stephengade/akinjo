"use client";

import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-12 bg-white border-t border-[#EBEBEB]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
        {/* Header */}
        <div className="flex items-center gap-2 mb-8">
          <Star className="w-5 h-5 fill-[#222222]" />
          <h2 className="text-2xl font-semibold text-[#222222]">
            4.9 · {TESTIMONIALS.length} reviews
          </h2>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="space-y-3">
              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-sm text-[#717171]">{t.location}</p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#222222]" />
                ))}
                <span className="text-sm text-[#717171] ml-1">· Dec 2025</span>
              </div>

              {/* Text */}
              <p className="text-[#222222]">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
