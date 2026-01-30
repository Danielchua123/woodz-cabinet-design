import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Award, Users, Target, Heart } from "lucide-react";
import craftsmanshipImage from "@/assets/craftsmanship.jpg";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for perfection in every project, big or small.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with clients to bring their vision to life.",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Meticulous attention to detail in every cut and finish.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Genuine love for woodworking drives everything we do.",
  },
];

const About = () => {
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
                About Us
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
                Crafting Dreams Into Reality Since 2009
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Woodz Art Cabinet SDN BHD is a leading custom cabinetry manufacturer 
                in Malaysia, dedicated to transforming living spaces with premium 
                woodwork solutions.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <img
                  src={craftsmanshipImage}
                  alt="Our craftsmanship"
                  className="rounded-2xl shadow-elevated"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Founded in 2009, Woodz Art Cabinet began as a small family workshop 
                    with a passion for traditional woodworking. Over the years, we've 
                    grown into a full-service cabinetry company, combining time-honored 
                    craftsmanship with modern technology.
                  </p>
                  <p>
                    Today, our team of skilled artisans and designers work together to 
                    create custom cabinets that are not just functional, but works of art 
                    that enhance your living spaces.
                  </p>
                  <p>
                    We take pride in using only premium materials and hardware, ensuring 
                    that every piece we create stands the test of time.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              className="text-center max-w-2xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                Our Values
              </h2>
              <p className="text-muted-foreground">
                The principles that guide our work and relationships.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  className="text-center p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
