"use client";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";

const galleryImages = [
  { id: 1, src: "/images/restoran-rasmlari/Screenshot_2026-07-17_07-32-08 (Edited).png", category: "interior", label: "Restaurant Interior" },
  { id: 2, src: "/images/restoran-rasmlari/images (2).jpeg", category: "restaurant", label: "Restaurant Exterior" },
  { id: 3, src: "/images/restoran-rasmlari/download (1).jpeg", category: "restaurant", label: "Restaurant View" },
  { id: 4, src: "/images/restoran-rasmlari/images (1).jpeg", category: "interior", label: "Elegant Interior" },
  { id: 5, src: "/images/restoran-rasmlari/images.jpeg", category: "interior", label: "Traditional Atmosphere" },
  { id: 6, src: "/images/restoran-rasmlari/unnamed.jpg", category: "food", label: "Culinary Presentation" },
  { id: 7, src: "/images/menu/qoqoncha-palov.webp", category: "food", label: "Kokand Pilaf" },
  { id: 8, src: "/images/menu/somsa.webp", category: "food", label: "Traditional Somsa" },
  { id: 9, src: "/images/menu/qozon-kabob.webp", category: "food", label: "Qozon Kabob" },
  { id: 10, src: "/images/menu/meva-assortisi.webp", category: "food", label: "Fruit Assortment" },
  { id: 11, src: "/images/menu/choy.webp", category: "food", label: "Tea Selection" },
  { id: 12, src: "/images/menu/qoqon-patiri.webp", category: "food", label: "Kokand Bread" },
];

const categories = [
  { key: "all", label: "All" },
  { key: "restaurant", label: "Restaurant" },
  { key: "interior", label: "Interior" },
  { key: "vip", label: "VIP Hall" },
  { key: "food", label: "Food" },
  { key: "kitchen", label: "Kitchen" },
  { key: "events", label: "Events" },
  { key: "traditional", label: "Traditional Design" },
  { key: "night", label: "Night View" },
];

function ComingSoonPlaceholder({ category }: { category: string }) {
  return (
    <div className="flex items-center justify-center h-64 md:h-72 rounded-xl glass-gold border border-dashed border-[var(--gold-500)]/20">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full glass flex items-center justify-center">
          <svg className="w-8 h-8 text-[var(--gold-500)]/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </div>
        <p className="font-serif text-lg text-[var(--gold-500)]/60">Coming Soon</p>
        <p className="text-xs text-white/30 tracking-wider uppercase">{category}</p>
      </div>
    </div>
  );
}

function Lightbox({ image, onClose }: { image: typeof galleryImages[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-8 cursor-pointer"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-full rounded-2xl overflow-hidden glass-strong p-2">
          <div className="relative w-full aspect-[4/3] md:aspect-[16/10] rounded-xl overflow-hidden">
            <Image
              src={image.src}
              alt={image.label}
              fill
              className="object-contain"
              sizes="(max-width: 1200px) 100vw, 80vw"
              priority
            />
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass px-6 py-2 rounded-full">
            <span className="text-sm text-[var(--gold-400)] font-serif">{image.label}</span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 w-10 h-10 rounded-full glass-strong flex items-center justify-center text-white hover:text-[var(--gold-400)] transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </motion.div>
    </motion.div>
  );
}

export function GallerySection() {
  const t = useTranslations('Gallery');
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxImage, setLightboxImage] = useState<typeof galleryImages[0] | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const filteredImages = galleryImages.filter(img =>
    activeCategory === "all" ? true : img.category === activeCategory
  );

  const hasImages = filteredImages.length > 0;
  const emptyCategories = categories
    .filter(cat => cat.key !== "all")
    .filter(cat => !galleryImages.some(img => img.category === cat.key));

  return (
    <>
      <section ref={sectionRef} id="gallery" className="w-full py-24 md:py-32 bg-[var(--background)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.03)_0%,_transparent_70%)] pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          {/* Section Header */}
          <div className="flex flex-col items-center mb-12 md:mb-16">
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[var(--gold-500)]/60 mb-4">
              {t('badge')}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-center text-gradient-gold mb-4">
              {t('title')}
            </h2>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-500)] to-transparent opacity-60" />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 md:px-6 py-2.5 rounded-full text-[10px] md:text-xs tracking-[0.2em] uppercase transition-all duration-500 ${
                  activeCategory === cat.key
                    ? "bg-[var(--gold-500)] text-black font-semibold shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                    : "glass hover:bg-[var(--gold-500)]/10 text-white/70 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          {hasImages ? (
            <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6">
              <AnimatePresence mode="popLayout">
                {filteredImages.map((img, i) => (
                  <motion.div
                    key={img.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                    className={`break-inside-avoid rounded-xl overflow-hidden glass group cursor-pointer relative ${
                      i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"
                    }`}
                    onClick={() => setLightboxImage(img)}
                  >
                    <div className="absolute inset-0">
                      <Image
                        src={img.src}
                        alt={img.label}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-all duration-700 group-hover:scale-110"
                      />
                    </div>

                    {/* Glass overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                    {/* Content overlay */}
                    <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--gold-500)]">
                          {categories.find(c => c.key === img.category)?.label || img.category}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg text-white">{img.label}</h3>
                    </div>

                    {/* Zoom icon */}
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full glass-strong flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-lg mx-auto"
            >
              <ComingSoonPlaceholder 
                category={categories.find(c => c.key === activeCategory)?.label || activeCategory} 
              />
              {emptyCategories.length > 0 && (
                <div className="mt-8 text-center">
                  <p className="text-xs text-white/30 tracking-wider">
                    Images coming soon for: {emptyCategories.map(c => c.label).join(", ")}
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
