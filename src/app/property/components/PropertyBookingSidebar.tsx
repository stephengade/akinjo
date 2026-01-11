"use client";

import { useState } from "react";
import { Calendar, Users, Moon } from "lucide-react";
import { CONTACT } from "@/lib/constants";

interface Apartment {
  id: string;
  name: string;
  location: string;
  price: number;
  priceFormatted: string;
  beds: number;
  baths: number;
  guests: number;
}

interface PropertyBookingSidebarProps {
  apartment: Apartment;
}

export default function PropertyBookingSidebar({
  apartment,
}: PropertyBookingSidebarProps) {
  const [checkIn, setCheckIn] = useState("");
  const [nights, setNights] = useState(1);
  const [guests, setGuests] = useState(1);

  // Calculate total
  const total = apartment.price * nights;
  const totalFormatted = `₦${total.toLocaleString()}`;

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

  // Generate WhatsApp message
  const handleBooking = () => {
    const checkInDate = checkIn
      ? new Date(checkIn).toLocaleDateString("en-NG", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "Not specified";

    const checkOutDate = checkIn ? getCheckoutDate() : "Not specified";

    const message = `Hello! I'd like to book the *${apartment.name}* at Akinjo Properties.

📍 *Location:* ${apartment.location}, Akure
🏠 *Property:* ${apartment.name}
📅 *Check-in:* ${checkInDate}
📅 *Check-out:* ${checkOutDate}
🌙 *Number of Nights:* ${nights}
👥 *Number of Guests:* ${guests}
💰 *Total Price:* ${totalFormatted}

Please confirm availability and provide payment details. Thank you!`;

    window.open(
      `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="sticky top-24 border border-[#DDDDDD] rounded-xl p-6 shadow-lg">
      {/* Price */}
      <div className="flex items-baseline gap-1 mb-6">
        <span className="text-2xl font-semibold">
          {apartment.priceFormatted}
        </span>
        <span className="text-[#717171]">night</span>
      </div>

      {/* Form */}
      <div className="space-y-4 mb-4">
        {/* Check-in Date */}
        <div>
          <label className="flex items-center gap-2 text-xs font-medium text-[#222222] mb-1.5 uppercase tracking-wide">
            <Calendar className="w-3.5 h-3.5" />
            Check-in
          </label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="w-full px-3 py-2.5 border border-[#DDDDDD] rounded-lg text-sm focus:outline-none focus:border-[#2563EB] transition-colors"
          />
        </div>

        {/* Nights */}
        <div>
          <label className="flex items-center gap-2 text-xs font-medium text-[#222222] mb-1.5 uppercase tracking-wide">
            <Moon className="w-3.5 h-3.5" />
            Nights
          </label>
          <div className="flex items-center border border-[#DDDDDD] rounded-lg">
            <button
              onClick={() => setNights(Math.max(1, nights - 1))}
              className="px-4 py-2.5 hover:bg-[#F7F7F7] transition-colors"
            >
              -
            </button>
            <span className="flex-1 text-center font-medium">{nights}</span>
            <button
              onClick={() => setNights(nights + 1)}
              className="px-4 py-2.5 hover:bg-[#F7F7F7] transition-colors"
            >
              +
            </button>
          </div>
          {checkIn && (
            <p className="text-xs text-[#717171] mt-1">
              Checkout: {getCheckoutDate()}
            </p>
          )}
        </div>

        {/* Guests */}
        <div>
          <label className="flex items-center gap-2 text-xs font-medium text-[#222222] mb-1.5 uppercase tracking-wide">
            <Users className="w-3.5 h-3.5" />
            Guests
          </label>
          <div className="flex items-center border border-[#DDDDDD] rounded-lg">
            <button
              onClick={() => setGuests(Math.max(1, guests - 1))}
              className="px-4 py-2.5 hover:bg-[#F7F7F7] transition-colors"
            >
              -
            </button>
            <span className="flex-1 text-center font-medium">{guests}</span>
            <button
              onClick={() => setGuests(Math.min(apartment.guests, guests + 1))}
              className="px-4 py-2.5 hover:bg-[#F7F7F7] transition-colors"
            >
              +
            </button>
          </div>
          <p className="text-xs text-[#717171] mt-1">
            Max {apartment.guests} guests
          </p>
        </div>
      </div>

      {/* Book Button */}
      <button
        onClick={handleBooking}
        className="w-full flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 py-3.5 rounded-lg font-medium transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Reserve on WhatsApp
      </button>

      <p className="text-center text-xs text-[#717171] mt-3">
        You won&apos;t be charged yet
      </p>

      {/* Price Breakdown */}
      <div className="border-t border-[#EBEBEB] mt-6 pt-6 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-[#717171] underline">
            {apartment.priceFormatted} × {nights} night{nights > 1 ? "s" : ""}
          </span>
          <span>{totalFormatted}</span>
        </div>
        <div className="flex justify-between font-semibold pt-3 border-t border-[#EBEBEB]">
          <span>Total</span>
          <span>{totalFormatted}</span>
        </div>
      </div>
    </div>
  );
}
