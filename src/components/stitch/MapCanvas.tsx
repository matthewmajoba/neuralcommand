"use client";

import React, { useState, useEffect } from 'react';

export default function MapCanvas() {
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    // Simulate secure remote terminal connection delay
    const timer = setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full border border-[#00ff41] bg-[#000a00] p-4 flex flex-col font-mono text-[#00ff41]">
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-[#00ff41]/30">
        <h2 className="text-sm uppercase tracking-widest font-bold">Stitch.MapCanvas // THEATER OF OPERATIONS</h2>
        <span className="text-xs">{isProcessing ? "ESTABLISHING SECURE LINK..." : "LINK ACTIVE"}</span>
      </div>

      <div className="flex-grow flex items-center justify-center relative overflow-hidden">
        {isProcessing ? (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-[#00ff41]/20 border-t-[#00ff41] rounded-full animate-spin mb-4"></div>
            <p className="text-[#00ff41]/70 animate-pulse text-xs uppercase">Decrypting geospatial data</p>
          </div>
        ) : (
          <div className="absolute inset-0 p-4">
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

            {/* Simulated Map Elements */}
            <div className="h-full w-full border border-[#00ff41]/20 relative">
               <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-[#ff3131]/50 rounded-full bg-[#ff3131]/10 flex items-center justify-center animate-pulse">
                  <span className="text-[#ff3131] text-[10px]">KINETIC ZONE</span>
               </div>
               <div className="absolute top-1/2 left-2/3 w-48 h-48 border border-[#00ff41]/50 rounded-full bg-[#00ff41]/10 flex items-center justify-center">
                  <span className="text-[#00ff41] text-[10px]">SECURE REGION</span>
               </div>
               {/* Decorative map elements */}
               <div className="absolute top-4 left-4 text-[10px] text-[#00ff41]/50">LAT: 34.0522 N <br/> LON: 118.2437 W</div>
               <div className="absolute bottom-4 right-4 text-[10px] text-[#00ff41]/50">ZOOM: 0.04X</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
