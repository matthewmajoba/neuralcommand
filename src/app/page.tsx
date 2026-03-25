"use client";

import React, { useState, useEffect } from 'react';
import MapCanvas from "@/components/stitch/MapCanvas";
import DataGrid from "@/components/stitch/DataGrid";

export default function TerminalDashboard() {
  const [logs, setLogs] = useState([
      { id: 1, time: "08:42:11", type: "INFO", text: "INFLUENCE DETECTED: Economic pressure applied to SECTOR_7." },
      { id: 2, time: "08:39:04", type: "WARN", text: "WARNING: Satellite jamming originating from Unknown Vector. Degrading telemetry." },
      { id: 3, time: "08:21:55", type: "SYS", text: "SYS_UPDATE: Neural Opponent analyzing recent player deployments. Adjusting matrix..." }
  ]);
  const [typingIndex, setTypingIndex] = useState(0);
  const [sysTime, setSysTime] = useState("");

  useEffect(() => {
    // Update system time
    const timer = setInterval(() => {
        const now = new Date();
        setSysTime(`${now.toISOString().split('T')[0]} // ${now.toISOString().split('T')[1].substring(0, 8)}`);
    }, 1000);

    // Simulate new log coming in for the Crisis Scenario
    const crisisTimer = setTimeout(() => {
      setLogs(prev => [
          { id: 4, time: new Date().toISOString().split('T')[1].substring(0, 8), type: "CRIT", text: "CRITICAL: Submarine Cable Breach detected in TRANSATLANTIC_NODE_ALPHA. Routing telemetry..." },
          ...prev
      ]);
    }, 8000);

    return () => {
        clearInterval(timer);
        clearTimeout(crisisTimer);
    };
  }, []);


  return (
    <div className="min-h-screen bg-[#000a00] text-[#00ff41] font-mono selection:bg-[#00ff41] selection:text-[#000a00] p-4 lg:p-8 flex flex-col h-screen relative overflow-hidden crt-flicker">

      {/* CRT SCANLINE EFFECTS */}
      <div className="scanline-overlay"></div>
      <div className="scanline-bar"></div>

      {/* HEADER SECTION */}
      <header className="flex justify-between items-end border-b-2 border-[#00ff41] pb-4 mb-6 z-10 relative">
        <div>
          <h1 className="text-3xl lg:text-5xl font-bold tracking-[0.2em] drop-shadow-[0_0_8px_rgba(0,255,65,0.8)]">NEURAL COMMAND</h1>
          <p className="text-sm mt-2 tracking-widest text-[#00ff41]/70 uppercase">PROJECT: AEGIS // GLOBAL READINESS CONDITION: YELLOW</p>
        </div>
        <div className="text-right flex flex-col items-end">
          <div className="flex items-center gap-3">
             <div className="w-3 h-3 rounded-full bg-[#ff3131] animate-pulse"></div>
             <span className="text-xs uppercase tracking-widest text-[#ff3131]">SECURE CONNECTION</span>
          </div>
          <p className="text-xs mt-1 text-[#00ff41]/50">{sysTime || "SYS_TIME_SYNCING..."}</p>
        </div>
      </header>

      {/* MAIN TERMINAL INTERFACE */}
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-3 grid-rows-1 lg:grid-rows-2 gap-6 h-full min-h-[600px] z-10 relative">

        {/* THEATER OF OPERATIONS - MAP CANVAS */}
        <div className="lg:col-span-2 lg:row-span-2 relative shadow-[0_0_15px_rgba(0,255,65,0.2)] bg-black/50 backdrop-blur-sm">
            <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#00ff41] pointer-events-none z-10"></div>
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#00ff41] pointer-events-none z-10"></div>
            <MapCanvas />
        </div>

        {/* RESOURCE MONITORING - DATA GRID */}
        <div className="lg:col-span-1 lg:row-span-1 relative shadow-[0_0_15px_rgba(0,255,65,0.2)] bg-black/50 backdrop-blur-sm">
           <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#00ff41] pointer-events-none z-10"></div>
           <DataGrid />
        </div>

        {/* INTELLIGENCE FEED */}
        <div className="lg:col-span-1 lg:row-span-1 border border-[#00ff41]/50 bg-[#000a00]/80 p-4 flex flex-col font-mono text-[#00ff41]/80 shadow-[0_0_15px_rgba(0,255,65,0.1)] relative overflow-hidden backdrop-blur-sm">
            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#00ff41] pointer-events-none z-10"></div>

            <h2 className="text-sm uppercase tracking-widest font-bold mb-4 pb-2 border-b border-[#00ff41]/30 flex justify-between">
                <span>INTELLIGENCE FEED // LOGIC_A.MODULE</span>
                <span className="animate-pulse opacity-50 text-[10px]">LIVE</span>
            </h2>

            <div className="flex-grow flex flex-col gap-2 overflow-y-auto pr-2 text-xs">
              {logs.map((log) => (
                  <div key={log.id} className={`p-2 border-l-2 ${
                      log.type === 'CRIT' ? 'border-[#ff3131] bg-[#ff3131]/10 text-[#ff3131] animate-pulse' :
                      log.type === 'WARN' ? 'border-[#ff3131]/80 bg-[#ff3131]/5 text-[#ff3131]/90' :
                      'border-[#00ff41]/50 bg-[#00ff41]/5'
                  }`}>
                    <span className={`opacity-60 mr-2 ${log.type === 'CRIT' ? 'text-[#ff3131]' : 'text-[#00ff41]'}`}>[{log.time}]</span>
                    <strong>{log.text.split(':')[0]}:</strong>{log.text.split(':')[1]}
                  </div>
              ))}
            </div>

            <div className="mt-4 pt-2 border-t border-[#00ff41]/20 flex justify-between items-center text-[10px]">
               <span className="flex items-center gap-2">
                   <span className="w-2 h-2 bg-[#00ff41] animate-ping rounded-full inline-block"></span>
                   AWAITING NEW DIRECTIVES...
               </span>
               <span>VER_0.1.1-alpha</span>
            </div>
        </div>

      </main>
    </div>
  );
}
