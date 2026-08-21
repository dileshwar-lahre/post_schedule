'use client';

import { useState } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MobileNavbar from "./components/MobileNavbar";
import MobileBottomNavbar from "./components/MobileBottomNavbar";
import DesktopSidebar from "./components/DesktopSidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  // Sidebar collapsed state
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
     <head>
  <title>Stonenox - Social Media Management & Post Scheduling Tool</title>
  <meta name="description" content="Connect your social accounts, schedule posts effortlessly, and manage your brand growth with Stonenox's all-in-one social media management dashboard." />
  
  {/* Favicon Fix */}
  <link rel="icon" href="/stonenox.ico" sizes="any" />
  <link rel="shortcut icon" href="/stonenox.ico" />
  <link rel="apple-touch-icon" href="/stonenox.ico" />

  <meta name="google-site-verification" content="googled81842e8df521027" />
</head>
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white font-sans selection:bg-orange-600 selection:text-white">
        
        {/* Mobile Top Navbar */}
        <MobileNavbar />

        {/* Main App Container */}
        <div className="flex flex-1 min-h-screen relative overflow-x-hidden">
          
          {/* Desktop Sidebar with state passed */}
          <DesktopSidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

          {/* Main Content Area - Auto margin based on sidebar state */}
          <main 
            className={`flex-1 min-w-0 overflow-y-auto p-4 md:p-8 lg:p-10 pb-24 md:pb-10 transition-all duration-300 bg-[#0a0a0a] ${
              isCollapsed ? 'md:ml-[88px]' : 'md:ml-[280px]'
            }`}
          >
            {children}
          </main>
          
        </div>

        {/* Mobile Bottom Navbar */}
        <MobileBottomNavbar />
        
      </body>
    </html>
  );
}