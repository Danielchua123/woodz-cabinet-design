import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Lim",
    role: "Homeowner, Bangsar",
    content: "Woodz Art transformed our kitchen beyond expectations. The attention to detail and quality of workmanship is exceptional. Highly recommended!",
    rating: 5,
  },
  {
    name: "Ahmad Razak",
    role: "Homeowner, Damansara",
    content: "Professional team from start to finish. They helped us design the perfect wardrobe system for our bedroom. Great value for money.",
    rating: 5,
  },
  {
    name: "Michelle Tan",
    role: "Interior Designer",
    content: "I've worked with Woodz Art on multiple projects. Their consistency in quality and reliability makes them my go-to cabinet maker.",
    rating: 5,
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-gold text-sm font-semibold tracking-wider uppercase mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
            What Our Clients Say
          </h2>
          <p className="text-accent-foreground/70 text-lg">
            Don't just take our word for it. Hear from homeowners who 
            trusted us with their cabinet projects.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-accent-foreground/5 backdrop-blur-sm p-8 rounded-2xl border border-accent-foreground/10"
            >
              <Quote className="h-10 w-10 text-primary mb-6" />
              <p className="text-accent-foreground/90 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-gold fill-gold" />
                ))}
              </div>
              <div>
                <p className="font-semibold text-accent-foreground">{testimonial.name}</p>
                <p className="text-sm text-accent-foreground/60">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
