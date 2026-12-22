"use client";

import { useState } from "react";
import { cn } from "@/components/ui/cn";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { PackageArt } from "./PackageArt";

export function PackageGallery({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const step = (delta: number) => setIndex((i) => (i + delta + count) % count);

  return (
    <div>
      <div className="relative">
        <PackageArt
          key={images[index]}
          src={images[index]}
          alt={name}
          eager
          sizes="(min-width: 1024px) 870px, 100vw"
          className="aspect-video animate-fade rounded-2xl border border-border"
        />
        {count > 1 ? (
          <>
            <GalleryArrow side="left" onClick={() => step(-1)} />
            <GalleryArrow side="right" onClick={() => step(1)} />
          </>
        ) : null}
      </div>
      {count > 1 ? (
        <div className="mt-5 flex gap-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show image ${i + 1} of ${count}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "w-[100px] shrink-0 rounded-lg border-2 p-1 transition-colors",
                i === index ? "border-primary" : "border-border hover:border-border-strong"
              )}
            >
              <PackageArt src={src} alt="" sizes="100px" className="aspect-video rounded-sm" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function GalleryArrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeftIcon : ChevronRightIcon;
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Previous image" : "Next image"}
      onClick={onClick}
      className={cn(
        "absolute top-1/2 flex h-[50px] w-[50px] -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[rgba(20,22,28,0.7)] text-base text-white transition-colors hover:bg-[rgba(45,48,55,0.95)]",
        side === "left" ? "left-5" : "right-5"
      )}
    >
      <Icon />
    </button>
  );
}
