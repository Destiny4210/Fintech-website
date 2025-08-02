import Featurescard from "./Components/Featurescard";
import NavBar from "./Components/Navbar";
import Footer from "./Sections/Footer";
import Herofooter from "./Sections/Headerfooter";
import HeroSection from "./Sections/Herosection";
import Ready from "./Sections/Ready";
import Securitysect from "./Sections/Security";
import Successsect from "./Sections/Success";
import Testimonialsect from "./Sections/Testimonial";



const Home = () => {
  return (
    <>
      <NavBar />
      <HeroSection />
      <Herofooter />
      <Featurescard />
      <Securitysect />
      <Successsect />
      <Testimonialsect />
      <Ready />
      <Footer />
    </>
  );
};

export default Home;

