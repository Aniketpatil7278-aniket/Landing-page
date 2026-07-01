import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/LandingPageSecation/Hero/Hero";
import SearchSection from "../../components/LandingPageSecation/SearchSection/SearchSection";
import Services from "../../components/LandingPageSecation/Services/Services";
const LandingPage=()=>{
    return (
      <div>
        <Navbar />
        <Hero />
        <SearchSection />
        <Services />
      </div>
    );
}
export default LandingPage;