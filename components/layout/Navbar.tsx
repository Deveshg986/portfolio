"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Button from "@/components/ui/Button";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const NAV_ITEMS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#certificates" },
  { name: "Experience", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-12 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto">
        <nav
          className={`
            flex items-center justify-between px-6 py-3.5 rounded-2xl transition-all duration-300
            ${
              scrolled
                ? "bg-white/85 dark:bg-slate-950/80 backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-lg shadow-slate-200/50 dark:shadow-black/50"
                : "bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200/40 dark:border-white/5"
            }
          `}
        >
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 font-heading font-bold tracking-tight text-slate-900 dark:text-white group"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 dark:bg-blue-500 text-white text-xs font-black shadow-md shadow-blue-500/20">
              DG
            </div>
            <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Devesh Gawas
            </span>
          </a>

          {/* Nav Items Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-3.5 py-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Right Section: Theme Switcher & Download CV */}
          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <Button
              href={PORTFOLIO_DATA.personal.resumeUrl}
              download="Devesh_Gawas_Resume.pdf"
              target="_blank"
              variant="primary"
              size="sm"
              icon={<Download className="w-4 h-4" />}
            >
              Download CV
            </Button>
          </div>

          {/* Mobile hamburger Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
              type="button"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden mt-2 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl space-y-3"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <Button
                  href={PORTFOLIO_DATA.personal.resumeUrl}
                  download="Devesh_Gawas_Resume.pdf"
                  target="_blank"
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                  icon={<Download className="w-4 h-4" />}
                >
                  Download CV
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}