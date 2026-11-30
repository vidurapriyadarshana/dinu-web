"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { X, ArrowRight, ZoomIn, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface GalleryItem {
  src: string;
  title: string;
  category: string;
  description: string;
  materials: string;
}

const galleryItems: GalleryItem[] = [
  {
    src: "/images/gallery-1.jpg",
    title: "Modern Wardrobe",
    category: "Bedroom",
    description:
      "Floor-to-ceiling custom wardrobe featuring rich walnut-toned veneer doors, bronze-tinted full-length mirrors, and recessed warm LED strip lighting.",
    materials: "Walnut Veneer · Bronze Mirror · Soft-Close Hinges",
  },
  {
    src: "/images/gallery-2.jpg",
    title: "TV Entertainment Unit",
    category: "Living Room",
    description:
      "Floating natural oak media console paired with a backlit timber wall panel, matte-black display shelving, and concealed cable management.",
    materials: "Natural Oak · Matte Steel Accents · Warm Ambient LED",
  },
  {
    src: "/images/service-pantry.jpg",
    title: "Kitchen Pantry Cupboard",
    category: "Kitchen",
    description:
      "Two-tone tall pantry cabinetry combining glass-front illuminated display uppers, integrated appliance housing, and solid-wood lower storage.",
    materials: "Teak & Oak Finish · Brushed Brass Pulls · Glass Uppers",
  },
  {
    src: "/images/service-furniture.jpg",
    title: "Dining Table Set",
    category: "Dining",
    description:
      "Hand-finished solid walnut six-seater dining table with softly chamfered edges and ergonomically contoured upholstered dining chairs.",
    materials: "Solid Walnut · Natural Oil Finish · Textured Upholstery",
  },
  {
    src: "/images/service-decor.jpg",
    title: "Decorative Shelving",
    category: "Decor",
    description:
      "Live-edge solid wood floating wall shelves styled with hand-turned timber vessels, botanical relief wall carvings, and heirloom accents.",
    materials: "Solid Hardwood · Hand-Carved Relief · Satin Wax Coat",
  },
  {
    src: "/images/hero-bg.jpg",
    title: "Full Kitchen Makeover",
    category: "Kitchen",
    description:
      "Complete bespoke kitchen woodwork featuring floor-to-ceiling pantry storage, warm recessed task lighting, and custom dovetail drawer joinery.",
    materials: "Custom Walnut Cabinetry · Brass Hardware · Dovetail Drawers",
  },
];

const categories = ["All", "Kitchen", "Bedroom", "Living Room", "Dining", "Decor"];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipRestoreFocusRef = useRef(false);

  const filtered =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const isModalOpen = selectedItem !== null;

  const selectedIndex = selectedItem
    ? filtered.findIndex((item) => item.title === selectedItem.title)
    : -1;

  useEffect(() => {
    if (!isModalOpen) return;

    skipRestoreFocusRef.current = false;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (!skipRestoreFocusRef.current) {
        previousFocusRef.current?.focus({ preventScroll: true });
      }
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      } else if (e.key === "ArrowRight" && filtered.length > 1) {
        const currentIdx = filtered.findIndex(
          (item) => item.title === selectedItem.title
        );
        const nextIdx = (currentIdx + 1) % filtered.length;
        setSelectedItem(filtered[nextIdx]);
      } else if (e.key === "ArrowLeft" && filtered.length > 1) {
        const currentIdx = filtered.findIndex(
          (item) => item.title === selectedItem.title
        );
        const prevIdx = (currentIdx - 1 + filtered.length) % filtered.length;
        setSelectedItem(filtered[prevIdx]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem, filtered]);

  const handleCycle = (direction: 1 | -1) => {
    if (!selectedItem || filtered.length <= 1) return;
    const currentIdx = filtered.findIndex(
      (item) => item.title === selectedItem.title
    );
    const nextIdx = (currentIdx + direction + filtered.length) % filtered.length;
    setSelectedItem(filtered[nextIdx]);
  };

  return (
    <section id="gallery" className="py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#A87550] font-semibold tracking-wider uppercase text-sm">
            Our Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-[#1a1a1a]">
            Featured Projects
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Take a look at some of our finest work — click any project to
            explore materials, craftsmanship details, and request a similar design.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div
          className="flex flex-wrap justify-center gap-3 mb-12"
          role="group"
          aria-label="Filter projects by room category"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={activeFilter === cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8956C] ${
                activeFilter === cat
                  ? "bg-[#C8956C] text-white shadow-lg shadow-[#C8956C]/30"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.button
                key={item.title}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.05, 0.2),
                }}
                onClick={() => setSelectedItem(item)}
                aria-label={`Preview ${item.title} (${item.category})`}
                className="group relative aspect-[4/3] w-full rounded-2xl overflow-hidden cursor-pointer text-left shadow-md hover:shadow-xl transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8956C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white p-2 rounded-full opacity-80 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300">
                  <ZoomIn size={18} aria-hidden="true" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:translate-y-4 sm:group-hover:translate-y-0 sm:group-focus-visible:translate-y-0 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-all duration-300">
                  <span className="inline-block text-[#E5B68F] text-xs font-semibold uppercase tracking-wider mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-white text-xl font-bold">{item.title}</h3>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="gallery-lightbox-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-5 max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8956C]"
              >
                <X size={20} aria-hidden="true" />
              </button>

              {/* Modal Image */}
              <div className="relative lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:min-h-[440px] bg-[#1a1a1a]">
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  fill
                  sizes="(max-width: 1024px) 95vw, 560px"
                  className="object-cover"
                />

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleCycle(-1)}
                      aria-label="Previous project"
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/55 hover:bg-black/80 text-white p-2.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronLeft size={20} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCycle(1)}
                      aria-label="Next project"
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/55 hover:bg-black/80 text-white p-2.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronRight size={20} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Modal Details */}
              <div className="lg:col-span-2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-white">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 pr-10">
                    <span className="inline-flex items-center gap-1.5 bg-[#FAF7F2] text-[#A87550] text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                      <Sparkles size={12} aria-hidden="true" />
                      {selectedItem.category}
                    </span>
                    {selectedIndex >= 0 && (
                      <span className="text-xs text-gray-400 font-medium">
                        {selectedIndex + 1} / {filtered.length}
                      </span>
                    )}
                  </div>

                  <h3
                    id="gallery-lightbox-title"
                    className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4"
                  >
                    {selectedItem.title}
                  </h3>

                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                    {selectedItem.description}
                  </p>

                  <div className="bg-[#FAF7F2] rounded-2xl p-4 mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A87550] mb-1">
                      Materials &amp; Craft
                    </p>
                    <p className="text-sm font-medium text-[#1a1a1a]">
                      {selectedItem.materials}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href="#contact"
                    onClick={() => {
                      skipRestoreFocusRef.current = true;
                      setSelectedItem(null);
                    }}
                    className="w-full bg-[#C8956C] hover:bg-[#A87550] text-white px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg shadow-[#C8956C]/25"
                  >
                    Request Similar Design
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="w-full text-gray-500 hover:text-[#1a1a1a] text-sm font-medium py-2 transition-colors"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
