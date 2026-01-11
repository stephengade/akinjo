import { Metadata } from "next";
import Link from "next/link";
import {
  Code2,
  Smartphone,
  Globe,
  Rocket,
  Mail,
  MessageCircle,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "GbolaByte Web Solutions | Professional Web Development Services",
  description:
    "Need a stunning website like this? GbolaByte Web Solutions creates beautiful, high-converting landing pages, web applications, and digital solutions for businesses in Nigeria and beyond.",
  keywords: [
    "web developer Nigeria",
    "website design Akure",
    "landing page designer",
    "shortlet website",
    "property website developer",
    "GbolaByte",
  ],
};

const SERVICES = [
  {
    icon: Globe,
    title: "Landing Pages",
    description:
      "High-converting, beautiful landing pages that turn visitors into customers.",
  },
  {
    icon: Smartphone,
    title: "Web Applications",
    description:
      "Custom web apps built with modern technologies for your business needs.",
  },
  {
    icon: Code2,
    title: "E-Commerce Sites",
    description:
      "Online stores that make selling easy and secure for your customers.",
  },
  {
    icon: Rocket,
    title: "SEO Optimization",
    description: "Get found on Google with websites built for search engines.",
  },
];

const PORTFOLIO_HIGHLIGHTS = [
  "Shortlet & Property Websites",
  "Business Landing Pages",
  "Booking Systems",
  "WhatsApp Integration",
  "Mobile-Responsive Design",
  "Fast Loading Speeds",
];

const TEAM = [
  {
    name: "Ilesanmi Tolulope",
    role: "Lead Developer",
  },
  {
    name: "Stephen Gbolagade",
    role: "Creative Director",
  },
];

export default function HireUsPage() {
  const whatsappMessage = encodeURIComponent(
    "Hello! I saw your work on Akinjo Properties and I'm interested in getting a website built. Can we discuss?"
  );

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="pt-16 pb-20 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full mb-6">
              <Code2 className="w-4 h-4" />
              <span className="text-sm font-medium">
                Professional Web Development
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Need a Website
              <br />
              <span className="text-white/80">Like This One?</span>
            </h1>

            <p className="text-xl text-white/90 mb-8 max-w-xl">
              We build stunning, high-converting websites for shortlets, real
              estate, businesses, and more. Let&apos;s bring your vision to
              life.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={`https://wa.me/2348012345678?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-4 rounded-lg font-medium transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
              <a
                href="mailto:hello@gbolabyte.com"
                className="inline-flex items-center gap-2 bg-white text-[#2563EB] px-6 py-4 rounded-lg font-medium hover:bg-white/90 transition-colors"
              >
                <Mail className="w-5 h-5" />
                Send Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-6 bg-[#F7F7F7] border-b border-[#EBEBEB]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
          <p className="text-center text-[#717171]">
            You&apos;re viewing{" "}
            <span className="font-medium text-[#222222]">
              Akinjo Properties
            </span>{" "}
            — a website built by{" "}
            <span className="font-medium text-[#2563EB]">
              GbolaByte Web Solutions
            </span>
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-[#222222] mb-4">
              What We Build
            </h2>
            <p className="text-[#717171] max-w-xl mx-auto">
              From simple landing pages to complex web applications, we deliver
              quality work that drives results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="p-6 border border-[#EBEBEB] rounded-xl hover:border-[#2563EB] hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-[#2563EB]" />
                  </div>
                  <h3 className="font-semibold text-[#222222] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#717171]">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-semibold text-[#222222] mb-6">
                Why Choose GbolaByte?
              </h2>
              <div className="space-y-4">
                {PORTFOLIO_HIGHLIGHTS.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2563EB]" />
                    <span className="text-[#222222]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl border border-[#EBEBEB]">
              <h3 className="text-xl font-semibold mb-6">Get a Free Quote</h3>
              <p className="text-[#717171] mb-6">
                Tell us about your project and we&apos;ll get back to you within
                24 hours with a free, no-obligation quote.
              </p>
              <div className="space-y-4">
                <a
                  href={`https://wa.me/2348012345678?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-4 rounded-lg font-medium transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us Now
                </a>
                <a
                  href="mailto:hello@gbolabyte.com?subject=Website Inquiry"
                  className="flex items-center justify-center gap-2 w-full border border-[#222222] text-[#222222] px-6 py-4 rounded-lg font-medium hover:bg-[#F7F7F7] transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  Send an Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-[#222222] mb-4">
              Meet the Team
            </h2>
            <p className="text-[#717171] max-w-xl mx-auto">
              Two passionate developers dedicated to building exceptional
              digital experiences for businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {TEAM.map((member, index) => (
              <div
                key={index}
                className="text-center p-8 border border-[#EBEBEB] rounded-xl hover:shadow-lg transition-all"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3 className="font-semibold text-[#222222] text-lg">
                  {member.name}
                </h3>
                <p className="text-[#717171]">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 text-center">
          <h2 className="text-3xl font-semibold text-[#222222] mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-[#717171] mb-8 max-w-xl mx-auto">
            Whether you need a simple landing page or a full-featured web
            application, we&apos;re here to help you succeed online.
          </p>
          <a
            href={`https://wa.me/2348012345678?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-8 py-4 rounded-lg font-medium transition-colors"
          >
            Let&apos;s Talk
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-[#EBEBEB]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Code2 className="w-6 h-6 text-[#2563EB]" />
              <span className="font-bold text-[#222222]">
                GbolaByte Web Solutions
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-[#717171]">
              <Link href="/" className="hover:text-[#222222] transition-colors">
                ← Back to Akinjo Properties
              </Link>
              <a
                href="https://stephengade.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#222222] transition-colors"
              >
                stephengade.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
