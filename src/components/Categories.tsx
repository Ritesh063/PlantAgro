import { Link } from "react-router-dom";
import { Flower2, TreePine, Sun, Droplets, Sprout, Heart } from "lucide-react";

const categories = [
  {
    name: "Indoor Plants",
    icon: Flower2,
    count: 124,
    color: "bg-sage-light text-sage",
  },
  {
    name: "Outdoor Plants",
    icon: TreePine,
    count: 89,
    color: "bg-accent text-accent-foreground",
  },
  {
    name: "Succulents",
    icon: Sun,
    count: 67,
    color: "bg-terracotta-light text-terracotta",
  },
  {
    name: "Tropical",
    icon: Droplets,
    count: 52,
    color: "bg-sage-light text-sage",
  },
  {
    name: "Seedlings",
    icon: Sprout,
    count: 38,
    color: "bg-accent text-accent-foreground",
  },
  {
    name: "Popular",
    icon: Heart,
    count: 45,
    color: "bg-terracotta-light text-terracotta",
  },
];

const Categories = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Shop by Category
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Find the perfect plant for any space and skill level
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                to={`/shop?category=${category.name.toLowerCase()}`}
                className="group animate-fade-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="bg-card rounded-2xl p-6 text-center hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                  <div
                    className={`w-14 h-14 mx-auto rounded-full ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-medium text-foreground mb-1">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.count} plants
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
