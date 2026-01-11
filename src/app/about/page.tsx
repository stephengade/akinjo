import { Metadata } from "next";
import Link from "next/link";
import { Star, Users, Home, Award } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us | Akinjo Properties",
  description:
    "Learn about Akinjo Properties - your trusted partner for premium shortlet apartments in Akure, Ondo State. Discover our story, mission, and commitment to exceptional hospitality.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-[#F7F7F7]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-semibold text-[#222222] mb-6">
                About Akinjo Properties
              </h1>
              <p className="text-xl text-[#717171] leading-relaxed">
                We provide premium shortlet apartments in Akure, Ondo State,
                offering comfort, convenience, and exceptional hospitality for
                every guest.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 border-b border-[#EBEBEB]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <Users className="w-8 h-8 text-[#2563EB]" />
                </div>
                <div className="text-3xl font-semibold text-[#222222]">
                  100+
                </div>
                <div className="text-[#717171]">Happy Guests</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <Star className="w-8 h-8 text-[#2563EB]" />
                </div>
                <div className="text-3xl font-semibold text-[#222222]">4.9</div>
                <div className="text-[#717171]">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <Home className="w-8 h-8 text-[#2563EB]" />
                </div>
                <div className="text-3xl font-semibold text-[#222222]">3</div>
                <div className="text-[#717171]">Property Types</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <Award className="w-8 h-8 text-[#2563EB]" />
                </div>
                <div className="text-3xl font-semibold text-[#222222]">2+</div>
                <div className="text-[#717171]">Years Experience</div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-semibold text-[#222222] mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-[#222222] leading-relaxed">
                  <p>
                    Akinjo Properties was founded with a simple mission: to
                    provide visitors to Akure with comfortable, affordable, and
                    well-maintained accommodation that feels like home.
                  </p>
                  <p>
                    We understand that whether you&apos;re traveling for
                    business, visiting family, or exploring the beautiful city
                    of Akure, you deserve a space that meets your needs without
                    compromise.
                  </p>
                  <p>
                    Our properties are carefully curated and maintained to the
                    highest standards. From constant power supply to high-speed
                    internet, we ensure every amenity you need is readily
                    available.
                  </p>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden h-[400px]">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
                  alt="Akinjo Properties interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-[#F7F7F7]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
            <h2 className="text-3xl font-semibold text-[#222222] mb-12 text-center">
              What We Stand For
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl">
                <h3 className="text-xl font-semibold text-[#222222] mb-3">
                  Quality First
                </h3>
                <p className="text-[#717171]">
                  Every property is thoroughly inspected and maintained to
                  ensure it meets our high standards of quality and comfort.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl">
                <h3 className="text-xl font-semibold text-[#222222] mb-3">
                  Guest Satisfaction
                </h3>
                <p className="text-[#717171]">
                  Your comfort is our priority. We go above and beyond to ensure
                  every stay is memorable and hassle-free.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl">
                <h3 className="text-xl font-semibold text-[#222222] mb-3">
                  Honest Communication
                </h3>
                <p className="text-[#717171]">
                  We believe in transparency. What you see is what you get, and
                  we&apos;re always available to address your questions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 text-center">
            <h2 className="text-3xl font-semibold text-[#222222] mb-4">
              Ready to book your stay?
            </h2>
            <p className="text-[#717171] mb-8 max-w-md mx-auto">
              Browse our available properties or contact us directly to find the
              perfect accommodation for your trip.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/#properties"
                className="px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg font-medium transition-colors"
              >
                View Properties
              </Link>
              <a
                href={`https://wa.me/${CONTACT.whatsapp}?text=Hello! I'd like to learn more about Akinjo Properties.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-[#222222] rounded-lg font-medium hover:bg-[#F7F7F7] transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
