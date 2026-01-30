import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/home/CTASection";
import { motion } from "framer-motion";
import { ChefHat, Shirt, Tv, Bath, Briefcase, PenTool, Wrench, Ruler } from "lucide-react";

const services = [
  {
    icon: ChefHat,
    title: "Custom Kitchen Cabinets",
    description: "From modern minimalist to classic traditional, we design and build kitchen cabinets tailored to your cooking style and storage needs. Our kitchens feature soft-close hinges, quality wood, and flawless finishes.",
    features: ["3D Design Visualization", "Soft-Close Hardware", "Custom Countertop Integration", "Island & Pantry Solutions"],
  },
  {
    icon: Shirt,
    title: "Wardrobes & Closets",
    description: "Maximize your bedroom storage with custom-built wardrobes. Whether you need a walk-in closet or sliding door wardrobe, we create solutions that fit your space perfectly.",
    features: ["Walk-in Closets", "Sliding Door Systems", "Built-in Accessories", "Lighting Integration"],
  },
  {
    icon: Tv,
    title: "TV Cabinets & Entertainment Units",
    description: "Showcase your entertainment system with elegant TV cabinets that blend seamlessly with your living room design while providing practical storage.",
    features: ["Cable Management", "Floating Designs", "Media Storage", "Ambient Lighting"],
  },
  {
    icon: Bath,
    title: "Bathroom Vanities",
    description: "Water-resistant vanity cabinets that combine style with functionality. Our bathroom solutions are built to withstand humidity while looking stunning.",
    features: ["Moisture-Resistant Materials", "Under-Counter Storage", "Mirror Cabinets", "Custom Countertops"],
  },
  {
    icon: Briefcase,
    title: "Office & Commercial Furniture",
    description: "Create productive work environments with custom office furniture. From home offices to commercial spaces, we deliver professional solutions.",
    features: ["Built-in Desks", "Filing Systems", "Reception Counters", "Meeting Room Furniture"],
  },
  {
    icon: Wrench,
    title: "Renovation & Carpentry Works",
    description: "Complete renovation services including flooring, wall paneling, and general carpentry works to transform your entire space.",
    features: ["Wood Flooring", "Wall Paneling", "Door Installation", "Custom Woodwork"],
  },
  {
    icon: PenTool,
    title: "3D Design & Visualization",
    description: "See your dream space before we build it. Our design team creates detailed 3D renderings to help you visualize the final result.",
    features: ["Photorealistic Renders", "Multiple Design Options", "Material Selection", "Space Planning"],
  },
  {
    icon: Ruler,
    title: "Free Measurement & Consultation",
    description: "We offer complimentary on-site measurements and consultations. Our team will assess your space and discuss your requirements.",
    features: ["On-Site Visit", "Space Assessment", "Design Discussion", "No Obligation Quote"],
  },
];

const Services = () => {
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
                Our Services
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
                Complete Cabinet Solutions
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From design to installation, we offer comprehensive cabinetry services 
                to transform every corner of your home and office.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  className="bg-card rounded-2xl p-8 shadow-card hover:shadow-elevated transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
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

export default Services;
