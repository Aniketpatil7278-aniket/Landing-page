import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/LandingPageSecation/Hero/Hero";
import SearchSection from "../../components/LandingPageSecation/SearchSection/SearchSection";
import Services from "../../components/LandingPageSecation/Services/Services";
import HealthcareNetwork from "../../components/LandingPageSecation/HealthcareNetwork/HealthcareNetwork";
const LandingPage=()=>{
    return (
      <div className="min-h-screen bg-white">
        <Navbar />

        <main className="overflow-x-hidden">
          <Hero />
          <SearchSection />
          <Services />
          <HealthcareNetwork />
        </main>
      </div>
    );
}
export default LandingPage;