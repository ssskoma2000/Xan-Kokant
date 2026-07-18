"use client";

import { useRef, useEffect, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealVariant = "fadeUp" | "scaleIn" | "slideLeft" | "slideRight" | "clipReveal" | "zoomIn";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  /** Which entrance animation to use */
  variant?: RevealVariant;
  /** Delay before animation starts (seconds) */
  delay?: number;
  /** Duration of the entrance animation (seconds) */
  duration?: number;
  /** Start position for ScrollTrigger. Default "top 85%" */
  start?: string;
  /** End position for ScrollTrigger. Default "bottom 20%" */
  end?: string;
  /** Whether to scrub (tie animation to scroll position) */
  scrub?: boolean;
  /** Whether to pin the section during scroll */
  pin?: boolean;
  /** Stagger delay between children elements */
  stagger?: number;
  /** Selector for child elements to animate individually */
  childSelector?: string;
  /** Background parallax element selector */
  parallaxSelector?: string;
  /** Parallax speed factor (positive = moves with scroll, negative = opposite) */
  parallaxSpeed?: number;
}

/**
 * Wraps a section with GSAP-powered cinematic scroll animations.
 *
 * Usage:
 * ```tsx
 * <SectionReveal variant="fadeUp" stagger={0.1} childSelector=".reveal-item">
 *   <div>Your section content</div>
 * </SectionReveal>
 * ```
 */
export function SectionReveal({
  children,
  className = "",
  variant = "fadeUp",
  delay = 0,
  duration = 1.2,
  start = "top 85%",
  end = "bottom 20%",
  scrub = false,
  pin = false,
  stagger = 0,
  childSelector,
  parallaxSelector,
  parallaxSpeed = 0.15,
}: SectionRevealProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Kill any previous animation
    if (animationRef.current) {
      animationRef.current.kill();
    }

    // Ensure section starts invisible
    gsap.set(section, { opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start,
        end,
        toggleActions: "play none none reverse",
        scrub: scrub ? 1 : false,
        invalidateOnRefresh: true,
        ...(pin ? { pin: true, anticipatePin: 1 } : {}),
      },
    });

    // Base section entrance
    switch (variant) {
      case "fadeUp":
        tl.fromTo(
          section,
          { opacity: 0, y: 80 },
          { opacity: 1, y: 0, duration, ease: "power3.out", delay }
        );
        break;
      case "scaleIn":
        tl.fromTo(
          section,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration, ease: "power2.out", delay }
        );
        break;
      case "slideLeft":
        tl.fromTo(
          section,
          { opacity: 0, x: 120 },
          { opacity: 1, x: 0, duration, ease: "power3.out", delay }
        );
        break;
      case "slideRight":
        tl.fromTo(
          section,
          { opacity: 0, x: -120 },
          { opacity: 1, x: 0, duration, ease: "power3.out", delay }
        );
        break;
      case "clipReveal":
        tl.fromTo(
          section,
          { opacity: 0, clipPath: "inset(0 100% 0 0)" },
          { opacity: 1, clipPath: "inset(0 0% 0 0)", duration, ease: "power4.inOut", delay }
        );
        break;
      case "zoomIn":
        tl.fromTo(
          section,
          { opacity: 0, scale: 0.8, filter: "blur(8px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration, ease: "power3.out", delay }
        );
        break;
    }

    // Animate child elements with stagger
    if (childSelector && stagger > 0) {
      const children = section.querySelectorAll(childSelector);
      if (children.length > 0) {
        gsap.set(children, { opacity: 0, y: 40 });
        tl.fromTo(
          children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: duration * 0.7,
            ease: "power2.out",
            stagger,
          },
          delay > 0 ? `-=${duration * 0.3}` : `-=${duration * 0.5}`
        );
      }
    }

    // Parallax background
    if (parallaxSelector) {
      const parallaxEl = section.querySelector(parallaxSelector) as HTMLElement;
      if (parallaxEl) {
        gsap.fromTo(
          parallaxEl,
          { y: `${-parallaxSpeed * 100}%` },
          {
            y: `${parallaxSpeed * 100}%`,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }

    animationRef.current = tl;

    return () => {
      if (animationRef.current) {
        animationRef.current.kill();
      }
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger && section.contains(st.trigger)) {
          st.kill();
        }
      });
    };
  }, [variant, delay, duration, start, end, scrub, pin, stagger, childSelector, parallaxSelector, parallaxSpeed]);

  return (
    <div
      ref={sectionRef}
      className={className}
      style={{ opacity: 0 }}
    >
      {children}
    </div>
  );
}
