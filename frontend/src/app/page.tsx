"use client";

import { useEffect, useState } from "react";
import { Activity, Cpu, Network, HardDrive } from "lucide-react";

export default function Home() {
  const [data, setData] = useState({
    cpu_temp: 0,
    network_load: 0,
    memory_usage: 0,
    system_status: "CONNECTING..."
  });

  useEffect(() => {
    // FastAPIのWebSocketサーバーに接続
    const ws = new WebSocket("ws://127.0.0.1:8000/ws/telemetry");

    ws.onmessage = (event) => {
      const parsedData = JSON.parse(event.data);
      setData(parsedData);
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <main className="min-h-screen bg-black text-cyan-400 p-8 font-mono">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 border-b border-cyan-900 pb-4">
          <h1 className="text-3xl font-bold tracking-widest text-cyan-300 flex items-center gap-3">
            <Activity className="animate-pulse" />
            NEXUS_BOARD_UI
          </h1>
          <p className="text-sm text-cyan-600 mt-2">REAL-TIME TELEMETRY STREAM</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* CPU Temperature */}
          <div className="bg-gray-950 border border-cyan-900 p-6 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.1)]">
            <div className="flex items-center gap-2 mb-4 text-cyan-500">
              <Cpu size={20} />
              <h2 className="text-sm font-semibold">CPU TEMP</h2>
            </div>
            <div className="text-4xl font-bold text-cyan-200">
              {data.cpu_temp.toFixed(1)} <span className="text-xl">°C</span>
            </div>
          </div>

          {/* Network Load */}
          <div className="bg-gray-950 border border-cyan-900 p-6 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.1)]">
            <div className="flex items-center gap-2 mb-4 text-cyan-500">
              <Network size={20} />
              <h2 className="text-sm font-semibold">NETWORK LOAD</h2>
            </div>
            <div className="text-4xl font-bold text-cyan-200">
              {data.network_load} <span className="text-xl">%</span>
            </div>
          </div>

          {/* Memory Usage */}
          <div className="bg-gray-950 border border-cyan-900 p-6 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.1)]">
            <div className="flex items-center gap-2 mb-4 text-cyan-500">
              <HardDrive size={20} />
              <h2 className="text-sm font-semibold">MEMORY USAGE</h2>
            </div>
            <div className="text-4xl font-bold text-cyan-200">
              {data.memory_usage.toFixed(2)} <span className="text-xl">GB</span>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="mt-8 bg-gray-950 border border-cyan-900 p-6 rounded-lg flex items-center justify-between">
          <div className="text-cyan-500 font-semibold">SYSTEM STATUS</div>
          <div className={`px-4 py-1 rounded text-sm font-bold animate-pulse ${
            data.system_status === 'CRITICAL' ? 'bg-red-900 text-red-400 shadow-[0_0_10px_rgba(248,113,113,0.5)]' :
            data.system_status === 'WARNING' ? 'bg-yellow-900 text-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]' :
            'bg-green-900 text-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]'
          }`}>
            {data.system_status}
          </div>
        </div>
      </div>
    </main>
  );
}