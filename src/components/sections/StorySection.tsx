"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function StorySection() {
  const t = useTranslations('Story');
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const image1Y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const image2Y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 1, 1, 0.6]);

  return (
    <section ref={sectionRef} id="story" className="w-full py-24 md:py-32 bg-gradient-to-b from-[#050505] via-[#080704] to-[#050505] relative overflow-hidden">
      {/* Ambient light */}
      <div className="absolute top-0 right-0 w-1/3 h-2/3 bg-[var(--gold-500)]/3 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-[var(--gold-500)]/2 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12 lg:gap-20 relative z-10">
        {/* Left: Content */}
        <motion.div style={{ opacity }} className="w-full md:w-1/2 space-y-8">
          <div className="space-y-4">
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[var(--gold-500)]/60">
              {t('badge')}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gradient-gold">
              {t('title')}
            </h2>
            <div className="w-16 h-[1px] bg-gradient-to-r from-[var(--gold-500)] to-transparent" />
          </div>
          
          <blockquote className="relative">
            <span className="absolute -top-4 -left-2 text-6xl text-[var(--gold-500)]/20 font-serif leading-none">&ldquo;</span>
            <p className="text-lg md:text-xl lg:text-2xl font-serif italic text-[var(--soft-white)]/80 pl-8 leading-relaxed">
              {t('quote')}
            </p>
          </blockquote>
          
          <div className="space-y-5 text-gray-400 font-light leading-loose text-sm md:text-base">
            <p>{t('p1')}</p>
            <p>{t('p2')}</p>
          </div>

          <div className="flex gap-8 md:gap-16 pt-6">
            <div className="space-y-2">
              <span className="block text-3xl md:text-4xl font-serif text-[var(--gold-400)]">15+</span>
              <span className="text-[10px] tracking-[0.2em] uppercase opacity-60">{t('stat1')}</span>
            </div>
            <div className="space-y-2">
              <span className="block text-3xl md:text-4xl font-serif text-[var(--gold-400)]">100%</span>
              <span className="text-[10px] tracking-[0.2em] uppercase opacity-60">{t('stat2')}</span>
            </div>
            <div className="space-y-2">
              <span className="block text-3xl md:text-4xl font-serif text-[var(--gold-400)]">⭐</span>
              <span className="text-[10px] tracking-[0.2em] uppercase opacity-60">{t('stat3')}</span>
            </div>
          </div>
        </motion.div>

        {/* Right: Floating Image Collage */}
        <div className="w-full md:w-1/2 relative h-[500px] md:h-[600px]">
          {/* Main image */}
          <motion.div 
            style={{ y: image1Y }}
            className="absolute top-0 left-0 w-[70%] h-[70%] rounded-2xl overflow-hidden glass-gold shadow-2xl shadow-[var(--gold-500)]/10 group"
          >
            <div className="absolute inset-0">
              <Image
                src="/images/restoran-rasmlari/Screenshot_2026-07-17_07-32-08 (Edited).png"
                alt="Xan Kokand Interior"
                fill
                sizes="(max-width: 768px) 70vw, 35vw"
                className="object-cover transition-all duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </motion.div>

          {/* Secondary image - overlapping */}
          <motion.div 
            style={{ y: image2Y }}
            className="absolute bottom-0 right-0 w-[60%] h-[55%] rounded-2xl overflow-hidden glass-gold shadow-2xl shadow-[var(--gold-500)]/10 group z-10"
          >
            <div className="absolute inset-0">
              <Image
                src="/images/restoran-rasmlari/unnamed.jpg"
                alt="Xan Kokand Culinary"
                fill
                sizes="(max-width: 768px) 60vw, 30vw"
                className="object-cover transition-all duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </motion.div>

          {/* Decorative gold accent */}
          <div className="absolute top-[15%] right-[10%] w-24 h-24 border border-[var(--gold-500)]/20 rounded-full float-animate" />
          <div className="absolute bottom-[20%] left-[5%] w-16 h-16 border border-[var(--gold-500)]/15 rounded-full float-animate-delayed" />
          
          {/* Badge */}
          <div className="absolute top-[5%] right-[2%] z-20 glass rounded-full px-4 py-2 flex items-center gap-2">
            <span className="text-lg">🇺🇿</span>
            <span className="text-[10px] uppercase tracking-widest text-[var(--gold-500)]">{t('badgeLabel')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
