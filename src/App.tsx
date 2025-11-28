import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MapView from "./components/MapView";
import { loadAOIs, saveAOIs } from "@/utils/aoiStorage";
import type { AOI } from "@/types";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [wmsOn, setWmsOn] = useState(false);
  const [center, setCenter] = useState({ lat: 51.1657, lon: 10.4515 });

  const [aois, setAois] = useState<AOI[]>(() => loadAOIs());

  useEffect(() => {
    saveAOIs(aois);
  }, [aois]);

  return (
    <div className="h-screen w-screen bg-slate-100 overflow-hidden">
      <Header />

      <Sidebar
        visible={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        toggleWMS={setWmsOn}
        wmsOn={wmsOn}
        setCenter={(lat, lon) => setCenter({ lat, lon })}
        aois={aois}
        clearAOIs={() => {
          setAois([]);
          saveAOIs([]);
        }}
      />

      <button
        aria-label="Toggle sidebar"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="
    fixed top-32 left-6 z-50 
    bg-white/80 backdrop-blur-xl 
    shadow-xl p-3 rounded-2xl 
    border border-white/50 
    hover:bg-white transition
  "
      >
        ☰
      </button>

      <MapView
        wmsOn={wmsOn}
        center={center}
        onAOIsChange={setAois}
        initialAOIs={aois}
      />
    </div>
  );
}
