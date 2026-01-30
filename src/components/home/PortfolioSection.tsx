import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import portfolioKitchen from "@/assets/portfolio-kitchen.jpg";
import portfolioWardrobe from "@/assets/portfolio-wardrobe.jpg";
import portfolioTvCabinet from "@/assets/portfolio-tv-cabinet.jpg";

const portfolioItems = [
  {
    image: portfolioKitchen,
    title: "Modern Kitchen Design",
    category: "Kitchen Cabinets",
    location: "Bangsar, KL",
  },
  {
    image: portfolioWardrobe,
    title: "Scandinavian Wardrobe",
    category: "Wardrobes",
    location: "Mont Kiara, KL",
  },
  {
    image: portfolioTvCabinet,
    title: "Contemporary TV Wall",
    category: "Living Room",
    location: "Damansara Heights",
  },
];

export const PortfolioSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-xl">
            <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
              Our Portfolio
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
              Featured Projects
            </h2>
          </div>
          <Link to="/portfolio">
            <Button variant="outline" size="lg">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/90 via-accent/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-accent-foreground">
                <span className="inline-block px-3 py-1 bg-primary/80 text-primary-foreground text-xs font-medium rounded-full mb-3">
                  {item.category}
                </span>
                <h3 className="font-serif text-xl font-semibold mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-accent-foreground/70">{item.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
