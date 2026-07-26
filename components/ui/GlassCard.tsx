"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glow?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  hoverEffect = true,
  glow = false,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={
        hoverEffect
          ? {
              y: -4,
              transition: { duration: 0.2, ease: "easeOut" },
            }
          : undefined
      }
      className={`
        relative rounded-2xl p-6 transition-all duration-300
        /* Light mode: Apple style - clean white card, soft shadow, subtle border, NO glass */
        bg-white border border-slate-200/80 shadow-md shadow-slate-200/60
        /* Dark mode: Vercel/Linear style - subtle glassmorphism, translucent border, layered depth */
        dark:bg-slate-900/60 dark:backdrop-blur-md dark:border-white/10 dark:shadow-xl dark:shadow-black/30
        ${glow ? "hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5 dark:hover:shadow-blue-500/10" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
