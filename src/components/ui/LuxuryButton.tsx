"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface LuxuryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "outline";
}

export function LuxuryButton({ children, onClick, className = "", variant = "primary" }: LuxuryButtonProps) {
  const baseClasses = "relative overflow-hidden px-8 py-4 font-serif tracking-[0.2em] uppercase text-sm transition-all duration-300 group";
  
  const variants = {
    primary: "bg-[var(--gold-500)] text-black hover:bg-[var(--gold-400)]",
    outline: "border border-[var(--gold-500)] text-[var(--gold-500)] hover:bg-[var(--gold-500)] hover:text-black"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 h-full w-full bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
    </motion.button>
  );
}
