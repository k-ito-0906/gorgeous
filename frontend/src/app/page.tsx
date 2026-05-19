// frontend/src/app/page.tsx
"use client";

import { Activity, Cpu, Network, HardDrive, Wifi, WifiOff } from "lucide-react";
import { useTelemetry } from "@/hooks/useTelemetry";
import dynamic from "next/dynamic";
const TelemetryChart = dynamic(
  () => import("@/components/TelemetryChart").then(mod => mod.TelemetryChart),
  { ssr: false }
);

export default function Home() {
  const { data, history, isConnected, error } = useTelemetry("ws://127.0.0.1:8000/ws/telemetry");

  return (
    <main className="p-8 font-mono text-cyan-400">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 border-b border-cyan-900 pb-4 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-widest text-cyan-300 flex items-center gap-3">
              <Activity className={isConnected ? "animate-pulse" : ""} />
              NEXUS_BOARD_UI
            </h1>
            <p className="text-sm text-cyan-600 mt-2">REAL-TIME TELEMETRY STREAM</p>
          </div>
          
          <div className="flex items-center gap-2">
            {isConnected ? (
              <span className="flex items-center gap-2 text-green-500 text-sm">
                <Wifi size={16} /> ONLINE
              </span>
            ) : (
              <span className="flex items-center gap-2 text-red-500 text-sm animate-pulse">
                <WifiOff size={16} /> OFFLINE / RECONNECTING...
              </span>
            )}
          </div>
        </header>

        {error && (
          <div className="mb-6 p-4 bg-red-950 border border-red-900 text-red-400 rounded">
            SYS_ERR: {error}
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="bg-gray-950 border border-cyan-900 p-6 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.1)] flex flex-col">
            <div className="flex items-center gap-2 mb-2 text-cyan-500">
              <Cpu size={20} />
              <h2 className="text-sm font-semibold">CPU TEMP</h2>
            </div>
            <div className={`text-3xl font-bold ${!isConnected && 'opacity-50'} text-cyan-200`}>
              {data.cpu_temp.toFixed(1)} <span className="text-lg">°C</span>
            </div>
            <TelemetryChart data={history} dataKey="cpu_temp" color="#22d3ee" unit="°C" />
          </div>

          <div className="bg-gray-950 border border-cyan-900 p-6 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.1)] flex flex-col">
            <div className="flex items-center gap-2 mb-2 text-cyan-500">
              <Network size={20} />
              <h2 className="text-sm font-semibold">NETWORK LOAD</h2>
            </div>
            <div className={`text-3xl font-bold ${!isConnected && 'opacity-50'} text-cyan-200`}>
              {data.network_load} <span className="text-lg">%</span>
            </div>
            <TelemetryChart data={history} dataKey="network_load" color="#a855f7" unit="%" />
          </div>

          <div className="bg-gray-950 border border-cyan-900 p-6 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.1)] flex flex-col">
            <div className="flex items-center gap-2 mb-2 text-cyan-500">
              <HardDrive size={20} />
              <h2 className="text-sm font-semibold">MEMORY USAGE</h2>
            </div>
            <div className={`text-3xl font-bold ${!isConnected && 'opacity-50'} text-cyan-200`}>
              {data.memory_usage.toFixed(2)} <span className="text-lg">GB</span>
            </div>
            <TelemetryChart data={history} dataKey="memory_usage" color="#10b981" unit="GB" />
          </div>
        </div>

        <div className="mt-8 bg-gray-950 border border-cyan-900 p-6 rounded-lg flex items-center justify-between">
          <div className="text-cyan-500 font-semibold">SYSTEM STATUS</div>
          <div className={`px-4 py-1 rounded text-sm font-bold ${
            !isConnected ? 'bg-gray-800 text-gray-500' :
            data.system_status === 'CRITICAL' ? 'bg-red-900 text-red-400 shadow-[0_0_10px_rgba(248,113,113,0.5)] animate-pulse' :
            data.system_status === 'WARNING' ? 'bg-yellow-900 text-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]' :
            'bg-green-900 text-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]'
          }`}>
            {!isConnected ? 'DISCONNECTED' : data.system_status}
          </div>
        </div>
      </div>
    </main>
  );
}