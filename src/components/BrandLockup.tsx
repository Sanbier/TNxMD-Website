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
        className={`relative w-10 h-10 sm:w-11 sm:h-11 drop-shadow-[0_0_14px_rgba(45,212,191,0.42)] shrink-0 ${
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
        className="h-7 sm:h-8 w-[1px] bg-gradient-to-b from-transparent via-teal-200/45 to-transparent shrink-0"
      />

      <div className="flex flex-col justify-center min-w-0">
        <div className="flex items-center gap-2 leading-none">
          <span className="font-brand font-black text-[18px] sm:text-[22px] tracking-[0.07em] inline-flex items-baseline drop-shadow-[0_2px_14px_rgba(45,212,191,0.28)]">
            <span className="bg-gradient-to-b from-white via-slate-100 to-teal-200 bg-clip-text text-transparent">
              TN
            </span>
            <span className="mx-[1.5px] text-[0.76em] font-extrabold bg-gradient-to-b from-teal-200 via-teal-400 to-sky-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(45,212,191,0.8)]">
              x
            </span>
            <span className="bg-gradient-to-b from-white via-sky-100 to-sky-300 bg-clip-text text-transparent">
              MD
            </span>
          </span>

          <span className="inline-flex items-center gap-1 px-2 py-[3px] rounded-full bg-gradient-to-r from-white/15 via-teal-400/20 to-sky-400/20 border border-teal-200/45 shadow-[0_0_14px_rgba(45,212,191,0.24),inset_0_1px_0_rgba(255,255,255,0.48)] shrink-0">
            <span
              className={`w-1.5 h-1.5 rounded-full bg-teal-300 shadow-[0_0_6px_#2dd4bf] ${
                interactive ? "animate-pulse" : ""
              }`}
            />
            <span className="font-brand font-extrabold text-[8.5px] sm:text-[9.5px] tracking-[0.12em] text-teal-50 leading-none">
              IO.VN
            </span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 mt-1.5">
          <span className="w-3 sm:w-4 h-[1.5px] rounded-full bg-gradient-to-r from-teal-300 via-sky-300 to-transparent shrink-0" />
          <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] bg-gradient-to-r from-teal-100/95 via-slate-200/85 to-sky-200/80 bg-clip-text text-transparent leading-none truncate">
            Nền Tảng Gaming Cao Cấp
          </span>
        </div>
      </div>
    </div>
  );
};
