import Link from "next/link";
import { CONTACT } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[#F7F7F7] border-t border-[#EBEBEB]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-12">
        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-[#DDDDDD]">
          {/* Support */}
          <div>
            <h3 className="font-medium text-[#222222] mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/contact"
                  className="text-[#222222] text-sm hover:underline"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#222222] text-sm hover:underline"
                >
                  Contact us
                </a>
              </li>
            </ul>
          </div>

          {/* Browse */}
          <div>
            <h3 className="font-medium text-[#222222] mb-4">Browse</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/#properties"
                  className="text-[#222222] text-sm hover:underline"
                >
                  Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/#amenities"
                  className="text-[#222222] text-sm hover:underline"
                >
                  Amenities
                </Link>
              </li>
              <li>
                <Link
                  href="/#gallery"
                  className="text-[#222222] text-sm hover:underline"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/#testimonials"
                  className="text-[#222222] text-sm hover:underline"
                >
                  Reviews
                </Link>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="font-medium text-[#222222] mb-4">Locations</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/#locations"
                  className="text-[#222222] text-sm hover:underline"
                >
                  Oke-Iya, Ijoka
                </Link>
              </li>
              <li>
                <Link
                  href="/#locations"
                  className="text-[#222222] text-sm hover:underline"
                >
                  Oba Ile
                </Link>
              </li>
            </ul>
          </div>

          {/* Akinjo */}
          <div>
            <h3 className="font-medium text-[#222222] mb-4">
              Akinjo Properties
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-[#222222] text-sm hover:underline"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#222222] text-sm hover:underline"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#222222] text-sm hover:underline"
                >
                  Book on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6">
          <div className="flex flex-wrap items-center gap-2 text-sm text-[#717171]">
            <span>© {new Date().getFullYear()} Akinjo Properties</span>
            <span>·</span>
            <span>
              Built by{" "}
              <Link
                href="/hire-us"
                className="font-medium text-[#2563EB] hover:underline"
              >
                GbolaByte Web Solutions
              </Link>
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-[#222222] hover:opacity-70 transition-opacity"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
            <a
              href="#"
              className="text-[#222222] hover:opacity-70 transition-opacity"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153.555.556.9 1.112 1.153 1.772.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 01-1.153 1.772c-.556.555-1.112.9-1.772 1.153-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.883 4.883 0 01-1.772-1.153 4.883 4.883 0 01-1.153-1.772c-.247-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.883 4.883 0 011.153-1.772A4.883 4.883 0 015.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 1.802c-2.67 0-2.986.01-4.04.059-.976.044-1.505.207-1.857.344-.467.182-.8.399-1.15.748-.35.35-.566.684-.749 1.15-.137.353-.3.882-.344 1.857-.048 1.055-.058 1.37-.058 4.041 0 2.67.01 2.986.058 4.04.045.977.207 1.505.344 1.858.182.466.399.8.749 1.15.349.349.683.566 1.15.748.352.137.88.3 1.856.344 1.054.048 1.37.058 4.041.058 2.67 0 2.987-.01 4.04-.058.977-.045 1.505-.207 1.858-.344.466-.182.8-.4 1.15-.749.35-.349.566-.683.748-1.15.137-.352.3-.88.344-1.856.048-1.055.058-1.37.058-4.041 0-2.67-.01-2.986-.058-4.04-.045-.977-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.749c-.353-.137-.882-.3-1.857-.344-1.054-.048-1.37-.058-4.041-.058zm0 3.063a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 8.468a3.333 3.333 0 100-6.666 3.333 3.333 0 000 6.666zm6.538-8.671a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z" />
              </svg>
            </a>
            <a
              href="#"
              className="text-[#222222] hover:opacity-70 transition-opacity"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
