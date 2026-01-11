"use client";

import { MapPin, ExternalLink } from "lucide-react";
import { LOCATIONS } from "@/lib/constants";

export default function Locations() {
  return (
    <section
      id="locations"
      className="py-12 bg-white border-t border-[#EBEBEB]"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-20">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-[#222222]">
            Where you&apos;ll be
          </h2>
        </div>

        {/* Map */}
        <div className="rounded-xl overflow-hidden h-[350px] mb-8">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126693.71!2d5.05!3d7.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1047836c08b3e6c5%3A0x9a8b3c3c3c3c3c3c!2sAkure%2C%20Ondo%20State%2C%20Nigeria!5e0!3m2!1sen!2sng!4v1600000000000!5m2!1sen!2sng"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="Akure Map"
          />
        </div>

        {/* Location Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {LOCATIONS.map((location) => (
            <div key={location.id} className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5" />
                <div>
                  <h3 className="font-medium text-lg">{location.name}</h3>
                  <p className="text-sm text-[#717171]">Akure, Ondo State</p>
                </div>
              </div>

              <p className="text-[#222222]">{location.description}</p>

              <div className="space-y-1">
                <p className="text-sm text-[#717171] font-medium">Nearby:</p>
                {location.landmarks.map((landmark, i) => (
                  <p key={i} className="text-sm">
                    • {landmark}
                  </p>
                ))}
              </div>

              <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium underline hover:no-underline"
              >
                Get directions <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
