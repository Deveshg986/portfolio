"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Hero() {
  const { subtitle, role } = PORTFOLIO_DATA.personal;

  return (
    <section
      id="home"
      className="relative min-h-[85vh] pt-32 pb-16 md:pt-40 md:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Background glow orb */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-blue-500/10 dark:bg-blue-500/15 rounded-full blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Status Pill Badge */}
            <div className="inline-flex justify-center lg:justify-start">
              <Badge variant="blue" icon={<Sparkles className="w-3.5 h-3.5" />}>
                {role}
              </Badge>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Hi, I&apos;m{" "}
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 dark:from-blue-400 dark:via-blue-300 dark:to-indigo-400 bg-clip-text text-transparent">
                Devesh Gawas
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {subtitle}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                View Projects
              </Button>
              <Button
                href="#contact"
                variant="outline"
                size="lg"
                icon={<Mail className="w-4 h-4" />}
              >
                Contact Me
              </Button>
            </div>

            {/* Social Icons Row */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-4">
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-semibold hover:scale-105 transition-all"
              >
                <FaGithub className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-semibold hover:scale-105 transition-all"
              >
                <FaLinkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Circular Avatar Column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group">
              {/* Outer Blue Ring & Glow */}
              <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 opacity-40 dark:opacity-60 blur-xl group-hover:opacity-80 transition duration-500" />
              
              {/* Main Avatar Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2 bg-white dark:bg-slate-900 border-4 border-blue-500/40 dark:border-blue-400/50 shadow-2xl overflow-hidden flex items-center justify-center">
                <Image
                  src="/avatar.jpg"
                  alt="Devesh Gawas Avatar"
                  width={340}
                  height={340}
                  priority
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}