"use client";

import React, { useState, useEffect } from 'react';

export default function DataGrid() {
  const [isProcessing, setIsProcessing] = useState(true);
  const [data, setData] = useState<{ id: string; metric: string; status: string; value: string }[]>([]);

  useEffect(() => {
    // Simulate secure remote terminal connection delay
    const timer = setTimeout(() => {
      setIsProcessing(false);
      setData([
        { id: "SAT-01", metric: "ORBITAL COMM", status: "ONLINE", value: "98%" },
        { id: "CYB-NET", metric: "FIREWALL INTEGRITY", status: "CRITICAL", value: "24%" },
        { id: "ECO-IDX", metric: "GLOBAL INFLUENCE", status: "STABLE", value: "1.4B" },
        { id: "NODE-X", metric: "COVERT ASSETS", status: "OFFLINE", value: "ERR" },
      ]);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full border border-[#00ff41] bg-[#000a00] p-4 flex flex-col font-mono text-[#00ff41]">
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-[#00ff41]/30">
        <h2 className="text-sm uppercase tracking-widest font-bold">Stitch.DataGrid // ASSET MONITORING</h2>
        <span className="text-xs">{isProcessing ? "FETCHING TELEMETRY..." : "TELEMETRY SYNCED"}</span>
      </div>

      <div className="flex-grow relative overflow-hidden">
        {isProcessing ? (
           <div className="h-full flex items-center justify-center">
              <div className="flex flex-col gap-2 w-full max-w-xs">
                 <div className="h-4 bg-[#00ff41]/20 animate-pulse w-full"></div>
                 <div className="h-4 bg-[#00ff41]/20 animate-pulse w-5/6"></div>
                 <div className="h-4 bg-[#00ff41]/20 animate-pulse w-4/6"></div>
              </div>
           </div>
        ) : (
          <div className="overflow-x-auto h-full">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-[#00ff41]/70 border-b border-[#00ff41]/20">
                <tr>
                  <th className="px-2 py-2 font-normal">ID</th>
                  <th className="px-2 py-2 font-normal">METRIC</th>
                  <th className="px-2 py-2 font-normal">STATUS</th>
                  <th className="px-2 py-2 font-normal text-right">VALUE</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row, idx) => (
                  <tr key={idx} className="border-b border-[#00ff41]/10 hover:bg-[#00ff41]/5 transition-colors">
                    <td className="px-2 py-3 font-medium">{row.id}</td>
                    <td className="px-2 py-3 text-[#00ff41]/80">{row.metric}</td>
                    <td className={`px-2 py-3 ${row.status === 'CRITICAL' || row.status === 'OFFLINE' ? 'text-[#ff3131] animate-pulse' : 'text-[#00ff41]'}`}>
                      {row.status}
                    </td>
                    <td className="px-2 py-3 text-right font-bold">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
