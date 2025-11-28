import type { AOI } from "@/types";

const STORAGE_KEY = "aoi-list";

export function loadAOIs(): AOI[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as AOI[];
  } catch (e) {
    console.error("Failed to load AOIs:", e);
    return [];
  }
}

export function saveAOIs(list: AOI[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error("Failed to save AOIs:", e);
  }
}
