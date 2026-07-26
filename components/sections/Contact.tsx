"use client";

import React from "react";
import { Mail, Phone, MapPin, Send, Heart } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import GlassCard from "@/components/ui/GlassCard";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Contact() {
  return (
    <section id="contact" className="pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Contact Container */}
        <GlassCard glow hoverEffect={false} className="p-8 md:p-12 mb-16 relative overflow-hidden">
          {/* Ambient plane graphic accent */}
          <div className="absolute right-6 top-6 opacity-10 dark:opacity-20 pointer-events-none">
            <Send className="w-32 h-32 text-blue-500 transform rotate-12" />
          </div>

          <div className="space-y-6 max-w-4xl">
            {/* Title & Subtitle */}
            <div className="space-y-2">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Let&apos;s Connect
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                I&apos;m open to opportunities and collaborations.
              </p>
            </div>

            {/* Info Items Row / Pills */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Email */}
              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:border-blue-500/40 transition-colors group"
              >
                <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {PORTFOLIO_DATA.personal.email}
                </span>
              </a>

              {/* Phone */}
              <a
                href={`tel:${PORTFOLIO_DATA.personal.phone}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:border-blue-500/40 transition-colors group"
              >
                <Phone className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {PORTFOLIO_DATA.personal.phone}
                </span>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {PORTFOLIO_DATA.personal.location}
                </span>
              </div>

              {/* LinkedIn */}
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:border-blue-500/40 transition-colors group"
              >
                <FaLinkedin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  linkedin.com/in/devesh-gawas
                </span>
              </a>

            </div>
          </div>
        </GlassCard>

        {/* Semantic Footer Bar */}
        <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© 2024 Devesh Gawas. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline mx-0.5" />
            <span>and Next.js</span>
          </div>
        </footer>

      </div>
    </section>
  );
}
