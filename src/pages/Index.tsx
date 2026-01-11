import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/FeaturedProducts";
import SellerCTA from "@/components/SellerCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <Categories />
      <FeaturedProducts />
      <SellerCTA />
      <Footer />
    </div>
  );
};

export default Index;
