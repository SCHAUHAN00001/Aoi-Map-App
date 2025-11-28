import React from "react";
import { useMap } from "react-leaflet";

export default function CustomZoom() {
  const map = useMap();

  return (
    <div className="absolute right-6 top-32 z-50 flex flex-col gap-3 fade-in">
      <button
        onClick={() => map.zoomIn()}
        className="bg-white/90 backdrop-blur-lg shadow-xl p-3 rounded-xl 
                   hover:bg-white transition border border-white/40"
      >
        +
      </button>

      <button
        onClick={() => map.zoomOut()}
        className="bg-white/90 backdrop-blur-lg shadow-xl p-3 rounded-xl 
                   hover:bg-white transition border border-white/40"
      >
        −
      </button>

      <button
        onClick={() => {
          const el = document.documentElement;
          !document.fullscreenElement
            ? el.requestFullscreen()
            : document.exitFullscreen();
        }}
        className="bg-white/90 backdrop-blur-lg shadow-xl p-3 rounded-xl 
                   hover:bg-white transition border border-white/40"
      >
        ⤢
      </button>
    </div>
  );
}
