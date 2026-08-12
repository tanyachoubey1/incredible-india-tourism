import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedPlaces from "./components/FeaturedPlaces";
import InfoBanner from "./components/InfoBanner";
import Destinations from "./components/Destinations";
import TravelTips from "./components/TravelTips";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <Navbar scrollTo={scrollTo} />
      <Hero scrollTo={scrollTo} />
      <FeaturedPlaces scrollTo={scrollTo} />
      <InfoBanner scrollTo={scrollTo} />
      <Destinations />
      <TravelTips />
      <Footer scrollTo={scrollTo} />
    </div>
  );
}

export default App;