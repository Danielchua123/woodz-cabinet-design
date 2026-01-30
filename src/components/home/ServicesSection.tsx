import { motion } from "framer-motion";
import { ChefHat, Shirt, Tv, Bath, Briefcase, PenTool } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: ChefHat,
    title: "Kitchen Cabinets",
    description: "Custom designed kitchen cabinets that maximize storage and elevate your culinary space.",
  },
  {
    icon: Shirt,
    title: "Wardrobes & Closets",
    description: "Walk-in closets and built-in wardrobes tailored to your storage needs and style.",
  },
  {
    icon: Tv,
    title: "TV Cabinets",
    description: "Elegant entertainment units that seamlessly integrate with your living room design.",
  },
  {
    icon: Bath,
    title: "Bathroom Vanities",
    description: "Moisture-resistant vanity cabinets that combine beauty with functionality.",
  },
  {
    icon: Briefcase,
    title: "Office Furniture",
    description: "Professional built-in office solutions for productive work environments.",
  },
  {
    icon: PenTool,
    title: "3D Design Service",
    description: "Visualize your dream space with our professional 3D design and planning.",
  },
];

export const ServicesSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-gradient-cream">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
            Our Services
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Complete Cabinet Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            From design to installation, we provide comprehensive cabinetry services 
            to transform every corner of your home.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                to="/services"
                className="group block bg-card p-8 rounded-2xl shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
