"use client";

import { useSyncExternalStore } from "react";

type Preference = "on" | "off" | "binned";
const key = "portfolio-builder";
let fallback: Preference | null = null;
let returning = false;

function read() {
  if (returning) return "returning";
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
  function onStorage(event: StorageEvent) {
    if (event.key !== key && event.key !== null) return;
    returning = false;
    update();
  }
  window.addEventListener(key, update);
  window.addEventListener("storage", onStorage);
  motion.addEventListener("change", update);
  return () => {
    window.removeEventListener(key, update);
    window.removeEventListener("storage", onStorage);
    motion.removeEventListener("change", update);
  };
}

export function useStevePreference() {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function setStevePreference(action: Preference | "returning") {
  // Persist only the final state. A reload must never replay the entrance.
  const value = action === "returning" ? "on" : action;
  returning = action === "returning" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    localStorage.setItem(key, value);
    fallback = null;
  } catch {
    fallback = value;
  }
  window.dispatchEvent(new Event(key));
}
