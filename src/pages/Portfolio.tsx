import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/home/CTASection";
import { motion } from "framer-motion";
import { useState } from "react";
import portfolioKitchen from "@/assets/portfolio-kitchen.jpg";
import portfolioWardrobe from "@/assets/portfolio-wardrobe.jpg";
import portfolioTvCabinet from "@/assets/portfolio-tv-cabinet.jpg";
import heroKitchen from "@/assets/hero-kitchen.jpg";

const categories = ["All", "Kitchen", "Bedroom", "Living Room", "Commercial"];

const projects = [
  {
    image: portfolioKitchen,
    title: "Contemporary Kitchen",
    category: "Kitchen",
    location: "Bangsar, KL",
    description: "Two-tone modern kitchen with waterfall island",
  },
  {
    image: portfolioWardrobe,
    title: "Scandinavian Wardrobe",
    category: "Bedroom",
    location: "Mont Kiara, KL",
    description: "Full-height wardrobe with integrated lighting",
  },
  {
    image: portfolioTvCabinet,
    title: "Floating TV Wall",
    category: "Living Room",
    location: "Damansara Heights",
    description: "Feature wall with concealed storage",
  },
  {
    image: heroKitchen,
    title: "Luxury Walnut Kitchen",
    category: "Kitchen",
    location: "Bukit Tunku, KL",
    description: "Premium walnut cabinets with marble counters",
  },
  {
    image: portfolioKitchen,
    title: "Minimalist White Kitchen",
    category: "Kitchen",
    location: "Petaling Jaya",
    description: "Clean white handleless cabinets",
  },
  {
    image: portfolioWardrobe,
    title: "Walk-in Closet",
    category: "Bedroom",
    location: "KLCC, KL",
    description: "Luxury walk-in with custom organizers",
  },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-gradient-cream">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              className="max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
                Our Portfolio
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
                Featured Projects
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Browse through our collection of completed projects and get inspired 
                for your own space transformation.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Portfolio Gallery */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-primary/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={`${project.title}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-accent/90 via-accent/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-accent-foreground">
                    <span className="inline-block px-3 py-1 bg-primary/80 text-primary-foreground text-xs font-medium rounded-full mb-3">
                      {project.category}
                    </span>
                    <h3 className="font-serif text-xl font-semibold mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-accent-foreground/70 mb-2">{project.location}</p>
                    <p className="text-sm text-accent-foreground/80">{project.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
