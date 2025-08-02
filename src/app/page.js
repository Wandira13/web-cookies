import Image from "next/image";
import Navbar from "./Components/Navbar";
import HomeSection from "./Home";
import AboutSection from "./AboutSection";

export default function Home() {
  return (
    
    <div>
      <Navbar />
      <HomeSection />
      <AboutSection />
    </div>
  );
}
