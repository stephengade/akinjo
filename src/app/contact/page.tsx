import { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import { CONTACT, LOCATIONS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us | Akinjo Properties",
  description:
    "Get in touch with Akinjo Properties. Book your shortlet apartment in Akure via WhatsApp, phone, or email. We're here to help 24/7.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-20">
        {/* Hero */}
        <section className="py-16 bg-[#F7F7F7]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-semibold text-[#222222] mb-6">
                Contact Us
              </h1>
              <p className="text-xl text-[#717171] leading-relaxed">
                Have questions or ready to book? We&apos;re here to help. Reach
                out to us through any of the channels below.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Options */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/${CONTACT.whatsapp}?text=Hello! I'm interested in booking an apartment at Akinjo Properties.`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 border border-[#DDDDDD] rounded-xl hover:border-[#2563EB] transition-colors group"
              >
                <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center mb-4">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-[#222222] mb-1 group-hover:text-[#2563EB]">
                  WhatsApp
                </h3>
                <p className="text-sm text-[#717171]">
                  Fastest way to reach us
                </p>
                <p className="text-sm font-medium mt-2">Chat now →</p>
              </a>

              {/* Phone */}
              <a
                href={`tel:${CONTACT.phone}`}
                className="p-6 border border-[#DDDDDD] rounded-xl hover:border-[#2563EB] transition-colors group"
              >
                <div className="w-12 h-12 bg-[#2563EB] rounded-full flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-[#222222] mb-1 group-hover:text-[#2563EB]">
                  Phone
                </h3>
                <p className="text-sm text-[#717171]">Call us directly</p>
                <p className="text-sm font-medium mt-2">{CONTACT.phone}</p>
              </a>

              {/* Email */}
              <a
                href={`mailto:${CONTACT.email}`}
                className="p-6 border border-[#DDDDDD] rounded-xl hover:border-[#2563EB] transition-colors group"
              >
                <div className="w-12 h-12 bg-[#717171] rounded-full flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-[#222222] mb-1 group-hover:text-[#2563EB]">
                  Email
                </h3>
                <p className="text-sm text-[#717171]">For detailed inquiries</p>
                <p className="text-sm font-medium mt-2 break-all">
                  {CONTACT.email}
                </p>
              </a>

              {/* Location */}
              <div className="p-6 border border-[#DDDDDD] rounded-xl">
                <div className="w-12 h-12 bg-[#F7F7F7] rounded-full flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-[#222222]" />
                </div>
                <h3 className="font-semibold text-[#222222] mb-1">Location</h3>
                <p className="text-sm text-[#717171]">Akure, Ondo State</p>
                <p className="text-sm font-medium mt-2">Nigeria</p>
              </div>
            </div>
          </div>
        </section>

        {/* Locations Map */}
        <section className="py-16 bg-[#F7F7F7]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
            <h2 className="text-2xl font-semibold text-[#222222] mb-8">
              Our Locations
            </h2>

            <div className="grid lg:grid-cols-2 gap-8">
              {LOCATIONS.map((location) => (
                <div
                  key={location.id}
                  className="bg-white rounded-xl overflow-hidden"
                >
                  <div className="h-[200px]">
                    <iframe
                      src={location.embedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      title={location.name}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-lg text-[#222222] mb-2">
                      {location.name}
                    </h3>
                    <p className="text-[#717171] text-sm mb-4">
                      {location.description}
                    </p>
                    <a
                      href={location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#2563EB] hover:underline"
                    >
                      Get directions →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
            <h2 className="text-2xl font-semibold text-[#222222] mb-8">
              Frequently Asked Questions
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-medium text-[#222222] mb-2">
                  How do I book?
                </h3>
                <p className="text-[#717171]">
                  Simply contact us via WhatsApp or phone to check availability
                  and make your reservation. We&apos;ll guide you through the
                  process.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-[#222222] mb-2">
                  What are your check-in/check-out times?
                </h3>
                <p className="text-[#717171]">
                  Standard check-in is 2:00 PM and check-out is 12:00 PM.
                  Flexible times can be arranged upon request.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-[#222222] mb-2">
                  Is there power backup?
                </h3>
                <p className="text-[#717171]">
                  Yes! All our properties have 24/7 power supply with generator
                  backup, so you never have to worry about electricity.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-[#222222] mb-2">
                  What payment methods do you accept?
                </h3>
                <p className="text-[#717171]">
                  We accept bank transfers, cash payments, and mobile payments.
                  Full payment is required before check-in.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
