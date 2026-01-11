import { Button } from "@/components/ui/button";
import { ArrowRight, Store, TrendingUp, Users } from "lucide-react";
import { Link } from "react-router-dom";

const SellerCTA = () => {
  return (
    <section className="py-20 bg-forest relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sage/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-terracotta/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Start Selling Your Plants Today
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-lg">
              Join our community of plant sellers. List your products, manage
              orders, and grow your business with PlantAgro's powerful seller tools.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link to="/seller">
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2 w-full sm:w-auto"
                >
                  Become a Seller
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-primary-foreground/30 text-primary-foreground bg-blue-300 hover:bg-primary-foreground/10"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-primary-foreground/20 flex items-center justify-center mb-4">
                <Store className="w-6 h-6 text-primary-foreground" />
              </div>
              <p className="text-3xl font-display font-bold text-primary-foreground mb-1">
                200+
              </p>
              <p className="text-sm text-primary-foreground/70">Active Sellers</p>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-primary-foreground/20 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary-foreground" />
              </div>
              <p className="text-3xl font-display font-bold text-primary-foreground mb-1">
                15K+
              </p>
              <p className="text-sm text-primary-foreground/70">Orders Monthly</p>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-primary-foreground/20 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary-foreground" />
              </div>
              <p className="text-3xl font-display font-bold text-primary-foreground mb-1">
                50K+
              </p>
              <p className="text-sm text-primary-foreground/70">Happy Customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SellerCTA;
