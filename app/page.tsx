import Contact from "./components/Contact";
import CoreValues from "./components/CoreValues";
import FitnessVision from "./components/FitnessVision";
import Footer from "./components/Footer";
import Hero from "./components/hero";
import Navbar from "./components/Navbar";
import OurStory from "./components/OurStory";
import OurTeam from "./components/OurTeam";
import ScrollEffects from "./components/ScrollEffects";

export default function Home() {
  return (
    <>
      <ScrollEffects />
      <Navbar />
      <main className="relative">
        <Hero />
        <FitnessVision />
        <CoreValues />
        <OurStory />
        <OurTeam />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
