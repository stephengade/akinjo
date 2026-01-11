"use client";

import { useState } from "react";
import { X, Calendar, MapPin, Users, Moon } from "lucide-react";
import { LOCATIONS, APARTMENTS, CONTACT } from "@/lib/constants";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProperty?: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  preselectedProperty,
}: BookingModalProps) {
  const [location, setLocation] = useState(preselectedProperty ? "" : "");
  const [checkIn, setCheckIn] = useState("");
  const [nights, setNights] = useState(1);
  const [guests, setGuests] = useState(1);
  const [propertyType, setPropertyType] = useState(preselectedProperty || "");

  // Get unique property types
  const propertyTypes = [...new Set(APARTMENTS.map((a) => a.name))];

  // Calculate checkout date
  const getCheckoutDate = () => {
    if (!checkIn) return "";
    const date = new Date(checkIn);
    date.setDate(date.getDate() + nights);
    return date.toLocaleDateString("en-NG", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  // Get price estimate
  const getPriceEstimate = () => {
    const apt = APARTMENTS.find(
      (a) =>
        a.name === propertyType && (location ? a.locationId === location : true)
    );
    if (apt) {
      return `₦${(apt.price * nights).toLocaleString()}`;
    }
    return null;
  };

  // Generate WhatsApp message
  const generateWhatsAppMessage = () => {
    const checkInDate = checkIn
      ? new Date(checkIn).toLocaleDateString("en-NG", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "Not specified";

    const locationName =
      LOCATIONS.find((l) => l.id === location)?.name || "Any location";

    const message = `Hello! I'd like to book a shortlet apartment at Akinjo Properties.

📍 *Location:* ${locationName}
🏠 *Property Type:* ${propertyType || "Any available"}
📅 *Check-in:* ${checkInDate}
🌙 *Number of Nights:* ${nights}
👥 *Number of Guests:* ${guests}
${getPriceEstimate() ? `💰 *Estimated Total:* ${getPriceEstimate()}` : ""}

Please confirm availability and provide payment details. Thank you!`;

    return encodeURIComponent(message);
  };

  const handleSubmit = () => {
    const message = generateWhatsAppMessage();
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${message}`, "_blank");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#EBEBEB]">
          <h2 className="text-xl font-semibold">Book your stay</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F7F7F7] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Location */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-[#222222] mb-2">
              <MapPin className="w-4 h-4" />
              Location
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-3 border border-[#DDDDDD] rounded-lg focus:outline-none focus:border-[#2563EB] transition-colors"
            >
              <option value="">Any location</option>
              {LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>

          {/* Property Type */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-[#222222] mb-2">
              🏠 Property Type
            </label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-4 py-3 border border-[#DDDDDD] rounded-lg focus:outline-none focus:border-[#2563EB] transition-colors"
            >
              <option value="">Any type</option>
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Check-in Date */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-[#222222] mb-2">
              <Calendar className="w-4 h-4" />
              Check-in Date
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="w-full px-4 py-3 border border-[#DDDDDD] rounded-lg focus:outline-none focus:border-[#2563EB] transition-colors"
            />
          </div>

          {/* Number of Nights */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-[#222222] mb-2">
              <Moon className="w-4 h-4" />
              Number of Nights
            </label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setNights(Math.max(1, nights - 1))}
                className="w-10 h-10 border border-[#DDDDDD] rounded-full flex items-center justify-center hover:border-[#222222] transition-colors"
              >
                -
              </button>
              <span className="text-lg font-medium w-8 text-center">
                {nights}
              </span>
              <button
                onClick={() => setNights(nights + 1)}
                className="w-10 h-10 border border-[#DDDDDD] rounded-full flex items-center justify-center hover:border-[#222222] transition-colors"
              >
                +
              </button>
              <span className="text-sm text-[#717171]">
                {checkIn && `Checkout: ${getCheckoutDate()}`}
              </span>
            </div>
          </div>

          {/* Number of Guests */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-[#222222] mb-2">
              <Users className="w-4 h-4" />
              Number of Guests
            </label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="w-10 h-10 border border-[#DDDDDD] rounded-full flex items-center justify-center hover:border-[#222222] transition-colors"
              >
                -
              </button>
              <span className="text-lg font-medium w-8 text-center">
                {guests}
              </span>
              <button
                onClick={() => setGuests(guests + 1)}
                className="w-10 h-10 border border-[#DDDDDD] rounded-full flex items-center justify-center hover:border-[#222222] transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Price Estimate */}
          {getPriceEstimate() && (
            <div className="bg-[#F7F7F7] rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="text-[#717171]">Estimated total</span>
                <span className="text-xl font-semibold">
                  {getPriceEstimate()}
                </span>
              </div>
              <p className="text-xs text-[#717171] mt-1">
                for {nights} night{nights > 1 ? "s" : ""}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[#EBEBEB]">
          <button
            onClick={handleSubmit}
            className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-4 rounded-lg font-medium transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Book on WhatsApp
          </button>
          <p className="text-center text-xs text-[#717171] mt-3">
            You&apos;ll be redirected to WhatsApp to complete your booking
          </p>
        </div>
      </div>
    </div>
  );
}
