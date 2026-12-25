"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryPhoto } from "@/data/gallery";

const CATEGORIES = [
  "All",
  "Security Fleet",
  "Executive SUVs",
  "Hiace Commuter",
  "Utility Pickups",
] as const;

export function GalleryShowcase({ photos }: { photos: GalleryPhoto[] }) {
  const [category, setCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible =
    category === "All"
      ? photos
      : photos.filter((p) => p.category === category);

  useEffect(() => {
    if (activeIndex === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx + 1) % visible.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + visible.length) % visible.length
        );
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, visible.length]);

  const current = activeIndex !== null ? visible[activeIndex] : null;

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-hairline pb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setActiveIndex(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              category === cat
                ? "bg-petrol text-white"
                : "border border-hairline bg-canvas text-ink hover:border-cerulean hover:text-cerulean"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cerulean"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-2.5 text-sm font-medium text-ink">
              {photo.caption}
            </p>
            <p className="text-xs text-slate-muted">{photo.category}</p>
          </button>
        ))}
      </div>

      {current && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-petrol/90 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-canvas shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-canvas/90 text-ink shadow hover:bg-canvas"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-surface">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-hairline px-6 py-4">
              <div>
                <p className="text-sm font-semibold text-ink">
                  {current.caption}
                </p>
                <p className="text-xs text-slate-muted">
                  {current.category} ({activeIndex + 1} of {visible.length})
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visible.length) % visible.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink hover:border-cerulean hover:text-cerulean"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % visible.length)
                  }
                  aria-label="Next photo"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink hover:border-cerulean hover:text-cerulean"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
