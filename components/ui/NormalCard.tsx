import { LucideIcon } from "lucide-react";

interface NormalCardProps {
  className?: string;
  label: string;
  info: string;
  icon: LucideIcon;
}

export default function NormalCard({
  className,
  label,
  info,
  icon: Icon,
}: NormalCardProps) {
  const base = `
    rounded-2xl
    border border-white/10
    bg-white/5
    backdrop-blur-md
    p-5
    transition-all
    duration-300
  `;

  return (
    <div className={`${base} ${className}`}>
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-cyan-500/10 p-2 text-cyan-400">
          <Icon size={18} />
        </div>

        <h3 className="text-sm font-medium text-gray-400">
          {label}
        </h3>
      </div>

      <p className="mt-2 text-sm font-semibold text-white">
        {info}
      </p>
    </div>
  );
}