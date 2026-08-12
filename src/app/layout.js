'use client';

import { useState } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MobileNavbar from "./components/MobileNavbar";
import MobileBottomNavbar from "./components/MobileBottomNavbar"; // Mobile Bottom Navbar Import kar liya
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
  // Sidebar collapsed state ko yahan control karenge taaki main content auto-adjust ho
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white font-sans selection:bg-blue-600 selection:text-white">
        
        {/* Mobile Top Navbar sirf choti screens (phones) par dikhega */}
        <MobileNavbar />

        {/* Main App Container */}
        <div className="flex flex-1 min-h-screen relative overflow-x-hidden">
          
          {/* Desktop Sidebar ko state pass ki */}
          <DesktopSidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

          {/* Main Content Area - Auto margin based on sidebar state + mobile ke liye bottom padding */}
          <main 
            className={`flex-1 min-w-0 overflow-y-auto p-4 md:p-8 lg:p-10 pb-24 md:pb-10 transition-all duration-300 bg-[#0a0a0a] ${
              isCollapsed ? 'md:ml-[88px]' : 'md:ml-[280px]'
            }`}
          >
            {children}
          </main>
          
        </div>

        {/* Mobile Bottom Navbar - Yeh sirf phones par bottom mein fixed rahega */}
        <MobileBottomNavbar />
        
      </body>
    </html>
  );
}