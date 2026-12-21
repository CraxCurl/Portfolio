"use client";

import { useSyncExternalStore } from "react";

type Preference = "on" | "off" | "binned";
const key = "portfolio-builder";
let fallback: Preference | null = null;

function read() {
  if (fallback) return fallback;
  try {
    const value = localStorage.getItem(key);
    if (value === "on" || value === "off" || value === "binned") return value;
  } catch {
    // The in-memory preference still works if browser storage is disabled.
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on";
}

function subscribe(update: () => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  window.addEventListener(key, update);
  window.addEventListener("storage", update);
  motion.addEventListener("change", update);
  return () => {
    window.removeEventListener(key, update);
    window.removeEventListener("storage", update);
    motion.removeEventListener("change", update);
  };
}

export function useStevePreference() {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function setStevePreference(value: Preference) {
  try {
    localStorage.setItem(key, value);
    fallback = null;
  } catch {
    fallback = value;
  }
  window.dispatchEvent(new Event(key));
}
