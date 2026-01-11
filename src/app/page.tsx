import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Amenities from "@/components/sections/Amenities";
import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import Locations from "@/components/sections/Locations";
import Properties from "@/components/sections/Properties";
import Testimonials from "@/components/sections/Testimonials";


export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Properties />
      <Amenities />
      <Gallery />
      <Locations />
      <Testimonials />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
