import MapCanvas from "@/components/stitch/MapCanvas";
import DataGrid from "@/components/stitch/DataGrid";

export default function TerminalDashboard() {
  return (
    <div className="min-h-screen bg-[#000a00] text-[#00ff41] font-mono selection:bg-[#00ff41] selection:text-[#000a00] p-4 lg:p-8 flex flex-col h-screen">

      {/* HEADER SECTION */}
      <header className="flex justify-between items-end border-b-2 border-[#00ff41] pb-4 mb-6">
        <div>
          <h1 className="text-3xl lg:text-5xl font-bold tracking-[0.2em] drop-shadow-[0_0_8px_rgba(0,255,65,0.8)]">NEURAL COMMAND</h1>
          <p className="text-sm mt-2 tracking-widest text-[#00ff41]/70 uppercase">PROJECT: AEGIS // GLOBAL READINESS CONDITION: YELLOW</p>
        </div>
        <div className="text-right flex flex-col items-end">
          <div className="flex items-center gap-3">
             <div className="w-3 h-3 rounded-full bg-[#ff3131] animate-pulse"></div>
             <span className="text-xs uppercase tracking-widest text-[#ff3131]">SECURE CONNECTION</span>
          </div>
          <p className="text-xs mt-1 text-[#00ff41]/50">{new Date().toISOString().split('T')[0]} // SYS_TIME_LOCKED</p>
        </div>
      </header>

      {/* MAIN TERMINAL INTERFACE */}
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-3 grid-rows-1 lg:grid-rows-2 gap-6 h-full min-h-[600px]">

        {/* THEATER OF OPERATIONS - MAP CANVAS */}
        <div className="lg:col-span-2 lg:row-span-2 relative shadow-[0_0_15px_rgba(0,255,65,0.2)]">
            <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#00ff41] pointer-events-none z-10"></div>
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#00ff41] pointer-events-none z-10"></div>
            <MapCanvas />
        </div>

        {/* RESOURCE MONITORING - DATA GRID */}
        <div className="lg:col-span-1 lg:row-span-1 relative shadow-[0_0_15px_rgba(0,255,65,0.2)]">
           <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#00ff41] pointer-events-none z-10"></div>
           <DataGrid />
        </div>

        {/* INTELLIGENCE FEED (Placeholder for Future Module) */}
        <div className="lg:col-span-1 lg:row-span-1 border border-[#00ff41]/50 bg-[#000a00] p-4 flex flex-col font-mono text-[#00ff41]/80 shadow-[0_0_15px_rgba(0,255,65,0.1)] relative">
            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#00ff41] pointer-events-none z-10"></div>

            <h2 className="text-sm uppercase tracking-widest font-bold mb-4 pb-2 border-b border-[#00ff41]/30">INTELLIGENCE FEED // LOGIC_A.MODULE</h2>
            <div className="flex-grow flex flex-col gap-2 overflow-y-auto pr-2 text-xs">
              <div className="p-2 border-l-2 border-[#00ff41]/50 bg-[#00ff41]/5">
                <span className="text-[#00ff41] opacity-60 mr-2">[08:42:11]</span>
                <strong>INFLUENCE DETECTED:</strong> Economic pressure applied to SECTOR_7.
              </div>
              <div className="p-2 border-l-2 border-[#ff3131]/80 bg-[#ff3131]/10 text-[#ff3131]">
                <span className="opacity-60 mr-2">[08:39:04]</span>
                <strong>WARNING:</strong> Satellite jamming originating from Unknown Vector. Degrading telemetry.
              </div>
               <div className="p-2 border-l-2 border-[#00ff41]/50 bg-[#00ff41]/5">
                <span className="text-[#00ff41] opacity-60 mr-2">[08:21:55]</span>
                <strong>SYS_UPDATE:</strong> Neural Opponent analyzing recent player deployments. Adjusting matrix...
              </div>
            </div>
            <div className="mt-4 pt-2 border-t border-[#00ff41]/20 flex justify-between items-center text-[10px]">
               <span className="animate-pulse">AWAITING NEW DIRECTIVES...</span>
               <span>VER_0.1.0-alpha</span>
            </div>
        </div>

      </main>

      {/* FOOTER SCANLINE EFFECT (CSS-only decoration) */}
      <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20 z-50"></div>
    </div>
  );
}
