"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Search } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import BookingModal from "@/components/ui/BookingModal";

const NAV_ITEMS = [
  { href: "/#properties", label: "Properties" },
  { href: "/#amenities", label: "Amenities" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#locations", label: "Locations" },
  { href: "/#testimonials", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white border-b border-[#EBEBEB]"
            : "bg-white/80 backdrop-blur-lg"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <svg
                viewBox="0 0 32 32"
                className="w-8 h-8 text-[#2563EB]"
                fill="currentColor"
              >
                <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.96 3.396l.01.415.001.228c0 4.062-2.877 6.478-6.357 6.478-2.224 0-4.556-1.258-6.709-3.386l-.257-.26-.172-.179h-.212l-.257.26c-2.153 2.128-4.486 3.386-6.71 3.386-3.48 0-6.356-2.416-6.356-6.478 0-1.377.275-2.505 1.084-4.197l.345-.737c.982-2.026 5.26-10.868 7.1-14.676l.533-1.025C10.537 1.963 11.992 1 14 1h2z" />
              </svg>
              <span className="text-xl font-bold text-[#2563EB] hidden sm:block">
                akinjo
              </span>
            </Link>

            {/* Desktop Navigation - Interactive Search Bar */}
            <nav className="hidden lg:flex items-center">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="flex items-center bg-white border border-[#DDDDDD] rounded-full shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="px-6 py-3 text-sm font-medium text-[#222222] border-r border-[#DDDDDD]">
                  Anywhere in Akure
                </span>
                <span className="px-6 py-3 text-sm font-medium text-[#222222] border-r border-[#DDDDDD]">
                  Any week
                </span>
                <span className="px-6 py-3 text-sm text-[#717171]">
                  Add guests
                </span>
                <span className="m-2 p-3 bg-[#2563EB] rounded-full text-white">
                  <Search className="w-4 h-4" />
                </span>
              </button>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="hidden md:block text-sm font-medium text-[#222222] hover:bg-[#F7F7F7] px-4 py-3 rounded-full transition-colors"
              >
                Book your stay
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex items-center gap-3 border border-[#DDDDDD] rounded-full p-2 pl-3 hover:shadow-md transition-shadow"
              >
                <Menu className="w-4 h-4 text-[#222222]" />
                <div className="w-8 h-8 bg-[#717171] rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/25 z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="fixed top-20 right-6 z-50 bg-white rounded-2xl shadow-xl border border-[#DDDDDD] overflow-hidden min-w-[240px]"
            >
              <div className="py-2">
                {NAV_ITEMS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-3 text-[#222222] hover:bg-[#F7F7F7] text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="border-t border-[#EBEBEB] my-2" />
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsBookingOpen(true);
                  }}
                  className="block w-full text-left px-4 py-3 text-[#222222] font-medium hover:bg-[#F7F7F7] text-sm"
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </>
  );
}
