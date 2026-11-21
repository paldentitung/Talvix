import Footer from "../components/layout/Footer";
import Hero from "../components/home/Hero";
import FeaturedJobs from "../components/home/FeaturedJobs";
import StatsBand from "../components/home/statsBand";
import CTASection from "../components/home/CTASection";
import WhyTalvix from "../components/home/WhyTalvix";

const HomePage = () => {
  return (
    <>
      <Hero />
      <FeaturedJobs />
      <StatsBand />
      <WhyTalvix />
      <CTASection />
      <Footer />
    </>
  );
};

export default HomePage;
