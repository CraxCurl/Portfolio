"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { Project } from "@/lib/data";

export default function ProjectScreenshots({ project }: { project: Project }) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const images = project.screenshots;
  if (!images?.length) return null;

  const active = images[index ?? 0];
  const multiple = images.length > 1;
  const move = (step: number) =>
    setIndex(current => ((current ?? 0) + step + images.length) % images.length);

  return (
    <Dialog open={index !== null} onOpenChange={open => { if (!open) setIndex(null); }}>
      <div className={multiple ? "grid gap-4 sm:grid-cols-2" : "grid"}>
        {images.map(({ src, alt, caption }, i) => (
          <a key={src} href={src} aria-haspopup="dialog"
            className="group block border-2 border-foreground bg-card text-sm font-bold hover:border-primary focus-visible:border-primary"
            onClick={event => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              opener.current = event.currentTarget;
              setIndex(i);
            }}>
            <Image src={src} alt={alt} width={1280} height={720}
              sizes={multiple ? "(max-width: 639px) 90vw, (max-width: 1023px) 42vw, 340px" : "(max-width: 672px) 90vw, 640px"} />
            <span className="flex items-center justify-between gap-2 px-3 py-2 group-hover:text-primary">
              {caption}<Expand className="size-4 shrink-0" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
      <DialogContent className="z-[120] max-h-[94dvh] overflow-y-auto rounded-none border-4 border-foreground bg-card shadow-[6px_6px_0_var(--primary)] sm:max-w-[min(92vw,80rem)]"
        onCloseAutoFocus={event => {
          event.preventDefault();
          opener.current?.focus({ preventScroll: true });
        }}
        onKeyDown={event => {
          if (!multiple || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          event.stopPropagation();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}>
        <DialogTitle className="retro pr-10 text-xs sm:text-sm">{project.name}</DialogTitle>
        <a href={active.src} aria-label="Open full-size screenshot">
          <Image src={active.src} alt={active.alt} width={1280} height={720} unoptimized
            className="max-h-[65dvh] w-full object-contain" />
        </a>
        {multiple ? <div className="flex items-center justify-between gap-3">
          <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)}
            className="cursor-pointer border-2 border-foreground p-2 hover:bg-muted"><ChevronLeft /></button>
          <DialogDescription aria-live="polite" aria-atomic="true" className="text-center text-foreground">
            {active.caption} · {(index ?? 0) + 1} / {images.length}
          </DialogDescription>
          <button type="button" aria-label="Next screenshot" onClick={() => move(1)}
            className="cursor-pointer border-2 border-foreground p-2 hover:bg-muted"><ChevronRight /></button>
        </div> : (
          <DialogDescription className="text-center text-foreground">{active.caption}</DialogDescription>
        )}
      </DialogContent>
    </Dialog>
  );
}
