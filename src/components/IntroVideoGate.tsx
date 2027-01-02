"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Play, SkipForward, Volume2, VolumeX } from "lucide-react";

const INTRO_SRC = "/videos/tnxmd-intro.mp4";
const INTRO_POSTER = "/videos/tnxmd-intro-poster.jpg";
const FALLBACK_DURATION = 45.43;
const SKIP_AFTER_SECONDS = 5;

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

/**
 * Màn hình intro video hiển thị khi khách truy cập website.
 * Video tự phát; sau khi đã chiếu 5 giây sẽ hiện nút "Bỏ qua video" để vào trang.
 * Component nằm ở root layout nên chỉ chạy ở lần tải trang đầu tiên,
 * không lặp lại khi điều hướng giữa các trang nội bộ.
 */
export const IntroVideoGate: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [muted, setMuted] = useState(true);
  const [canSkip, setCanSkip] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const closeIntro = useCallback(() => {
    const video = videoRef.current;
    if (video) video.pause();
    setVisible(false);
  }, []);

  // Khoá cuộn nền trong lúc intro đang mở
  useEffect(() => {
    if (!visible) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.classList.add("intro-scroll-lock");
    document.documentElement.classList.add("intro-scroll-lock");
    overlayRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.classList.remove("intro-scroll-lock");
      document.documentElement.classList.remove("intro-scroll-lock");
    };
  }, [visible]);

  // ESC để bỏ qua (chỉ sau khi đã đủ 5 giây)
  useEffect(() => {
    if (!visible || !canSkip) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeIntro();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, canSkip, closeIntro]);

  // Tự phát: ưu tiên có tiếng; nếu trình duyệt chặn thì tự chuyển sang tắt tiếng.
  // Nếu vẫn bị chặn (ví dụ iOS Low Power Mode), hiện nút "Nhấn để phát video".
  useEffect(() => {
    if (!visible) return;
    const video = videoRef.current;
    if (!video) return;
    let cancelled = false;

    const startPlayback = async () => {
      video.muted = false;
      setMuted(false);
      try {
        await video.play();
        return;
      } catch {
        if (cancelled) return;
      }

      video.muted = true;
      setMuted(true);
      try {
        await video.play();
      } catch {
        if (!cancelled) setNeedsTap(true);
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
      video.pause();
    };
  }, [visible]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const time = video.currentTime;
    setCurrentTime(time);
    if (!canSkip && time >= SKIP_AFTER_SECONDS) setCanSkip(true);
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    setDuration(video.duration || 0);
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
  };

  const handleManualPlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    setNeedsTap(false);
    video.muted = false;
    setMuted(false);
    try {
      await video.play();
    } catch {
      video.muted = true;
      setMuted(true);
      try {
        await video.play();
      } catch {
        setNeedsTap(true);
      }
    }
  };

  // Giữ focus bên trong màn hình intro (Tab / Shift+Tab)
  const handleOverlayKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const root = overlayRef.current;
    if (!root) return;
    const focusables = Array.from(
      root.querySelectorAll<HTMLElement>(
        "button, a[href], [tabindex]:not([tabindex='-1'])"
      )
    ).filter((el) => !el.hasAttribute("disabled") && el.getClientRects().length > 0);
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || active === root) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (!visible) return null;

  const totalSeconds = duration > 0 ? duration : FALLBACK_DURATION;
  const remaining = Math.max(0, Math.ceil(SKIP_AFTER_SECONDS - currentTime));
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Video giới thiệu TNxMD"
      tabIndex={-1}
      onKeyDown={handleOverlayKeyDown}
      className="animate-intro-fade fixed inset-0 z-[9999] flex touch-none flex-col overflow-hidden bg-[#02030a] text-white outline-none select-none"
    >
      {/* Ambient blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.20),transparent_62%)]"
      />

      {/* Top bar */}
      <header className="relative z-10 flex items-center justify-between gap-3 px-4 pb-2 pt-4 sm:px-8 sm:pb-3 sm:pt-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 sm:px-3.5 sm:py-2 backdrop-blur-md">
          <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.9)]" />
          <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.16em] text-slate-200 sm:text-xs">
            TNxMD • Video Giới Thiệu
          </span>
        </div>

        {!needsTap && (
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? "Bật âm thanh video" : "Tắt âm thanh video"}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md transition hover:border-blue-300/60 hover:bg-black/75 active:scale-95 sm:px-3.5 sm:py-2 sm:text-xs"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 text-blue-300" />
            ) : (
              <Volume2 className="h-4 w-4 text-blue-300" />
            )}
            <span>{muted ? "Bật tiếng" : "Tắt tiếng"}</span>
          </button>
        )}
      </header>

      {/* Video area */}
      <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-2 sm:px-6">
        <video
          ref={videoRef}
          src={INTRO_SRC}
          poster={INTRO_POSTER}
          muted={muted}
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={closeIntro}
          aria-label="Video giới thiệu TNxMD"
          className="h-full w-full object-contain"
        />

        {needsTap && (
          <button
            type="button"
            onClick={handleManualPlay}
            className="absolute left-1/2 top-1/2 z-20 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-full border border-white/25 bg-blue-600/90 px-5 py-3 text-sm font-extrabold text-white shadow-[0_12px_40px_rgba(37,99,235,0.55)] backdrop-blur-md transition hover:brightness-110 active:scale-95 sm:px-6 sm:py-3.5 sm:text-base"
          >
            <Play className="h-5 w-5 fill-current" />
            <span>Nhấn để phát video</span>
          </button>
        )}
      </div>

      {/* Bottom controls */}
      <footer
        className="relative z-10 px-4 pt-3 sm:px-8 sm:pt-4"
        style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto w-full max-w-3xl rounded-2xl border border-white/10 bg-black/55 p-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-slate-200 sm:text-xs" aria-live="polite">
                {canSkip
                  ? "Bạn có thể bỏ qua và xem tiếp trang web"
                  : needsTap
                    ? "Nhấn “Phát video” để bắt đầu"
                    : `Có thể bỏ qua sau ${remaining} giây`}
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-slate-400 sm:text-[11px]">
                {formatTime(currentTime)} / {formatTime(totalSeconds)} • TNxMD.IO.VN
              </p>
            </div>

            {canSkip ? (
              <button
                type="button"
                onClick={closeIntro}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_8px_24px_rgba(37,99,235,0.45)] ring-1 ring-white/25 transition hover:brightness-110 active:scale-95 sm:px-5 sm:text-sm"
              >
                <span>Bỏ qua video</span>
                <SkipForward className="h-4 w-4 fill-current" />
              </button>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-2 text-[10px] font-bold text-slate-300 sm:text-[11px]">
                <Play className="h-3.5 w-3.5" />
                {needsTap ? "Chưa phát" : "Đang phát video"}
              </span>
            )}
          </div>

          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 transition-[width] duration-150 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </footer>
    </div>
  );
};
