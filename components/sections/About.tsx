"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  Heart,
  Code2,
  FolderGit2,
  Award,
  BookOpen,
  Target,
  ArrowRight,
} from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function About() {
  const [expanded, setExpanded] = useState(false);

  const bentoCards = [
    {
      icon: <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      label: "Education",
      title: "Third Year B.E. CS",
      subtitle: "Mumbai University",
    },
    {
      icon: <MapPin className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      label: "Location",
      title: "Mumbai, India",
      subtitle: "Open to relocate",
    },
    {
      icon: <Heart className="w-5 h-5 text-rose-500 dark:text-rose-400" />,
      label: "Interests",
      title: "AI, Web Dev, Problem Solving, Reading",
      subtitle: "",
    },
    {
      icon: <Code2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      label: "Code",
      title: "2+ Years",
      subtitle: "of Coding",
    },
    {
      icon: <FolderGit2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      label: "Projects",
      title: `${PORTFOLIO_DATA.projects.length}+`,
      subtitle: "Completed",
    },
    {
      icon: <Award className="w-5 h-5 text-amber-500 dark:text-amber-400" />,
      label: "Certifications",
      title: `${PORTFOLIO_DATA.certificates.length}+`,
      subtitle: "Earned",
    },
    {
      icon: <BookOpen className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
      label: "Currently Learning",
      title: `${PORTFOLIO_DATA.about.cards[6].title}`,
      subtitle: "",
    },
    {
      icon: <Target className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
      label: "Goal",
      title: `${PORTFOLIO_DATA.about.cards[7].title}`,
      subtitle: "",
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            About Me
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Large Bento Card - 5 cols */}
          <GlassCard glow className="lg:col-span-5 flex flex-col justify-between p-7 md:p-8 space-y-6">
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                About Me
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
                {PORTFOLIO_DATA.about.story}
              </p>

              <AnimatePresence>
                {expanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="pt-3 space-y-2 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800"
                  >
                    <p>
                      Specializing in full-stack Next.js applications, TypeScript data architectures, and AI model API integrations. Focused on continuous algorithm practice and software design principles.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setExpanded(!expanded)}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                {expanded ? "Show Less" : "Know More About Me"}
              </Button>
            </div>
          </GlassCard>

          {/* Right Bento Grid (8 mini cards) - 7 cols */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {bentoCards.map((card, idx) => (
              <GlassCard
                key={idx}
                glow
                className="p-4 flex items-start gap-3.5 hover:scale-[1.01] transition-transform"
              >
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shrink-0">
                  {card.icon}
                </div>
                <div className="space-y-0.5 overflow-hidden">
                  <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    {card.label}
                  </p>
                  <h4 className="font-heading text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {card.title}
                  </h4>
                  {card.subtitle && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {card.subtitle}
                    </p>
                  )}
                </div>
              </GlassCard>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}