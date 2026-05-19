// frontend/src/components/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Settings, Terminal } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "DASHBOARD", href: "/", icon: LayoutDashboard },
    { name: "SETTINGS", href: "/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-gray-950 border-r border-cyan-900 flex flex-col justify-between p-4 font-mono">
      <div>
        <div className="flex items-center gap-2 mb-8 px-2">
          <Terminal className="text-cyan-400 animate-pulse" />
          <span className="text-lg font-bold tracking-widest text-cyan-300">NEXUS_SYS</span>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded border transition-all duration-200 ${
                  isActive
                    ? "bg-cyan-950/50 border-cyan-400 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                    : "border-transparent text-cyan-600 hover:text-cyan-400 hover:bg-gray-900"
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-semibold tracking-wider">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      
      <div className="text-xs text-cyan-800 border-t border-cyan-950 pt-4 px-2">
        CORE_VER: 1.0.4<br />
        SECURE_CONNECTION
      </div>
    </aside>
  );
}