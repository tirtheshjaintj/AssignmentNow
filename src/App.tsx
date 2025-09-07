import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ScrollIndicator from "./components/ScrollIndicator";
import DecorativeElements from "./components/DecorativeElements";
import ClientLogosSection from "./components/ClientLogosSection";

export default function App() {
  return (
    <div>
      <div className="min-h-screen w-full pb-[100px] md:pb-[0px] bg-[#141429] text-center md:bg-[linear-gradient(80deg,#141429_50%,#7586ff_50%)] relative overflow-hidden">
        <Navbar />
        <Hero />
        <ScrollIndicator />
        <DecorativeElements />
      </div>
      <ClientLogosSection />
    </div>
  );
}
