"use client";

import { motion } from "framer-motion";
import { CheckCircle, Clock, Shield, Gem } from "lucide-react";

const features = [
  {
    icon: CheckCircle,
    title: "100% Custom Made",
    description:
      "Every piece is designed and built to your exact measurements and style preferences. No mass production — only bespoke craftsmanship.",
  },
  {
    icon: Gem,
    title: "Premium Quality Materials",
    description:
      "We source only the finest hardwoods and materials to ensure your furniture stands the test of time with enduring beauty.",
  },
  {
    icon: Shield,
    title: "Expert Craftsmanship",
    description:
      "Our team of skilled artisans brings decades of woodworking experience, combining traditional techniques with modern design.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description:
      "We respect your timeline. Every project is planned meticulously to ensure delivery within the promised timeframe.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-[#1a1a1a] relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(200,149,108,0.4) 35px, rgba(200,149,108,0.4) 36px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C8956C] font-semibold tracking-wider uppercase text-sm">
            Why Dinu
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-white">
            Why Choose Us
          </h2>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg">
            We don&apos;t just build furniture — we create lasting impressions
            that elevate your everyday living.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#C8956C]/10 rounded-2xl mb-6 group-hover:bg-[#C8956C]/20 transition-colors">
                  <IconComponent className="text-[#C8956C]" size={30} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 bg-gradient-to-r from-[#C8956C] to-[#A87550] rounded-3xl p-10 sm:p-14 text-center"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Ready to Transform Your Space?
          </h3>
          <p className="text-white/95 mb-8 max-w-xl mx-auto">
            Get a free consultation and quote. Tell us your vision and
            we&apos;ll bring it to life.
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-[#8C5B38] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
          >
            Get Your Free Quote →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
