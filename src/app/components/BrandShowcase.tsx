"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Ruler, Layers, Hammer, Home, Phone } from "lucide-react";

const craftSteps = [
  {
    step: "01",
    title: "Consultation & Site Measure",
    description:
      "We visit your home or workspace to take precise architectural measurements, discuss storage goals, and align with your interior aesthetic.",
    icon: Ruler,
  },
  {
    step: "02",
    title: "Custom Design & Timber Selection",
    description:
      "Choose from seasoned Sri Lankan hardwoods, marine-grade pantry boards, and bespoke hardware tailored to your daily lifestyle and budget.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Artisan Workshop Crafting",
    description:
      "Every joint, moulding, and surface finish is handcrafted in our workshop with traditional joinery and durable modern protective coatings.",
    icon: Hammer,
  },
  {
    step: "04",
    title: "Precision Installation",
    description:
      "Our craftsmen deliver and fit your furniture or pantry cupboards cleanly on-site, ensuring seamless alignment and lasting performance.",
    icon: Home,
  },
];

const coreOfferings = [
  "Custom Furniture",
  "Pantry Cupboards",
  "Home Decorations",
  "Crafts & Woodwork",
];

export default function BrandShowcase() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-[#FAF7F2] via-[#F5EDE2] to-[#FAF7F2] relative overflow-hidden"
    >
      {/* Subtle ambient warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full bg-[#C8956C]/10 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#C8956C] font-semibold tracking-wider uppercase text-sm">
            Our Craft &amp; Identity
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-[#1a1a1a]">
            Built Around Your Space
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            From initial measurement to final installation, Dinu Pantry &amp;
            Furniture unites honest timber craftsmanship with refined, everyday
            functionality.
          </p>
        </motion.div>

        {/* Official Brand Banner Gallery Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto mb-20"
        >
          <div className="bg-white rounded-3xl p-4 sm:p-7 md:p-9 border border-[#C8956C]/30 shadow-[0_24px_60px_-15px_rgba(200,149,108,0.22)]">
            <div className="rounded-2xl bg-white p-2 sm:p-4 border border-[#C8956C]/15">
              <Image
                src="/images/banner.jpeg"
                alt="Dinu Pantry & Furniture official brand banner — 070 118 5989 / 0777 043 176"
                width={1447}
                height={363}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Core Offerings & Direct Contact Strip */}
            <div className="mt-6 pt-6 border-t border-[#C8956C]/20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                {coreOfferings.map((offering) => (
                  <span
                    key={offering}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#C8956C]/25 text-xs sm:text-sm font-medium text-[#1a1a1a]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8956C]" />
                    {offering}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-4 text-sm font-semibold text-[#1a1a1a]">
                <span className="text-gray-500 font-medium hidden sm:inline">
                  Direct Line:
                </span>
                <a
                  href="tel:+94701185989"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C8956C]/10 text-[#A87550] hover:bg-[#C8956C] hover:text-white transition-colors"
                >
                  <Phone size={14} />
                  070 118 5989
                </a>
                <a
                  href="tel:+94777043176"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C8956C]/10 text-[#A87550] hover:bg-[#C8956C] hover:text-white transition-colors"
                >
                  <Phone size={14} />
                  0777 043 176
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 4-Step Bespoke Craft Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#C8956C] font-semibold tracking-wider uppercase text-sm">
            How We Work
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold mt-2 text-[#1a1a1a]">
            Our 4-Step Bespoke Craft Process
          </h3>
        </motion.div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Subtle connecting guide line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-[#C8956C]/35 to-transparent"
          />

          {craftSteps.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="group relative bg-white rounded-2xl p-7 border border-[#C8956C]/20 shadow-sm hover:shadow-xl hover:border-[#C8956C]/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#FAF7F2] border border-[#C8956C]/30 flex items-center justify-center text-[#C8956C] group-hover:bg-[#C8956C] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <IconComponent size={26} />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-[#C8956C]/80 uppercase bg-[#FAF7F2] px-3 py-1 rounded-full border border-[#C8956C]/20">
                    Step {item.step}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2.5">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
