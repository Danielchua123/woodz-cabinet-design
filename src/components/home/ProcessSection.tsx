import { motion } from "framer-motion";
import { MessageSquare, PenTool, Calculator, Factory, Home } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Consultation",
    description: "Share your vision with us. We'll discuss your needs, preferences, and budget.",
  },
  {
    icon: PenTool,
    number: "02",
    title: "Design",
    description: "Our designers create detailed 3D renderings for your approval.",
  },
  {
    icon: Calculator,
    number: "03",
    title: "Quotation",
    description: "Receive a transparent, itemized quote with no hidden costs.",
  },
  {
    icon: Factory,
    number: "04",
    title: "Production",
    description: "Skilled craftsmen bring your design to life in our workshop.",
  },
  {
    icon: Home,
    number: "05",
    title: "Installation",
    description: "Professional installation team ensures a perfect fit every time.",
  },
];

export const ProcessSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-background">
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
            Our Process
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            A simple, transparent process from concept to completion.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-0.5 bg-border" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center relative"
              >
                {/* Icon Circle */}
                <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary text-primary-foreground mb-6 z-10">
                  <step.icon className="h-8 w-8" />
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gold text-accent text-sm font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
