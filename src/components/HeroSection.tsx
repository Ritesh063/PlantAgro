import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, Truck, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-plants.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 hero-gradient" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-terracotta/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage-light text-sage text-sm font-medium mb-6">
              <Leaf className="w-4 h-4" />
              Fresh from the nursery
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Bring Nature
              <span className="block text-gradient">Into Your Home</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-lg mb-8">
              Discover the perfect plants for your space. From rare tropicals to 
              easy-care succulents, we connect plant lovers with trusted sellers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link to="/shop">
                <Button size="lg" className="gap-2 w-full sm:w-auto">
                  Shop Plants
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/seller">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Start Selling
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-sage-light">
                  <Truck className="w-5 h-5 text-sage" />
                </div>
                <span className="text-sm text-muted-foreground">Free Shipping</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-sage-light">
                  <Shield className="w-5 h-5 text-sage" />
                </div>
                <span className="text-sm text-muted-foreground">Plant Guarantee</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img
                src={heroImage}
                alt="Beautiful collection of indoor plants"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-2xl shadow-card animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-sage-light flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-foreground">500+</p>
                  <p className="text-sm text-muted-foreground">Plant Varieties</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
