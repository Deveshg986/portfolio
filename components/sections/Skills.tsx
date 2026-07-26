"use client";

import React from "react";
import {
  Code,
  Server,
  Cpu,
  Database,
  Layers,
  FileCode,
  Workflow,
  KeyRound,
  Brain,
  Binary,
  Table,
  Box,
} from "lucide-react";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa6";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiExpress,
  SiFastapi,
  SiPandas,
  SiNumpy,
  SiMysql,
  SiMongodb,
  SiPrisma,
} from "react-icons/si";
import GlassCard from "@/components/ui/GlassCard";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Skills() {
  const getSkillIcon = (name: string) => {
    switch (name) {
      case "React":
        return <FaReact className="w-4 h-4 text-cyan-400" />;
      case "Next.js":
        return <SiNextdotjs className="w-4 h-4 text-slate-900 dark:text-white" />;
      case "TypeScript":
        return <SiTypescript className="w-4 h-4 text-blue-500" />;
      case "Tailwind CSS":
        return <SiTailwindcss className="w-4 h-4 text-cyan-500" />;
      case "HTML5":
        return <FaHtml5 className="w-4 h-4 text-orange-500" />;
      case "CSS3":
        return <FaCss3Alt className="w-4 h-4 text-blue-600" />;
      case "Node.js":
        return <FaNodeJs className="w-4 h-4 text-emerald-500" />;
      case "Express.js":
        return <SiExpress className="w-4 h-4 text-slate-800 dark:text-slate-200" />;
      case "REST APIs":
        return <Workflow className="w-4 h-4 text-indigo-400" />;
      case "JWT":
        return <KeyRound className="w-4 h-4 text-amber-500" />;
      case "Python":
        return <FaPython className="w-4 h-4 text-yellow-500" />;
      case "Machine Learning":
        return <Brain className="w-4 h-4 text-purple-400" />;
      case "Deep Learning":
        return <Cpu className="w-4 h-4 text-indigo-400" />;
      case "Pandas":
        return <SiPandas className="w-4 h-4 text-blue-600" />;
      case "NumPy":
        return <SiNumpy className="w-4 h-4 text-sky-400" />;
      case "FastAPI":
        return <SiFastapi className="w-4 h-4 text-emerald-400" />;
      case "MySQL":
        return <SiMysql className="w-4 h-4 text-blue-500" />;
      case "MongoDB":
        return <SiMongodb className="w-4 h-4 text-emerald-500" />;
      case "SQL":
        return <Table className="w-4 h-4 text-blue-400" />;
      case "Prisma":
        return <SiPrisma className="w-4 h-4 text-indigo-500 dark:text-white" />;
      default:
        return <FileCode className="w-4 h-4 text-slate-400" />;
    }
  };

  const categoryIcons = [
    <Code key="frontend" className="w-5 h-5 text-blue-500" />,
    <Server key="backend" className="w-5 h-5 text-indigo-500" />,
    <Cpu key="aiml" className="w-5 h-5 text-purple-500" />,
    <Database key="db" className="w-5 h-5 text-emerald-500" />,
  ];

  return (
    <section id="skills" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Title */}
        <div className="mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skills
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.skills.map((category, idx) => (
            <GlassCard
              key={category.title}
              glow
              className="h-full flex flex-col justify-between p-6 space-y-6"
            >
              <div className="space-y-5">
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                    {categoryIcons[idx]}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skill Items List */}
                <div className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <div className="shrink-0">{getSkillIcon(skill.name)}</div>
                      <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
}
