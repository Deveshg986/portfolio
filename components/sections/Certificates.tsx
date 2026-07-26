"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Certificates() {
  return (
    <section id="certificates" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Title & View All */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Certificates
          </h2>
          <a
            href={PORTFOLIO_DATA.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            <span>View All Certificates</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 5 Certificates horizontal grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {PORTFOLIO_DATA.certificates.map((cert) => (
            <GlassCard
              key={cert.id}
              glow
              hoverEffect
              className="h-full flex flex-col justify-between overflow-hidden p-0 group"
            >
              {/* Certificate Image Preview */}
              <div className="relative w-full h-32 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-800 overflow-hidden">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 20vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Certificate Details */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div className="space-y-1">
                  <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                    {cert.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    {cert.issuer}
                  </p>
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 pt-1">
                  {cert.issueDate}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
}
