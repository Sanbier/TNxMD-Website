import React from "react";
import { Flame, Sparkles, Wrench } from "lucide-react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "hot" | "platform" | "category" | "status" | "neon" | "maintenance";
  size?: "sm" | "md";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "category",
  size = "sm",
  className = "",
}) => {
  const sizeClasses =
    size === "sm"
      ? "text-[11px] px-2.5 py-0.5 tracking-wider font-semibold uppercase"
      : "text-xs px-3 py-1 tracking-wider font-bold uppercase";

  if (variant === "hot") {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-red-600/90 via-rose-600/90 to-orange-600/90 border border-white/30 text-white font-extrabold shadow-[0_4px_14px_rgba(220,38,38,0.4),inset_0_1px_0_rgba(255,255,255,0.4)] ${sizeClasses} ${className}`}
      >
        <Flame className="w-3.5 h-3.5 text-amber-100 fill-amber-100" />
        {children}
      </span>
    );
  }

  if (variant === "platform") {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-slate-900/80 border border-white/20 text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] ${sizeClasses} ${className}`}
      >
        {children}
      </span>
    );
  }

  if (variant === "neon") {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-purple-950/80 border border-purple-300/40 text-purple-100 shadow-[0_0_14px_rgba(168,85,247,0.28),inset_0_1px_0_rgba(255,255,255,0.3)] ${sizeClasses} ${className}`}
      >
        <Sparkles className="w-3 h-3 text-cyan-300" />
        {children}
      </span>
    );
  }

  if (variant === "maintenance") {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-amber-950/85 border border-amber-300/55 text-amber-200 font-bold shadow-[0_4px_14px_rgba(245,158,11,0.35),inset_0_1px_0_rgba(255,255,255,0.35)] ${sizeClasses} ${className}`}
      >
        <Wrench className="w-3 h-3 text-amber-300 animate-pulse" />
        {children}
      </span>
    );
  }

  if (variant === "status") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full bg-blue-950/85 border border-blue-400/40 text-blue-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] ${sizeClasses} ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
        {children}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full bg-white/[0.08] border border-white/20 text-slate-200 font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.26)] ${sizeClasses} ${className}`}
    >
      {children}
    </span>
  );
};
