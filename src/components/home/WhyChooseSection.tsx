import { motion } from "framer-motion";
import { Award, Clock, Wrench, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import craftsmanshipImage from "@/assets/craftsmanship.jpg";

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Only the finest materials and hardware for lasting durability.",
  },
  {
    icon: Wrench,
    title: "Expert Craftsmanship",
    description: "Skilled artisans with decades of woodworking experience.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We respect your timeline and deliver as promised.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Service",
    description: "Dedicated project manager for seamless communication.",
  },
  {
    icon: ShieldCheck,
    title: "5-Year Warranty",
    description: "Comprehensive warranty coverage for peace of mind.",
  },
  {
    icon: Sparkles,
    title: "Custom Design",
    description: "Tailored solutions that match your unique style.",
  },
];

export const WhyChooseSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src={craftsmanshipImage}
                alt="Woodz Art craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 md:right-8 bg-card p-6 rounded-xl shadow-elevated max-w-[220px]">
              <p className="font-serif text-4xl text-primary font-bold mb-1">15+</p>
              <p className="text-sm text-muted-foreground">Years of Excellence in Custom Cabinetry</p>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
              Where Quality Meets Craftsmanship
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              At Woodz Art Cabinet, we believe every home deserves furniture that's 
              built to last. Our commitment to quality materials, skilled craftsmanship, 
              and customer satisfaction sets us apart.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
