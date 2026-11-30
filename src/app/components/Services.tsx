"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { Armchair, ChefHat, Paintbrush, Hammer } from "lucide-react";

const services = [
  {
    title: "Custom Furniture",
    badge: "Tailored Pieces",
    description:
      "Tailored furniture built to your exact specifications. From dining sets to bedroom suites — designed and crafted just for you.",
    image: "/images/service-furniture.jpg",
    imageClassName: "object-center",
    icon: Armchair,
  },
  {
    title: "Pantry Cupboards",
    badge: "Smart Storage",
    description:
      "Maximize your kitchen space with elegant pantry solutions. Modern designs with smart storage that transforms your cooking experience.",
    image: "/images/service-pantry.jpg",
    imageClassName: "object-center",
    icon: ChefHat,
  },
  {
    title: "Home Decorations",
    badge: "Curated Accents",
    description:
      "Unique decorative pieces that add warmth and character to any room. Handcrafted wooden accents for a touch of natural beauty.",
    image: "/images/service-decor.jpg",
    imageClassName: "object-[center_20%]",
    icon: Paintbrush,
  },
  {
    title: "Crafts & Woodwork",
    badge: "Bespoke Joinery",
    description:
      "Artisan-quality craftsmanship for every project. From custom shelving and architectural millwork to intricate woodwork — we bring your vision to life.",
    image: "/images/hero-bg.jpg",
    imageClassName: "object-[12%_center]",
    icon: Hammer,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#A87550] font-semibold tracking-wider uppercase text-sm">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-[#1a1a1a]">
            Our Services
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            We specialize in creating beautiful, functional pieces that
            transform your living spaces into something extraordinary.
          </p>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group relative bg-[#FAF7F2] rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className={`object-cover ${service.imageClassName} group-hover:scale-110 transition-transform duration-700`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <span className="absolute top-3 right-3 bg-black/55 backdrop-blur-sm text-white text-[11px] font-medium tracking-wide uppercase px-3 py-1 rounded-full">
                    {service.badge}
                  </span>
                  <div className="absolute bottom-4 left-4 bg-[#C8956C] p-3 rounded-xl shadow-lg">
                    <IconComponent className="text-white" size={24} aria-hidden="true" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-[#A87550] hover:text-[#8C5B38] font-semibold text-sm mt-4 hover:gap-2 transition-all"
                  >
                    Learn More →
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
