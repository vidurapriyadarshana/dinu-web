"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Phone, MessageCircle, Clock } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Our Craft", href: "#about" },
  { name: "Gallery", href: "#gallery" },
  { name: "Why Us", href: "#why-us" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

const serviceItems = [
  "Custom Furniture",
  "Pantry Cupboards",
  "Home Decorations",
  "Crafts & Woodwork",
  "Bespoke Office & Bedroom Sets",
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white border-t border-[#C8956C]/20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-5">
            <a href="#home" className="inline-flex items-center gap-3.5 group">
              <div className="bg-white p-1.5 rounded-xl shadow-md shrink-0">
                <Image
                  src="/images/logo-enhanced.png"
                  alt="Dinu Pantry & Furniture"
                  width={48}
                  height={48}
                  className="rounded-lg object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-tight text-white group-hover:text-[#C8956C] transition-colors">
                  Dinu Pantry &amp; Furniture
                </h3>
                <p className="text-xs font-medium tracking-widest uppercase text-[#C8956C]">
                  Handcrafted Quality
                </p>
              </div>
            </a>

            <p className="text-sm text-gray-400 leading-relaxed">
              Crafting custom pantry cupboards, bespoke wooden furniture, and
              timeless home accents tailored to elevate your living spaces.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C8956C]" />
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#C8956C] transition-colors inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C8956C]" />
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceItems.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-gray-400 hover:text-[#C8956C] transition-colors inline-block"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C8956C]" />
              Contact
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a
                  href="tel:+94701185989"
                  className="flex items-center gap-3 hover:text-[#C8956C] transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#C8956C]/15 text-[#C8956C] flex items-center justify-center shrink-0">
                    <Phone size={15} />
                  </span>
                  <span>070 118 5989</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+94777043176"
                  className="flex items-center gap-3 hover:text-[#C8956C] transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#C8956C]/15 text-[#C8956C] flex items-center justify-center shrink-0">
                    <Phone size={15} />
                  </span>
                  <span>0777 043 176</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/94701185989"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#C8956C] transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#4A7C59]/25 text-[#68a379] flex items-center justify-center shrink-0">
                    <MessageCircle size={15} />
                  </span>
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li className="flex items-start gap-3 pt-1">
                <span className="w-8 h-8 rounded-lg bg-white/5 text-[#C8956C] flex items-center justify-center shrink-0">
                  <Clock size={15} />
                </span>
                <div>
                  <span className="block text-white font-medium">
                    Business Hours
                  </span>
                  <span>Mon–Sat 8:00 AM – 6:00 PM</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-gray-400">
          <p>&copy; 2026 Dinu Pantry &amp; Furniture. All rights reserved.</p>
          <p className="flex items-center gap-2 text-gray-400">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8956C]" />
            Handcrafted Custom Woodwork
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
