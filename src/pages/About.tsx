import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Leaf, Users, Heart, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="py-16 hero-gradient">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage-light text-sage text-sm font-medium mb-6">
              <Leaf className="w-4 h-4" />
              Our Story
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6 max-w-3xl mx-auto">
              Bringing People and Plants Together
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              PlantAgro started with a simple mission: make it easy for everyone to 
              find the perfect plants and connect with passionate growers.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center animate-fade-up">
                <div className="w-16 h-16 mx-auto rounded-full bg-sage-light flex items-center justify-center mb-4">
                  <Leaf className="w-8 h-8 text-sage" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">Quality First</h3>
                <p className="text-muted-foreground">Every plant on our platform is verified for health and quality</p>
              </div>
              <div className="text-center animate-fade-up" style={{ animationDelay: "0.1s" }}>
                <div className="w-16 h-16 mx-auto rounded-full bg-terracotta-light flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-terracotta" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">Community</h3>
                <p className="text-muted-foreground">Supporting local growers and building a community of plant lovers</p>
              </div>
              <div className="text-center animate-fade-up" style={{ animationDelay: "0.2s" }}>
                <div className="w-16 h-16 mx-auto rounded-full bg-sage-light flex items-center justify-center mb-4">
                  <Heart className="w-8 h-8 text-sage" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">Care & Support</h3>
                <p className="text-muted-foreground">Expert advice and care tips to help your plants thrive</p>
              </div>
              <div className="text-center animate-fade-up" style={{ animationDelay: "0.3s" }}>
                <div className="w-16 h-16 mx-auto rounded-full bg-terracotta-light flex items-center justify-center mb-4">
                  <Award className="w-8 h-8 text-terracotta" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">Guarantee</h3>
                <p className="text-muted-foreground">30-day plant health guarantee on all purchases</p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We believe that plants have the power to transform spaces and improve lives. 
                Our platform connects plant enthusiasts with trusted sellers, making it easier 
                than ever to bring nature into homes and workplaces.
              </p>
              <p className="text-lg text-muted-foreground">
                Whether you're a first-time plant parent or a seasoned collector, 
                PlantAgro is here to help you find the perfect green companions for your journey.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
