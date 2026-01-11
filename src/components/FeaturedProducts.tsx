import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

import monsteraImg from "@/assets/plant-monstera.jpg";
import fiddleImg from "@/assets/plant-fiddle.jpg";
import pothosImg from "@/assets/plant-pothos.jpg";
import snakeImg from "@/assets/plant-snake.jpg";
import peaceLilyImg from "@/assets/plant-peace-lily.jpg";
import succulentImg from "@/assets/plant-succulent.jpg";

const products = [
  {
    id: "1",
    name: "Monstera Deliciosa",
    price: 45.00,
    image: monsteraImg,
    category: "Tropical",
    seller: "Green Thumb Nursery",
    isNew: true,
  },
  {
    id: "2",
    name: "Fiddle Leaf Fig",
    price: 65.00,
    image: fiddleImg,
    category: "Indoor Trees",
    seller: "Plant Paradise",
    inStock: true,
  },
  {
    id: "3",
    name: "Golden Pothos",
    price: 28.00,
    image: pothosImg,
    category: "Hanging Plants",
    seller: "Urban Jungle Co",
    isNew: true,
  },
  {
    id: "4",
    name: "Snake Plant",
    price: 35.00,
    image: snakeImg,
    category: "Low Light",
    seller: "Nature's Best",
  },
  {
    id: "5",
    name: "Peace Lily",
    price: 32.00,
    image: peaceLilyImg,
    category: "Flowering",
    seller: "Bloom & Grow",
  },
  {
    id: "6",
    name: "Succulent Collection",
    price: 22.00,
    image: succulentImg,
    category: "Succulents",
    seller: "Desert Gems",
    isNew: true,
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Featured Plants
            </h2>
            <p className="text-muted-foreground max-w-lg">
              Handpicked selection of our most loved plants, ready to transform your space.
            </p>
          </div>
          <Link to="/shop">
            <Button variant="ghost" className="gap-2">
              View All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
