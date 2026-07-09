import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/LandingPageSecation/Hero/Hero";
import SearchSection from "../../components/LandingPageSecation/SearchSection/SearchSection";
import Services from "../../components/LandingPageSecation/Services/Services";
import HealthcareNetwork from "../../components/LandingPageSecation/HealthcareNetwork/HealthcareNetwork";
import ChooseUs from "../../components/LandingPageSecation/ChooseUs/ChooseUs";
import Statistics from "../../components/LandingPageSecation/Statistics/Statistics";
import Testimonials from "../../components/LandingPageSecation/Testimonials/Testimonials";
import CTASection from "../../components/LandingPageSecation/CTASection/CTASection";
import Footer from "../../components/LandingPageSecation/Footer/Footer";
const LandingPage=()=>{
    return (
      <div className="min-h-screen bg-white">
        <Navbar />

        <main className="overflow-x-hidden">
          <Hero />
          <SearchSection />
          <Services />
          <HealthcareNetwork />
          <ChooseUs />
          <Statistics />
          <Testimonials />
          <CTASection />
          <Footer />
        </main>
      </div>
    );
}
export default LandingPage;