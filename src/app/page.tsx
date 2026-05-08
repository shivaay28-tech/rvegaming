import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Ticker from "./components/Ticker";
import GamesSection from "./components/GamesSection";
import WhySection from "./components/WhySection";
import ApiSection from "./components/ApiSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <Ticker />
        <GamesSection />
        <WhySection />
        <ApiSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
