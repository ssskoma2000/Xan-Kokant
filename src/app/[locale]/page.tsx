import { HeroScene } from "@/components/3d/HeroScene";
import { HeroTextAnimation } from "@/components/ui/HeroTextAnimation";
import { SectionReveal } from "@/components/providers/SectionReveal";
import { MenuSection } from "@/components/sections/MenuSection";
import { StorySection } from "@/components/sections/StorySection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ReservationSection } from "@/components/sections/ReservationSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Hero');

  return (
    <>
      {/* HERO SECTION - Always visible, no scroll animation needed */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-black">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.08)_0%,_transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,_rgba(212,175,55,0.04)_0%,_transparent_50%)] pointer-events-none" />
        
        {/* Background 3D Scene */}
        <HeroScene />

        {/* Foreground Content — GSAP-powered text split animation */}
        <HeroTextAnimation
          title={t('title')}
          subtitle={t('subtitle')}
          since={t('since')}
          bookText={t('book')}
        />
        
        {/* Luxury Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-50">
          <div className="w-6 h-10 rounded-full border border-[var(--gold-500)]/40 flex items-start justify-center p-1.5">
            <div className="w-1 h-2.5 rounded-full bg-gradient-to-b from-[var(--gold-500)] to-transparent animate-[shimmer_1.5s_infinite]" />
          </div>
          <span className="text-[8px] uppercase tracking-[0.4em] text-[var(--gold-500)]/60">{t('scroll')}</span>
        </div>

        {/* Decorative corner elements */}
        <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-[var(--gold-500)]/20 pointer-events-none" />
        <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-[var(--gold-500)]/20 pointer-events-none" />
        <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-[var(--gold-500)]/20 pointer-events-none" />
        <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-[var(--gold-500)]/20 pointer-events-none" />
      </section>

      {/* EXPERIENCE - Fade up section (cards animated by framer-motion) */}
      <SectionReveal 
        variant="fadeUp" 
        duration={1.0}
      >
        <ExperienceSection />
      </SectionReveal>

      {/* STORY - Cinematic slide-in with parallax background */}
      <SectionReveal 
        variant="slideLeft" 
        duration={1.3}
        start="top 80%"
      >
        <StorySection />
      </SectionReveal>

      {/* MENU - Scale in (cards animated by framer-motion AnimatePresence) */}
      <SectionReveal 
        variant="scaleIn" 
        duration={1.2}
      >
        <MenuSection />
      </SectionReveal>

      {/* GALLERY - Clip reveal for cinematic unveiling */}
      <SectionReveal 
        variant="clipReveal" 
        duration={1.4}
        start="top 75%"
      >
        <GallerySection />
      </SectionReveal>

      {/* TESTIMONIALS - Zoom in with blur-to-clear effect (cards animated by framer-motion) */}
      <SectionReveal 
        variant="zoomIn" 
        duration={1.0}
      >
        <TestimonialSection />
      </SectionReveal>

      {/* RESERVATION - Fade up with slower, dramatic timing */}
      <SectionReveal 
        variant="fadeUp" 
        duration={1.5}
        start="top 80%"
      >
        <ReservationSection />
      </SectionReveal>
    </>
  );
}
