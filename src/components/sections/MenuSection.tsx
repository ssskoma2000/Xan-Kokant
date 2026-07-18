"use client";
import { useState, useRef, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";

const MENU_ITEMS = [
  { id: 1, category: "qoqon", name: "Sho'rva", price: "47 200 so'm", image: "/images/menu/shorva.webp", sticker: "🇺🇿 Authentic Uzbek Cuisine" },
  { id: 2, category: "qoqon", name: "Somsa", price: "22 200 so'm", image: "/images/menu/somsa.webp", sticker: "🥇 Chef Recommendation" },
  { id: 3, category: "qoqon", name: "Manti", price: "53 200 so'm", image: "/images/menu/manti.webp", sticker: "" },
  { id: 4, category: "qoqon", name: "Qozon kabob", price: "132 200 so'm", image: "/images/menu/qozon-kabob.webp", sticker: "🔥 Best Seller" },
  { id: 5, category: "qoqon", name: "Qo'qoncha palov", price: "55 200 so'm", image: "/images/menu/qoqoncha-palov.webp", sticker: "⭐ Since 2010" },
  { id: 6, category: "shashlik", name: "Barra go'shti shashlik", price: "33 200 so'm", image: "/images/menu/barra-shashlik.webp", sticker: "🔥 Best Seller" },
  { id: 7, category: "shashlik", name: "Mol go'shti shashlik", price: "34 200 so'm", image: "/images/menu/mol-shashlik.webp", sticker: "" },
  { id: 8, category: "shashlik", name: "Qiymali shashlik", price: "34 500 so'm", image: "/images/menu/qiyma-shashlik.webp", sticker: "🥇 Chef Recommendation" },
  { id: 9, category: "shashlik", name: "Tovuq shashlik", price: "25 200 so'm", image: "/images/menu/tovuq-shashlik.webp", sticker: "" },
  { id: 10, category: "salatlar", name: "Yevropacha salat", price: "47 200 so'm", image: "/images/menu/yevropacha-salat.webp", sticker: "🌿 Fresh Ingredients" },
  { id: 11, category: "salatlar", name: "Bahor salati", price: "33 200 so'm", image: "/images/menu/bahor-salati.webp", sticker: "" },
  { id: 12, category: "salatlar", name: "Issiq gazaklar", price: "33 200 so'm dan", image: "/images/menu/issiq-gazaklar.webp", sticker: "" },
  { id: 13, category: "shorvalar", name: "Chuchvara", price: "42 200 so'm", image: "/images/menu/chuchvara.webp", sticker: "🍽 Signature Dish" },
  { id: 14, category: "shorvalar", name: "Fransuzcha kartoshka", price: "25 000 so'm", image: "/images/menu/fransuzcha-kartoshka.webp", sticker: "" },
  { id: 15, category: "shorvalar", name: "Qaynatilgan guruch", price: "15 000 so'm", image: "/images/menu/qaynatilgan-guruch.webp", sticker: "" },
  { id: 16, category: "desertlar", name: "Meva assortisi", price: "132 200 so'm", image: "/images/menu/meva-assortisi.webp", sticker: "👑 Luxury Dining" },
  { id: 17, category: "desertlar", name: "Qo'qon patiri", price: "18 000 so'm", image: "/images/menu/qoqon-patiri.webp", sticker: "🏛 Kokand Heritage" },
  { id: 18, category: "desertlar", name: "Choy", price: "17 500 so'm dan", image: "/images/menu/choy.webp", sticker: "" },
];

const CATEGORIES = ["all", "qoqon", "shashlik", "salatlar", "shorvalar", "desertlar"];

function PremiumCard({ item }: { item: typeof MENU_ITEMS[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xPct = x / rect.width - 0.5;
    const yPct = y / rect.height - 0.5;
    setRotateX(yPct * -10);
    setRotateY(xPct * 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="golden-border rounded-2xl overflow-hidden cursor-pointer group relative"
      style={{ perspective: 1000 }}
    >
      <div className="relative w-full h-72 md:h-80 overflow-hidden bg-black/30 rounded-2xl">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-all duration-700 ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        
        {/* Golden overlay on hover */}
        <div className={`absolute inset-0 bg-[var(--gold-500)]/5 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />

        {/* Sticker Badge */}
        {item.sticker && (
          <div className="absolute top-4 left-4">
            <div className="glass-strong rounded-full px-3 py-1.5">
              <span className="text-[8px] md:text-[10px] whitespace-nowrap tracking-wider text-[var(--gold-400)]">
                {item.sticker}
              </span>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); setIsFavorited(!isFavorited); }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
              isFavorited 
                ? 'bg-[var(--gold-500)] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                : 'glass-strong text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <svg className="w-4 h-4" fill={isFavorited ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); /* Share functionality */ }}
            className="w-9 h-9 rounded-full glass-strong flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
          <div className="flex flex-col md:flex-row md:justify-between items-start md:items-end gap-2">
            <div>
              <h3 className="font-serif text-xl md:text-2xl lg:text-3xl text-white drop-shadow-md">
                {item.name}
              </h3>
              {/* Flag */}
              <span className="text-xs mt-1 inline-block">🇺🇿</span>
            </div>
            <span className="font-sans font-medium text-base md:text-lg text-[var(--gold-400)] drop-shadow-md bg-black/40 px-4 py-1.5 rounded-md backdrop-blur-sm border border-[var(--gold-500)]/20 gold-pulse">
              {item.price}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function MenuSection() {
  const t = useTranslations('Menu');
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = MENU_ITEMS.filter(item => 
    activeCategory === "all" ? true : item.category === activeCategory
  );

  return (
    <section id="menu" className="w-full min-h-screen py-24 md:py-32 bg-[var(--background)] relative z-10">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, var(--gold-500) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 md:mb-16">
          <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[var(--gold-500)]/60 mb-4">
            {t('badge')}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-center text-gradient-gold mb-4">
            {t('title')}
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-500)] to-transparent opacity-60 mb-10" />
          
          {/* Category pills */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 md:px-6 py-2.5 rounded-full text-[9px] md:text-xs tracking-[0.2em] uppercase transition-all duration-500 ${
                  activeCategory === category 
                    ? "bg-[var(--gold-500)] text-black font-semibold shadow-[0_0_20px_rgba(212,175,55,0.3)]" 
                    : "glass hover:bg-[var(--gold-500)]/10 text-white/60 hover:text-white"
                }`}
              >
                {/* @ts-ignore */}
                {t(category)}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="menu-card"
              >
                <PremiumCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
