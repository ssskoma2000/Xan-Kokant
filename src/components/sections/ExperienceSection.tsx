"use client";
import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";

const experiences = [
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </svg>
    ),
    key: "cuisine"
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    key: "atmosphere"
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    key: "hospitality"
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    key: "family"
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    key: "vip"
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    key: "events"
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    key: "wedding"
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
    key: "music"
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export function ExperienceSection() {
  const t = useTranslations('Experience');

  return (
    <section id="experience" className="w-full py-24 md:py-32 bg-gradient-to-b from-[#050505] via-[#080704] to-[#050505] relative overflow-hidden">
      {/* Background ambiance */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[var(--gold-500)]/3 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[var(--gold-500)]/2 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[var(--gold-500)]/60 mb-4">
            {t('badge')}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-center text-gradient-gold mb-4">
            {t('title')}
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-500)] to-transparent opacity-60" />
        </div>

        {/* Experience Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5"
        >
          {experiences.map((exp) => (
            <motion.div
              key={exp.key}
              variants={itemVariants}
              className="experience-card group relative glass rounded-xl p-5 md:p-7 hover:glass-gold transition-all duration-500 cursor-default overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold-500)]/0 via-[var(--gold-500)]/0 to-[var(--gold-500)]/0 group-hover:from-[var(--gold-500)]/5 group-hover:via-transparent group-hover:to-[var(--gold-500)]/5 transition-all duration-700" />
              
              {/* Icon */}
              <div className="relative mb-4 text-[var(--gold-500)]/70 group-hover:text-[var(--gold-400)] transition-colors duration-500">
                <div className="w-12 h-12 rounded-lg bg-[var(--gold-500)]/5 group-hover:bg-[var(--gold-500)]/10 flex items-center justify-center transition-all duration-500">
                  {exp.icon}
                </div>
              </div>
              
              {/* Text */}
              <h3 className="relative font-serif text-sm md:text-base lg:text-lg text-white/80 group-hover:text-[var(--soft-white)] transition-colors duration-500">
                {t(`${exp.key}`)}
              </h3>
              
              {/* Corner accent */}
              <div className="absolute bottom-0 right-0 w-12 h-12 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-[var(--gold-500)]/30" />
                <div className="absolute bottom-0 right-0 h-8 w-[1px] bg-[var(--gold-500)]/30" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
