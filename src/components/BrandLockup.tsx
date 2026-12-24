import React from "react";
import Image from "next/image";

interface BrandLockupProps {
  priority?: boolean;
  interactive?: boolean;
}

export const BrandLockup: React.FC<BrandLockupProps> = ({
  priority = false,
  interactive = false,
}) => {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
      <div
        className={`relative w-10 h-10 sm:w-11 sm:h-11 drop-shadow-[0_0_14px_rgba(96,165,250,0.38)] shrink-0 ${
          interactive ? "group-hover:scale-105 transition-transform" : ""
        }`}
      >
        <Image
          src="/logo.png"
          alt="TNxMD Logo"
          width={88}
          height={88}
          priority={priority}
          quality={95}
          className="w-full h-full object-contain"
        />
      </div>

      <span
        aria-hidden="true"
        className="h-7 sm:h-8 w-[1px] bg-gradient-to-b from-transparent via-slate-400/45 to-transparent shrink-0"
      />

      <div className="flex flex-col justify-center min-w-0">
        <div className="flex items-center gap-2 leading-none">
          <span className="font-brand font-black text-[18px] sm:text-[22px] tracking-[0.07em] inline-flex items-baseline drop-shadow-[0_2px_14px_rgba(59,130,246,0.28)]">
            <span className="bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              TN
            </span>
            <span className="mx-[1.5px] text-[0.76em] font-extrabold bg-gradient-to-b from-blue-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(59,130,246,0.75)]">
              x
            </span>
            <span className="bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              MD
            </span>
          </span>

          <span className="inline-flex items-center gap-1 px-2 py-[3px] rounded-full bg-gradient-to-r from-white/10 via-slate-700/35 to-blue-500/20 border border-slate-300/25 shadow-[0_0_12px_rgba(59,130,246,0.2),inset_0_1px_0_rgba(255,255,255,0.34)] shrink-0">
            <span
              className={`w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_6px_#60a5fa] ${
                interactive ? "animate-pulse" : ""
              }`}
            />
            <span className="font-brand font-extrabold text-[8.5px] sm:text-[9.5px] tracking-[0.12em] text-slate-100 leading-none">
              IO.VN
            </span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="w-3 sm:w-4 h-[1.5px] rounded-full bg-gradient-to-r from-blue-400 via-slate-400 to-transparent shrink-0" />
          <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] bg-gradient-to-r from-slate-200/90 via-slate-300/80 to-slate-400/75 bg-clip-text text-transparent leading-[1.5] pt-[2px] pb-[1px] truncate">
            Nền Tảng Gaming Cao Cấp
          </span>
        </div>
      </div>
    </div>
  );
};
