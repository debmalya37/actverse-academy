"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X, ArrowUpRight, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

export interface FlashBannerItem {
  id: string;
  title: string;
  message: string;
  badge: string | null;
  ctaLabel: string | null;
  ctaHref: string | null;
}

export function FlashBannerPopup({ banners }: { banners: FlashBannerItem[] }) {
  const [open, setOpen] = useState<boolean>(banners.length > 0);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const safeIndex = banners.length > 0 ? activeIndex % banners.length : 0;
  const activeBanner = banners[safeIndex] ?? null;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "ArrowRight" && banners.length > 1) {
        setActiveIndex((prev) => (prev + 1) % banners.length);
      } else if (e.key === "ArrowLeft" && banners.length > 1) {
        setActiveIndex((prev) => (prev - 1 + banners.length) % banners.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, banners.length]);

  if (!open || !activeBanner) return null;

  const ctaTarget = activeBanner.ctaHref || "/contact";
  const ctaText = activeBanner.ctaLabel || "Enquire Now";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="flash-banner-title"
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 p-3 backdrop-blur-md sm:items-center sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-amber-300/60 bg-gradient-to-br from-[#FFFDF7] via-[#FFF9EB] to-[#F4EFE2] text-slate-900 shadow-[0_28px_90px_rgba(0,0,0,0.55)] transition-all duration-300"
      >
        {/* Top Emerald & Gold Premiere Ribbon */}
        <div className="flex items-center justify-between bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-950 px-5 py-3 text-amber-200 sm:px-7">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>{activeBanner.badge || "Spotlight Announcement"}</span>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close announcement popup"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-amber-200/25 bg-white/10 text-amber-100 transition-colors hover:bg-white/20 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Decorative ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-12 h-44 w-44 rounded-full bg-amber-300/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-emerald-400/15 blur-3xl"
        />

        {/* Main Content */}
        <div className="relative p-6 sm:p-8">
          <h2
            id="flash-banner-title"
            className="font-display text-2xl font-bold leading-snug tracking-tight text-slate-950 sm:text-3xl"
          >
            {activeBanner.title}
          </h2>

          <div className="mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-amber-500 to-emerald-700" />

          <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            {activeBanner.message}
          </p>

          {/* Optional multi-banner switcher when more than 1 banner is active */}
          {banners.length > 1 && (
            <div className="mt-5 flex items-center justify-between border-t border-amber-900/10 pt-3">
              <div className="flex items-center gap-1.5">
                {banners.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-label={`View announcement ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === safeIndex
                        ? "w-6 bg-emerald-900"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous announcement"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + banners.length) % banners.length)
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next announcement"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % banners.length)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-11 rounded-xl border border-slate-300/90 bg-white/70 px-5 text-sm font-semibold text-slate-700 transition-colors hover:bg-white hover:text-slate-950"
            >
              Close
            </button>

            <Link
              href={ctaTarget}
              onClick={() => setOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-900 via-teal-800 to-emerald-900 px-6 text-sm font-semibold text-amber-100 shadow-lg shadow-emerald-950/20 transition-all hover:brightness-110 sm:text-base"
            >
              <span>{ctaText}</span>
              <ArrowUpRight className="h-4 w-4 text-amber-300" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}