"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { LuxuryButton } from "./LuxuryButton";

interface HeroTextAnimationProps {
  title: string;
  subtitle: string;
  since: string;
  bookText: string;
}

/**
 * Splits text into individual characters wrapped in spans,
 * then animates each one flying in from alternating directions
 * with a dramatic cinematic entrance.
 */
export function HeroTextAnimation({
  title,
  subtitle,
  since,
  bookText,
}: HeroTextAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Store the last text values to detect locale changes
  const lastTextRef = useRef({ title, subtitle, since, bookText });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Kill any existing GSAP animations on this container
    const existingTweens = gsap.getTweensOf(container);
    existingTweens.forEach(t => t.kill());

    // Build character spans for the title
    const titleEl = titleRef.current;
    if (titleEl) {
      const originalText = title || "";
      titleEl.innerHTML = "";
      
      // Split into words first, then letters within words
      const words = originalText.split(" ");
      words.forEach((word, wordIdx) => {
        const wordSpan = document.createElement("span");
        wordSpan.style.display = "inline-block";
        wordSpan.style.whiteSpace = "nowrap";
        
        // Split word into individual characters
        const chars = word.split("");
        chars.forEach((char) => {
          const span = document.createElement("span");
          span.textContent = char;
          span.style.display = "inline-block";
          span.style.position = "relative";
          span.className = "hero-char";
          wordSpan.appendChild(span);
        });

        titleEl.appendChild(wordSpan);

        // Add a space between words (except after last)
        if (wordIdx < words.length - 1) {
          const space = document.createElement("span");
          space.innerHTML = "&nbsp;";
          space.style.display = "inline-block";
          titleEl.appendChild(space);
        }
      });

      // Get all character spans
      const chars = titleEl.querySelectorAll<HTMLElement>(".hero-char");
      const charArray = Array.from(chars);

      // Set initial positions — alternating directions
      charArray.forEach((char, i) => {
        const direction = i % 4; // 0: up, 1: down, 2: left, 3: right
        const distance = gsap.utils.random(60, 150);

        let x = 0, y = 0, rotation = 0, scale = 0.3;
        
        switch (direction) {
          case 0: y = -distance; rotation = gsap.utils.random(-30, 30); break;
          case 1: y = distance; rotation = gsap.utils.random(-30, 30); break;
          case 2: x = -distance; rotation = gsap.utils.random(-20, 20); break;
          case 3: x = distance; rotation = gsap.utils.random(-20, 20); break;
        }

        gsap.set(char, {
          opacity: 0,
          x,
          y,
          rotation,
          scale,
          filter: "blur(6px)",
        });
      });

      // Animate characters flying in
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(charArray, {
        opacity: 1,
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.9,
        stagger: {
          each: 0.04,
          from: "center",
        },
      });

      // Add a subtle wobble settle effect after letters land
      tl.to(charArray, {
        scale: 1.05,
        duration: 0.15,
        stagger: { each: 0.02, from: "edges" },
      }, "+=0.05");
      tl.to(charArray, {
        scale: 1,
        duration: 0.2,
        stagger: { each: 0.02, from: "edges" },
      });
    }

    // Subtitle — word by word fade-up
    const subtitleEl = subtitleRef.current;
    if (subtitleEl) {
      const subtitleWords = subtitle || "";
      subtitleEl.innerHTML = "";

      const words = subtitleWords.split(" ");
      words.forEach((word, i) => {
        const span = document.createElement("span");
        span.textContent = word;
        span.style.display = "inline-block";
        span.style.opacity = "0";
        span.style.transform = "translateY(20px)";
        subtitleEl.appendChild(span);

        if (i < words.length - 1) {
          const space = document.createElement("span");
          space.innerHTML = "&nbsp;";
          subtitleEl.appendChild(space);
        }
      });

      const wordSpans = subtitleEl.querySelectorAll("span");
      gsap.to(wordSpans, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power2.out",
        delay: 0.8,
      });
    }

    // Badge — scale in from center
    const badgeEl = badgeRef.current;
    if (badgeEl) {
      gsap.fromTo(
        badgeEl,
        { opacity: 0, scale: 0.6, filter: "blur(4px)" },
        { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.7, ease: "back.out(1.7)", delay: 0.4 }
      );
    }

    // CTA button — fade up
    const ctaEl = ctaRef.current;
    if (ctaEl) {
      gsap.fromTo(
        ctaEl,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 1.2 }
      );
    }

    return () => {
      // Cleanup: kill any active tweens on this container's elements
      if (titleEl) {
        const titleChars = titleEl.querySelectorAll(".hero-char");
        if (titleChars.length) gsap.killTweensOf(titleChars);
      }
      if (subtitleEl) {
        const subtitleSpans = subtitleEl.querySelectorAll("span");
        if (subtitleSpans.length) gsap.killTweensOf(subtitleSpans);
      }
      if (badgeEl) gsap.killTweensOf(badgeEl);
      if (ctaEl) gsap.killTweensOf(ctaEl);
      
      // Clean up inline styles to prevent flash
      [titleEl, subtitleEl, badgeEl, ctaEl].forEach(el => {
        if (el) {
          el.style.removeProperty("opacity");
          el.style.removeProperty("transform");
        }
      });
    };
  }, [title, subtitle, since, bookText]);

  return (
    <div ref={containerRef} className="relative z-10 text-center flex flex-col items-center gap-6 px-4 pointer-events-none mt-20">
      {/* Since badge */}
      <div ref={badgeRef} className="flex items-center justify-center gap-3 mb-4">
        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[var(--gold-500)]" />
        <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[var(--gold-500)] opacity-70">
          {since}
        </span>
        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[var(--gold-500)]" />
      </div>

      {/* Title — split into individual letters */}
      <h1
        ref={titleRef}
        className="font-serif text-5xl md:text-7xl lg:text-9xl tracking-tight text-gradient-gold leading-none"
      >
        {title}
      </h1>

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        className="text-[10px] md:text-sm font-light tracking-[0.2em] md:tracking-[0.4em] uppercase max-w-2xl text-[var(--foreground)] opacity-80"
      >
        {subtitle}
      </p>

      {/* CTA */}
      <div ref={ctaRef} className="mt-8 pointer-events-auto" style={{ opacity: 0 }}>
        <LuxuryButton onClick={() => {
          (window as any).lenis?.scrollTo('#reservation');
        }}>
          {bookText}
        </LuxuryButton>
      </div>
    </div>
  );
}
