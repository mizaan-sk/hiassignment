import Banner from "@/components/Banner";
import CongressHighlights from "@/components/CongressHighlights";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import MeetSection from "@/components/MeetSection";
import Navbar from "@/components/Navbar";
import OurLegacy from "@/components/OurLegacy";
import Venue from "@/components/Venue";
import VideoSection from "@/components/VideoSection";
import WelcomeSection from "@/components/WelcomeSection";
import WhyAttendSection from "@/components/WhyAttendSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Banner/>
      <VideoSection/>
      <WelcomeSection/>
      <WhyAttendSection/>   
      <CongressHighlights/>
      <MeetSection/>
      <Venue/>
      <OurLegacy/>
      <CtaSection/>
      <Footer/>
    </>
  );
}
