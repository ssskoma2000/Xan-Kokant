"use client";
import { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const t = useTranslations('Nav');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: "#experience", label: t('experience') },
    { href: "#story", label: t('story') },
    { href: "#menu", label: t('menu') },
    { href: "#gallery", label: t('gallery') },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        scrolled 
          ? "glass-strong py-3 md:py-4 shadow-[0_4px_30px_rgba(0,0,0,0.3)]" 
          : "bg-transparent py-4 md:py-6"
      }`}
    >
      {/* Bottom border line when scrolled */}
      {scrolled && (
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-500)]/20 to-transparent" />
      )}

      <div className="container mx-auto px-4 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative">
            <span className="font-serif text-lg md:text-2xl tracking-[0.15em] text-gradient-gold group-hover:tracking-[0.2em] transition-all duration-500">
              XAN KOKAND
            </span>
            <div className="h-[1px] bg-[var(--gold-500)]/40 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </div>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link, i) => (
            <Link 
              key={link.href}
              href={link.href}
              className="relative text-xs tracking-[0.15em] uppercase text-white/70 hover:text-[var(--gold-400)] transition-all duration-300 group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--gold-500)] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
          <Link 
            href="#reservation" 
            className="border border-[var(--gold-500)] text-[var(--gold-500)] hover:bg-[var(--gold-500)] hover:text-black transition-all duration-500 px-5 md:px-6 py-2 rounded-sm text-xs tracking-[0.2em] uppercase overflow-hidden relative group"
          >
            <span className="relative z-10">{t('reservation')}</span>
            <div className="absolute inset-0 bg-[var(--gold-500)] translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
          </Link>
          <LanguageSwitcher />
        </nav>

        {/* Mobile Nav Toggle */}
        <div className="flex lg:hidden items-center gap-3">
          <LanguageSwitcher />
          <button 
            className="relative w-8 h-8 flex items-center justify-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-5 h-4 relative flex flex-col justify-between">
              <span className={`block h-[1.5px] bg-[var(--gold-500)] transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
              <span className={`block h-[1.5px] bg-[var(--gold-500)] transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-[1.5px] bg-[var(--gold-500)] transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden"
          >
            <div className="glass-strong border-t border-[var(--gold-500)]/10">
              <div className="flex flex-col items-center py-8 gap-5">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link 
                      href={link.href} 
                      onClick={() => setMobileMenuOpen(false)} 
                      className="text-sm tracking-[0.2em] uppercase text-white/70 hover:text-[var(--gold-400)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Link 
                    href="#reservation" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-block border border-[var(--gold-500)] text-[var(--gold-500)] hover:bg-[var(--gold-500)] hover:text-black transition-all px-6 py-2.5 rounded-sm text-xs tracking-[0.2em] uppercase"
                  >
                    {t('reservation')}
                  </Link>
                </motion.div>
              </div>
              
              {/* Decorative line */}
              <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-500)]/20 to-transparent mx-8" />
              <div className="text-center py-4">
                <span className="text-[9px] tracking-[0.3em] uppercase text-white/30">Xan Kokand · Luxury Dining</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
