"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { sections } from "@/lib/data";
import styles from "./ConsoleNav.module.css";

export default function ConsoleNav() {
  const pathname = usePathname();
  const current = sections.findIndex(section => section.href === pathname);
  // Reset the preview when navigation completes, even in the persistent layout.
  return <Handheld key={pathname} current={Math.max(0, current)} />;
}

function Handheld({ current }: { current: number }) {
  const [index, setIndex] = useState(current);
  const selected = sections[index];
  const move = (step: number) =>
    setIndex(previous => (previous + step + sections.length) % sections.length);

  return (
    <nav aria-label="Footer" className={styles.stage}
      onKeyDown={event => {
        if (event.target instanceof HTMLAnchorElement) return;
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      <div className={styles.console}>
        <div className={styles.pad}>
          <button aria-label="Previous screen" onClick={() => move(-1)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button aria-label="Next screen" onClick={() => move(1)}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
        <div className={styles.display}>
          <div className={styles.lcd} aria-live="polite" aria-atomic="true">
            <span className="retro">SELECT / 0{index + 1}</span>
            <Link href={selected.href} className="retro">{selected.label}</Link>
            <span className={styles.dots} aria-hidden="true">
              {sections.map((section, i) => (
                <i key={section.id} data-selected={i === index} />
              ))}
            </span>
          </div>
        </div>
        <div className={styles.actions}>
          <Link href={selected.href} aria-label={`Open ${selected.label}`} className="retro">A</Link>
          <Link href="/" aria-label="Return home" className="retro">B</Link>
        </div>
      </div>
      <p className="mb-3 text-center text-xs text-muted-foreground">
        ← → Browse · A Open · B Home
      </p>
      <div className={styles.links}>
        {sections.map((section, i) => (
          <Link key={section.id} href={section.href}
            aria-current={i === current ? "page" : undefined}
            onFocus={() => setIndex(i)}
            onPointerEnter={() => setIndex(i)}>
            {section.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
