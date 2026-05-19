// frontend/src/app/settings/page.tsx
"use client";

import { Settings, Sliders, ShieldAlert, RefreshCw } from "lucide-react";

export default function SettingsPage() {
  return (
    <main className="p-8 font-mono text-cyan-400">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 border-b border-cyan-900 pb-4">
          <h1 className="text-3xl font-bold tracking-widest text-cyan-300 flex items-center gap-3">
            <Settings />
            SYSTEM_SETTINGS
          </h1>
          <p className="text-sm text-cyan-600 mt-2">CONFIGURATION INTERFACE</p>
        </header>

        <div className="space-y-6">
          {/* アラート設定セクション */}
          <div className="bg-gray-950 border border-cyan-900 p-6 rounded-lg">
            <h2 className="text-lg font-bold text-cyan-300 mb-4 flex items-center gap-2 border-b border-cyan-950 pb-2">
              <ShieldAlert size={18} /> ALERT THRESHOLDS
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-cyan-500">CPU CRITICAL TEMP</span>
                <span className="text-md font-bold text-cyan-200">85.0 °C</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-cyan-500">NETWORK MAX LOAD</span>
                <span className="text-md font-bold text-cyan-200">90 %</span>
              </div>
            </div>
          </div>

          {/* 通信設定セクション */}
          <div className="bg-gray-950 border border-cyan-900 p-6 rounded-lg">
            <h2 className="text-lg font-bold text-cyan-300 mb-4 flex items-center gap-2 border-b border-cyan-950 pb-2">
              <RefreshCw size={18} /> STREAM CONFIG
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-cyan-500">REFRESH INTERVAL</span>
                <span className="text-md font-bold text-cyan-200">500 ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-cyan-500">AUTO-RECONNECT DELAY</span>
                <span className="text-md font-bold text-cyan-200">3000 ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}