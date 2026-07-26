"use client";

import React from "react";
import Badge from "./Badge";

interface SectionHeadingProps {
  badgeText?: string;
  badgeIcon?: React.ReactNode;
  badgeVariant?: "blue" | "indigo" | "purple" | "slate";
  title: string;
  gradientText?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  action?: React.ReactNode;
}

export default function SectionHeading({
  badgeText,
  badgeIcon,
  badgeVariant = "blue",
  title,
  gradientText,
  subtitle,
  align = "left",
  className = "",
  action,
}: SectionHeadingProps) {
  const alignStyles = align === "center" ? "text-center mx-auto max-w-3xl" : "text-left";

  return (
    <div className={`space-y-3 mb-10 ${alignStyles} ${className}`}>
      {badgeText && (
        <div className={align === "center" ? "inline-flex justify-center" : "inline-flex"}>
          <Badge variant={badgeVariant} icon={badgeIcon}>
            {badgeText}
          </Badge>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {title}{" "}
          {gradientText && (
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              {gradientText}
            </span>
          )}
        </h2>

        {action && <div className="shrink-0">{action}</div>}
      </div>

      {subtitle && (
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
