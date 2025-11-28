import React from "react";

export default function Header() {
  return (
    <>
      <div className="bg-shapes"></div>

      <header
        className="
          fade-in 
          fixed top-4 left-1/2 -translate-x-1/2 
          w-[94%] max-w-5xl
          bg-white/70 backdrop-blur-2xl 
          shadow-xl border border-white/50 
          rounded-3xl px-8 py-5 
          flex items-center justify-between
        "
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-sky-700 
                          text-white flex items-center justify-center shadow-lg text-xl font-bold">
            AOI
          </div>

          <div>
            <h1 className="text-2xl font-semibold text-slate-800">AOI Creation</h1>
            <p className="text-xs text-slate-500">Satellite / Drone imagery workspace</p>
          </div>
        </div>

        <div className="px-4 py-1 bg-white/80 backdrop-blur-md text-slate-600 rounded-lg shadow border">
          Demo
        </div>
      </header>
    </>
  );
}
