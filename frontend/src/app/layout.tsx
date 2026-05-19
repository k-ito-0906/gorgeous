// frontend/src/app/layout.tsx
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NEXUS_BOARD_UI",
  description: "Cyberpunk Real-time Telemetry Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className="bg-black">
      <body className={`${geistMono.variable} antialiased min-h-screen flex bg-black`}>
        {/* 全ページ共通のサイドバー */}
        <Sidebar />
        
        {/* メインコンテンツエリア */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </body>
    </html>
  );
}