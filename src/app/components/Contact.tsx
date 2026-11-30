"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";

const projectCategories = [
  "Custom Furniture",
  "Pantry Cupboards",
  "Home Decorations",
  "Crafts & Woodwork",
  "Full Room Makeover",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    category: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => {
      setSubmitted(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, [submitted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const categoryText = formData.category
      ? ` Project category: ${formData.category}.`
      : "";
    const whatsappMessage = `Hello Dinu Pantry & Furniture! My name is ${formData.name.trim()}.${categoryText} ${formData.message.trim()} Contact me at ${formData.phone.trim()}.`;
    const whatsappUrl = `https://wa.me/94701185989?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    setLastWhatsappUrl(whatsappUrl);
    setSubmitted(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-24 bg-[#FAF7F2] overflow-hidden">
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
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-[#1a1a1a]">
            Contact Us
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Ready to start your project? Reach out to us and let&apos;s discuss
            your vision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-5">
              <div className="bg-[#C8956C] p-4 rounded-2xl shadow-lg shadow-[#C8956C]/20 shrink-0">
                <Phone className="text-white" size={24} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#1a1a1a]">Call Us</h3>
                <p className="text-gray-600 mt-1">
                  <a
                    href="tel:+94701185989"
                    className="hover:text-[#A87550] transition-colors"
                  >
                    070 118 5989
                  </a>
                </p>
                <p className="text-gray-600">
                  <a
                    href="tel:+94777043176"
                    className="hover:text-[#A87550] transition-colors"
                  >
                    0777 043 176
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="bg-[#4A7C59] p-4 rounded-2xl shadow-lg shadow-[#4A7C59]/20 shrink-0">
                <MessageCircle className="text-white" size={24} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#1a1a1a]">WhatsApp</h3>
                <p className="text-gray-600 mt-1">
                  <a
                    href="https://wa.me/94701185989"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#4A7C59] transition-colors font-medium"
                  >
                    Chat with us on WhatsApp →
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="bg-[#1a1a1a] p-4 rounded-2xl shrink-0">
                <MapPin className="text-white" size={24} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#1a1a1a]">Visit Us</h3>
                <p className="text-gray-600 mt-1">
                  Dinu Pantry &amp; Furniture
                  <br />
                  Sri Lanka
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="bg-[#C8956C]/20 p-4 rounded-2xl shrink-0">
                <Clock className="text-[#A87550]" size={24} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#1a1a1a]">
                  Business Hours
                </h3>
                <p className="text-gray-600 mt-1">
                  Monday – Saturday: 8:00 AM – 6:00 PM
                  <br />
                  Sunday: By Appointment
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl shadow-xl p-8 sm:p-10 space-y-6"
            >
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-start justify-between gap-3 bg-[#4A7C59]/10 border border-[#4A7C59]/30 text-[#2E5339] rounded-2xl p-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        size={20}
                        aria-hidden="true"
                        className="text-[#4A7C59] shrink-0 mt-0.5"
                      />
                      <div className="text-sm">
                        <p className="font-semibold">
                          Your quote inquiry is ready in WhatsApp!
                        </p>
                        <p className="text-[#3A6247] mt-0.5">
                          We&apos;ve opened a WhatsApp chat with your project details.
                          {lastWhatsappUrl && (
                            <>
                              {" "}
                              <a
                                href={lastWhatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline font-semibold hover:text-[#1a1a1a]"
                              >
                                Click here if it didn&apos;t open
                              </a>
                              .
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      aria-label="Dismiss confirmation message"
                      className="text-[#3A6247] hover:text-[#1a1a1a] p-1 rounded-lg transition-colors shrink-0"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-semibold text-[#1a1a1a] mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-[#C8956C] focus:ring-2 focus:ring-[#C8956C]/20 outline-none transition-all text-[#1a1a1a]"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-semibold text-[#1a1a1a] mb-2"
                >
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="Enter your phone number"
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-[#C8956C] focus:ring-2 focus:ring-[#C8956C]/20 outline-none transition-all text-[#1a1a1a]"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-category"
                  className="block text-sm font-semibold text-[#1a1a1a] mb-2"
                >
                  Project Category{" "}
                  <span className="text-gray-400 font-normal">(Optional)</span>
                </label>
                <select
                  id="contact-category"
                  name="category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#C8956C] focus:ring-2 focus:ring-[#C8956C]/20 outline-none transition-all text-[#1a1a1a]"
                >
                  <option value="">Select a category (optional)</option>
                  {projectCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#1a1a1a] mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us about your project..."
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-[#C8956C] focus:ring-2 focus:ring-[#C8956C]/20 outline-none transition-all resize-none text-[#1a1a1a]"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#C8956C] hover:bg-[#A87550] text-white py-4 rounded-xl font-bold text-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg shadow-[#C8956C]/30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8956C] focus-visible:ring-offset-2"
              >
                <Send size={20} aria-hidden="true" />
                Send via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
