import { ReactNode } from "react";

interface NavlinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function NavLink({ href, children, className = "" }: NavlinkProps) {
  return (
    <a
      href={href}
      className={`text-white/70 transition-colors duration-300 hover:text-cyan-400 ${className}`}
    >
      {children}
    </a>
  );
}