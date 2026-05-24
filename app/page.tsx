import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import MenuGrid from "@/components/MenuGrid";
import BeverageHub from "@/components/BeverageHub";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";
import TodayOffer from "@/components/TodayOffer";

export default function HomePage() {
  return (
    <main className="bg-[#FAF6EE]">
      <Header />

      <Hero />

      <TodayOffer />

      <div className="checker-divider" />

      <Categories />

      <MenuGrid />

      <div className="checker-divider" />

      <BeverageHub />

      <div className="checker-divider" />

      <BookingSection />

      <Footer />
    </main>
  );
}