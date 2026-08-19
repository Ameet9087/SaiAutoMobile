import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Process from "./components/Process";
import Gallery from "./components/Gallery";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MobileBottomBar from "./components/MobileBottomBar";

export default function App() {
  return (
    <div className="app">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Process />
        <Gallery />
        <CTA />
        <Contact />
      </main>

      <Footer />
      <MobileBottomBar />
    </div>
  );
}