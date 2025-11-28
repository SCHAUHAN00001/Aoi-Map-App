import React, { useState } from "react";
import Button from "./UI/Button";
import type { AOI } from "@/types";

type Props = {
  visible: boolean;
  onClose: () => void;
  toggleWMS: (v: boolean) => void;
  wmsOn: boolean;
  setCenter: (lat: number, lon: number) => void;
  aois: AOI[];
  clearAOIs: () => void;
};

const isTest =
  typeof navigator !== "undefined" &&
  navigator.userAgent.includes("Playwright");

export default function Sidebar({
  visible,
  onClose,
  toggleWMS,
  wmsOn,
  setCenter,
  aois,
  clearAOIs,
}: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function doSearch() {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
          query
        )}&format=json&limit=7`
      );
      const data = await res.json();

      setResults(
        data.map((d: any) => ({
          label: d.display_name,
          lat: parseFloat(d.lat),
          lon: parseFloat(d.lon),
        }))
      );
    } catch {
      setResults([]);
    }
    setLoading(false);
  }

  return (
    <aside
      className={`
        fade-in fixed top-28 left-8 z-50 w-80
        bg-white/80 backdrop-blur-2xl
        p-6 rounded-3xl border border-white/40 shadow-2xl
        transition-all duration-500
        ${visible ? "sidebar-open" : "sidebar-closed"}
      `}
    >
      <div className="flex justify-between mb-3">
        <h2 className="text-xl font-bold text-slate-800">Tools</h2>
        <button onClick={onClose} className="text-slate-500 hover:text-slate-800 text-lg">
          ✕
        </button>
      </div>

      {/* WMS toggle */}
      <div className="mb-6 flex items-center gap-3">
        <input
          type="checkbox"
          checked={wmsOn}
          onChange={(e) => toggleWMS(e.target.checked)}
        />
        <span className="text-sm">NRW Orthophoto (WMS)</span>
      </div>

      {/* Search Section */}
      <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide mt-6 mb-2">
        Search Place
      </h3>

      <div className="flex gap-2">
        <input
          className="input-field flex-1"
          placeholder="Search (e.g., Berlin)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button className="btn-primary" onClick={doSearch} disabled={loading}>
          {loading ? "..." : "Go"}
        </Button>
      </div>

      <div className="mt-3 max-h-40 overflow-auto space-y-2">
        {results.map((r, i) => (
          <div
            key={i}
            className="p-3 rounded-xl bg-white/70 shadow-md border hover:shadow-xl transition cursor-pointer"
            onClick={() => {
              setCenter(r.lat, r.lon);
              setResults([]);
            }}
          >
            {r.label}
          </div>
        ))}
      </div>

      {/* AOIs */}
      <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide mt-6 mb-2">
        Saved AOIs
      </h3>

      <div className="max-h-36 overflow-auto text-sm space-y-2">
        {aois.length === 0 ? (
          <div className="text-slate-500">No saved AOIs</div>
        ) : (
          aois.map((aoi) => (
            <div
              key={aoi.id}
              className="p-3 rounded-xl bg-white/70 shadow-md border hover:shadow-xl transition"
            >
              <div className="font-medium">{aoi.name}</div>
              <div className="text-xs text-slate-500">
                {new Date(aoi.createdAt).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-4">
        <Button className="btn-primary w-full shadow-md" onClick={clearAOIs}>
          Clear AOIs
        </Button>
      </div>
    </aside>
  );
}
