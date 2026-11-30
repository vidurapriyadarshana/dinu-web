"use client";

import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "Kasun Perera",
    role: "Homeowner, Colombo",
    text: "Dinu transformed our kitchen with a stunning pantry cupboard that fits perfectly. The quality of wood and finishing is outstanding. Highly recommended!",
    rating: 5,
  },
  {
    name: "Nadeeka Silva",
    role: "Interior Designer",
    text: "I've collaborated with Dinu on multiple projects. Their attention to detail and ability to bring custom designs to life is unmatched. My clients love the results every time.",
    rating: 5,
  },
  {
    name: "Ruwan Fernando",
    role: "Business Owner, Kandy",
    text: "Got my entire office furnished by Dinu — desks, cabinets, and shelving. Everything was delivered on time and the craftsmanship is superb. Great value for money!",
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-white">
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
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-[#1a1a1a]">
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => {
            const isActive = activeIndex === index;
            return (
              <motion.div
                key={testimonial.name}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                className={`relative p-8 rounded-2xl transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8956C] ${
                  isActive
                    ? "bg-[#1a1a1a] text-white shadow-2xl md:scale-[1.03]"
                    : "bg-[#FAF7F2] text-[#1a1a1a] hover:bg-[#F3EDE3]"
                }`}
              >
                <Quote
                  aria-hidden="true"
                  className={`mb-4 transition-colors ${
                    isActive ? "text-[#C8956C]" : "text-[#C8956C]/40"
                  }`}
                  size={32}
                />

                <p
                  className={`text-sm leading-relaxed mb-6 ${
                    isActive ? "text-gray-200" : "text-gray-600"
                  }`}
                >
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                {/* Stars */}
                <div
                  className="flex gap-1 mb-4"
                  role="img"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      aria-hidden="true"
                      className="text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="w-12 h-12 rounded-full bg-[#C8956C] flex items-center justify-center text-white font-bold text-lg shrink-0"
                  >
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">{testimonial.name}</h3>
                    <p
                      className={`text-xs ${
                        isActive ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quote Controls */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous client testimonial"
            className="p-2.5 rounded-full border border-gray-200 text-[#1a1a1a] hover:border-[#C8956C] hover:text-[#A87550] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8956C]"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="group" aria-label="Select testimonial">
            {testimonials.map((t, index) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show testimonial from ${t.name}`}
                aria-pressed={activeIndex === index}
                className={`h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8956C] ${
                  activeIndex === index
                    ? "w-8 bg-[#C8956C]"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next client testimonial"
            className="p-2.5 rounded-full border border-gray-200 text-[#1a1a1a] hover:border-[#C8956C] hover:text-[#A87550] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8956C]"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
