import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
}

export default function StatCard({
  icon: Icon,
  title,
  value,
}: StatCardProps) {
  return (
    <div
      className="
        flex items-center justify-between
        rounded-2xl
        border border-white/10
        bg-white/5
        backdrop-blur-md
        p-5
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-400/40
        hover:shadow-lg
        hover:shadow-cyan-500/10
        cursor-pointer
      "
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-cyan-500/10 p-2 text-cyan-400">
          <Icon size={20} />
        </div>

        <h3 className="text-white font-semibold">
          {title}
        </h3>
      </div>

      {/* Score Box */}
      <div
        className="
          min-w-14
          rounded-xl
          border border-cyan-400/30
          bg-cyan-500/10
          px-4
          py-2
          text-center
        "
      >
        <span className="text-xl font-bold text-cyan-400">
          {value}
        </span>
      </div>
    </div>
  );
}