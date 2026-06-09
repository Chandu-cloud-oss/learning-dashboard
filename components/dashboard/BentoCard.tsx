"use client";

import { motion } from "framer-motion";
import { tileVariants } from "./BentoGrid";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "cyan" | "violet" | "emerald" | "amber";
}

const glowMap = {
  cyan: "hover:shadow-[0_0_30px_rgba(0,212,255,0.12),0_0_60px_rgba(0,212,255,0.05)] hover:border-accent-cyan/30",
  violet: "hover:shadow-[0_0_30px_rgba(124,58,237,0.15),0_0_60px_rgba(124,58,237,0.06)] hover:border-accent-violet/30",
  emerald: "hover:shadow-[0_0_30px_rgba(16,185,129,0.12),0_0_60px_rgba(16,185,129,0.05)] hover:border-accent-emerald/30",
  amber: "hover:shadow-[0_0_30px_rgba(245,158,11,0.12),0_0_60px_rgba(245,158,11,0.05)] hover:border-accent-amber/30",
};

export function BentoCard({
  children,
  className = "",
  glowColor = "cyan",
}: BentoCardProps) {
  return (
    <motion.article
      variants={tileVariants}
      whileHover={{ scale: 1.015 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`bento-card noise-overlay border border-border-subtle transition-[border-color,box-shadow] duration-300 ${glowMap[glowColor]} ${className}`}
    >
      {children}
    </motion.article>
  );
}
