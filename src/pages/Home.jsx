import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedDishes from "../components/FeaturedDishes";
import WhyChooseUs from "../components/WhyChooseUs";
import ChefSpecial from "../components/ChefSpecial";
import ReviewsSection from "../components/ReviewsSection";
import Footer from "../components/Footer";
import Stats from "../components/Stats";
import AboutSection from "../components/AboutSection";
function Home() {
  return (
    <div className="bg-[#FAF7F2] text-[#1F2937] min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedDishes />
      <WhyChooseUs />
      <ChefSpecial />
      <ReviewsSection />
      <Footer />
    </div>
  );
}

export default Home;