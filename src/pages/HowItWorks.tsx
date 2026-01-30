import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/home/CTASection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const faqs = [
  {
    question: "How long does a typical project take?",
    answer: "Most projects take 4-8 weeks from design approval to installation, depending on complexity and scope.",
  },
  {
    question: "Do you provide free quotes?",
    answer: "Yes! We offer complimentary on-site measurements and detailed quotations with no obligation.",
  },
  {
    question: "What warranty do you offer?",
    answer: "All our products come with a 5-year warranty covering manufacturing defects and hardware issues.",
  },
  {
    question: "Can I customize everything?",
    answer: "Absolutely! From materials and colors to sizes and hardware, every aspect is customizable to your needs.",
  },
];

const HowItWorks = () => {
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
                How It Works
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
                Your Journey to Beautiful Cabinets
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We've streamlined our process to make your experience seamless 
                from the first consultation to final installation.
              </p>
            </motion.div>
          </div>
        </section>

        <ProcessSection />

        {/* FAQ Section */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              className="text-center max-w-2xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.question}
                  className="bg-card p-6 rounded-xl shadow-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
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

export default HowItWorks;
