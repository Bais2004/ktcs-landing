import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Product from "@/components/Product";
import Leadership from "@/components/Leadership";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Product />
      <Leadership />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}