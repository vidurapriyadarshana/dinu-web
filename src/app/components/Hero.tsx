"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Decorative Background Image with Contrast Scrims */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/75" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 sm:py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex flex-wrap items-center gap-2 bg-black/40 backdrop-blur-md border border-[#C8956C]/45 rounded-2xl sm:rounded-full px-4 py-2 sm:py-1.5 mb-5">
              <Sparkles className="text-[#E5B68F] shrink-0" size={16} aria-hidden="true" />
              <span className="text-[#E5B68F] font-semibold tracking-wider uppercase text-xs">
                Handcrafted with Passion
              </span>
              <span className="hidden sm:inline text-white/35" aria-hidden="true">
                •
              </span>
              <span className="text-xs sm:text-sm text-gray-100 font-medium">
                Custom Furniture · Pantry Cupboards · Crafts &amp; Home Decorations
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6 drop-shadow-sm">
              Crafting Your{" "}
              <span className="text-[#E2B088]">Dream Spaces</span> with Premium
              Custom Furniture
            </h1>

            <p className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
              From elegant pantry cupboards and bespoke wooden furniture to
              artisan crafts &amp; home decorations — every piece handcrafted to
              perfection with enduring materials.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#gallery"
              className="bg-[#C8956C] hover:bg-[#A87550] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-[#C8956C]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/50"
            >
              Explore Our Work
              <ArrowRight size={20} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="bg-white/10 hover:bg-white/20 border-2 border-white/50 hover:border-white text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 flex items-center justify-center gap-2 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/50"
            >
              Request a Quote
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-14 pt-8 border-t border-white/15 grid grid-cols-3 gap-6 sm:gap-8 max-w-lg"
          >
            {[
              { number: "500+", label: "Projects Done" },
              { number: "10+", label: "Years Experience" },
              { number: "100%", label: "Custom Made" },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-[#E2B088]">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-gray-200 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#services"
        aria-label="Scroll to services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
        </motion.div>
      </motion.a>
    </section>
  );
}
