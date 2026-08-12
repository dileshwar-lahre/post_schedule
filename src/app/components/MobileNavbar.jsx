'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Core UI Icons
import { FiBell, FiX, FiGrid, FiUsers, FiZap, FiMessageSquare, FiCreditCard, FiSettings, FiUser, FiLogOut, FiPlusCircle, FiInfo, FiAlertTriangle } from 'react-icons/fi';
import { HiMenuAlt3 } from 'react-icons/hi'; 

// Social Media Brand Icons
import { FaInstagram, FaFacebook, FaGoogle, FaLinkedin, FaTwitter, FaYoutube } from 'react-icons/fa';
import { SiThreads } from 'react-icons/si'; 

export default function MobileNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // AI Toggle States
  const [isAiPostOn, setIsAiPostOn] = useState(false);
  const [isAiCommentsOn, setIsAiCommentsOn] = useState(false);
  const [aiWarningType, setAiWarningType] = useState(null); // 'post' or 'comments' ya null
  
  // Scroll lock jab Menu, Channels Modal ya AI Warning Modal open ho
  useEffect(() => {
    if (isMenuOpen || isModalOpen || aiWarningType) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen, isModalOpen, aiWarningType]);

  // Handle More Channels Click
  const handleMoreChannels = () => {
    setIsMenuOpen(false); 
    setTimeout(() => setIsModalOpen(true), 200); 
  };

  // AI Toggle Click Logic
  const handleAiToggle = (type) => {
    if (type === 'post') {
      if (isAiPostOn) setIsAiPostOn(false); // Agar on hai toh direct off kar do
      else setAiWarningType('post'); // Agar off hai toh warning dikhao
    } else if (type === 'comments') {
      if (isAiCommentsOn) setIsAiCommentsOn(false);
      else setAiWarningType('comments');
    }
  };

  // Confirm AI Enable
  const confirmAiEnable = () => {
    if (aiWarningType === 'post') setIsAiPostOn(true);
    if (aiWarningType === 'comments') setIsAiCommentsOn(true);
    setAiWarningType(null); // Popup close
  };

  return (
    <>
      {/* ========================================= */}
      {/* 1. TOP NAVBAR (SAME BG AS MENU)           */}
      {/* ========================================= */}
      <nav className="md:hidden bg-[#0a0a0a] text-white sticky top-0 z-[60] h-[76px] flex justify-between items-center px-6">
        
        {/* Left Side: Hamburger Menu + Logo */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="transition-all duration-300 active:scale-95 p-1 rounded-xl text-gray-300 hover:text-white"
          >
            {isMenuOpen ? <FiX size={32} /> : <HiMenuAlt3 size={32} />}
          </button>

          <Link href="/dashboard" className="flex items-center bg-transparent">
            {/* Logo ko explicitly navbar ke color ke sath blend hone diya hai */}
            <Image 
              src="/images/stonenox_logo.png" 
              alt="Logo" 
              width={46} 
              height={46} 
              className="object-contain invert mix-blend-screen"
            />
          </Link>
        </div>

        {/* Right Side: Notification + Profile */}
        <div className="flex items-center gap-5">
          <button className="relative text-gray-300 hover:text-white transition-colors active:scale-95 p-2">
            <FiBell size={24} />
            <span className="absolute top-1 right-1.5 w-2.5 h-2.5 bg-blue-500 rounded-full border border-[#0a0a0a]"></span>
          </button>

          <button 
            onClick={() => setIsLoggedIn(!isLoggedIn)} 
            className="relative transition-transform active:scale-95"
          >
            {isLoggedIn ? (
              <Image 
                src="/images/default-avatar.png" 
                alt="Profile" 
                width={36} 
                height={36} 
                className="rounded-full border-[1.5px] border-gray-600 object-cover"
              />
            ) : (
              <div className="w-9 h-9 rounded-full border border-gray-700 bg-gray-900 flex items-center justify-center text-gray-300 font-bold hover:border-white transition-colors">
                ?
              </div>
            )}
          </button>
        </div>
      </nav>

      {/* ========================================= */}
      {/* 2. SIDE MENU (DRAWER)                     */}
      {/* ========================================= */}

      {isMenuOpen && (
        <div 
          className="fixed inset-x-0 bottom-0 top-[76px] bg-black/80 z-[40] backdrop-blur-sm transition-opacity"
          onClick={() => setIsMenuOpen(false)} 
        ></div>
      )}

      <div 
        className={`fixed top-[76px] left-0 h-[calc(100vh-76px)] w-3/4 max-w-[320px] bg-[#0a0a0a] shadow-2xl z-[50] transform transition-transform duration-300 ease-out flex flex-col border-r border-gray-900 ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-1 p-5 mt-2 overflow-y-auto pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
          
          <Link href="/profile" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 text-gray-300 hover:text-white hover:bg-gray-900/50 p-3.5 rounded-2xl transition-all">
            <FiUser size={22} className="text-gray-400" />
            <span className="font-semibold text-[17px]">Profile</span>
          </Link>

          <Link href="/dashboard" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 text-gray-300 hover:text-white hover:bg-gray-900/50 p-3.5 rounded-2xl transition-all">
            <FiGrid size={22} className="text-gray-400" />
            <span className="font-semibold text-[17px]">Dashboard</span>
          </Link>

          {/* ================= CONNECT CHANNELS ================= */}
          <span className="text-[11px] text-gray-500 font-bold uppercase tracking-widest mb-2 ml-3 mt-5">
            Connect Channels
          </span>

          <button className="flex items-center justify-between text-gray-300 hover:text-white hover:bg-gray-900/50 p-3.5 rounded-2xl transition-all w-full group">
            <div className="flex items-center gap-4">
              <FaInstagram size={22} className="text-pink-500" />
              <span className="font-semibold text-[17px]">Instagram</span>
            </div>
            <span className="text-[11px] font-bold text-gray-900 bg-gray-200 px-2.5 py-1 rounded-md opacity-80 group-hover:opacity-100 transition-opacity">Connect</span>
          </button>

          <button className="flex items-center justify-between text-gray-300 hover:text-white hover:bg-gray-900/50 p-3.5 rounded-2xl transition-all w-full group">
            <div className="flex items-center gap-4">
              <FaFacebook size={22} className="text-blue-500" />
              <span className="font-semibold text-[17px]">Facebook</span>
            </div>
            <span className="text-[11px] font-bold text-gray-900 bg-gray-200 px-2.5 py-1 rounded-md opacity-80 group-hover:opacity-100 transition-opacity">Connect</span>
          </button>

          <button className="flex items-center justify-between text-gray-300 hover:text-white hover:bg-gray-900/50 p-3.5 rounded-2xl transition-all w-full group">
            <div className="flex items-center gap-4">
              <FaGoogle size={20} className="text-red-500" />
              <span className="font-semibold text-[17px]">Google Biz</span>
            </div>
            <span className="text-[11px] font-bold text-gray-900 bg-gray-200 px-2.5 py-1 rounded-md opacity-80 group-hover:opacity-100 transition-opacity">Connect</span>
          </button>

          <button 
            onClick={handleMoreChannels}
            className="flex items-center gap-4 text-gray-400 hover:text-white hover:bg-gray-900/50 p-3.5 rounded-2xl transition-all mt-1"
          >
            <FiPlusCircle size={22} className="text-gray-500" />
            <span className="font-semibold text-[17px]">More Channels...</span>
          </button>

          {/* ================= TOOLS & SETTINGS ================= */}
          <span className="text-[11px] text-gray-500 font-bold uppercase tracking-widest mb-2 ml-3 mt-5">
            Tools & Settings
          </span>

          {/* AI CRM Redirecting to subdomain */}
          <a href="https://crm.stonenox.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-white hover:bg-gray-900/50 p-3.5 rounded-2xl transition-all">
            <FiUsers size={22} className="text-gray-400" />
            <span className="font-semibold text-[17px]">AI CRM <span className="text-[10px] bg-gray-800 px-2 py-0.5 rounded ml-2">External</span></span>
          </a>

          <Link href="/billing" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 text-gray-300 hover:text-white hover:bg-gray-900/50 p-3.5 rounded-2xl transition-all">
            <FiCreditCard size={22} className="text-gray-400" />
            <span className="font-semibold text-[17px]">Billing</span>
          </Link>

          {/* ====== AI POST WITH TOGGLE ====== */}
          <div className="flex items-center justify-between text-gray-300 hover:bg-gray-900/50 p-3.5 rounded-2xl transition-all w-full">
            <div className="flex items-center gap-4">
              <FiZap size={22} className={isAiPostOn ? "text-yellow-400" : "text-gray-400"} />
              <span className={`font-semibold text-[17px] ${isAiPostOn ? "text-white" : ""}`}>AI Post</span>
            </div>
            {/* Toggle Switch */}
            <button 
              onClick={() => handleAiToggle('post')}
              className={`w-11 h-6 rounded-full flex items-center p-1 transition-colors duration-300 ease-in-out ${isAiPostOn ? 'bg-blue-500' : 'bg-gray-700'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${isAiPostOn ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>

          {/* ====== AI COMMENTS WITH TOGGLE ====== */}
          <div className="flex items-center justify-between text-gray-300 hover:bg-gray-900/50 p-3.5 rounded-2xl transition-all w-full">
            <div className="flex items-center gap-4">
              <FiMessageSquare size={22} className={isAiCommentsOn ? "text-green-400" : "text-gray-400"} />
              <span className={`font-semibold text-[17px] ${isAiCommentsOn ? "text-white" : ""}`}>AI Comments</span>
            </div>
            {/* Toggle Switch */}
            <button 
              onClick={() => handleAiToggle('comments')}
              className={`w-11 h-6 rounded-full flex items-center p-1 transition-colors duration-300 ease-in-out ${isAiCommentsOn ? 'bg-blue-500' : 'bg-gray-700'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${isAiCommentsOn ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <Link href="/settings" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 text-gray-300 hover:text-white hover:bg-gray-900/50 p-3.5 rounded-2xl transition-all">
            <FiSettings size={22} className="text-gray-400" />
            <span className="font-semibold text-[17px]">Settings</span>
          </Link>

          <button onClick={() => { setIsMenuOpen(false); console.log("Logging out..."); }} className="flex items-center gap-4 text-gray-400 hover:text-red-400 hover:bg-red-950/30 p-3.5 rounded-2xl transition-all mt-4 border-t border-gray-900/50">
            <FiLogOut size={22} />
            <span className="font-semibold text-[17px]">Logout</span>
          </button>
          
        </div>
      </div>

      {/* ========================================= */}
      {/* 3. AI WARNING MODAL POPUP                 */}
      {/* ========================================= */}
      {aiWarningType && (
        <div className="fixed inset-0 bg-black/80 z-[120] flex items-center justify-center p-5 backdrop-blur-sm transition-opacity">
          <div className="bg-[#0a0a0a] border border-gray-800 rounded-3xl w-full max-w-sm p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            
            <div className="w-14 h-14 bg-yellow-500/10 rounded-full flex items-center justify-center mb-4 border border-yellow-500/20">
              <FiAlertTriangle size={28} className="text-yellow-500" />
            </div>

            <h3 className="text-xl font-extrabold text-white mb-2">Enable AI Feature</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              You are choosing to enable an automated AI feature. <strong className="text-gray-200">Please note:</strong> AI can sometimes make mistakes. By proceeding, you agree that Stonenox is <span className="text-red-400">not responsible</span> for any errors, inappropriate replies, or actions generated by the AI on your behalf.
            </p>

            <div className="flex gap-3">
              <button 
                onClick={() => setAiWarningType(null)}
                className="flex-1 py-3 px-4 rounded-xl text-white font-semibold bg-gray-800 hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmAiEnable}
                className="flex-1 py-3 px-4 rounded-xl text-white font-semibold bg-blue-600 hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20"
              >
                Yes, Turn On
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ========================================= */}
      {/* 4. MODAL POPUP FOR MORE CHANNELS          */}
      {/* ========================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-sm transition-opacity">
          <div className="bg-[#0a0a0a] border border-gray-800 rounded-3xl w-full max-w-md p-6 relative shadow-2xl animate-in zoom-in-95 duration-200">
            
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white bg-gray-900 hover:bg-gray-800 p-2 rounded-full transition-all"
            >
              <FiX size={24} />
            </button>

            <h3 className="text-2xl font-extrabold text-white mb-1">Connect Platforms</h3>
            <p className="text-gray-400 text-sm">Link your accounts to Stonenox workspace.</p>
            
            <div className="mt-4 mb-5 p-3.5 bg-gray-900/40 rounded-2xl border border-gray-800/60 flex items-start gap-3">
              <FiInfo size={18} className="text-blue-400 mt-0.5 shrink-0" />
              <p className="text-xs text-gray-400 leading-relaxed">
                <strong className="text-gray-300 font-semibold">Why connect?</strong> Connecting allows Stonenox to securely auto-schedule posts, fetch analytics, and auto-reply to comments on your behalf.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center gap-3 bg-gray-900/50 hover:bg-gray-800 border border-gray-800 hover:border-gray-600 p-3 rounded-2xl transition-all group">
                <div className="p-2 bg-pink-500/10 rounded-xl group-hover:scale-110 transition-transform"><FaInstagram size={22} className="text-pink-500" /></div>
                <span className="font-semibold text-gray-200 text-sm">Instagram</span>
              </button>
              <button className="flex items-center gap-3 bg-gray-900/50 hover:bg-gray-800 border border-gray-800 hover:border-gray-600 p-3 rounded-2xl transition-all group">
                <div className="p-2 bg-blue-500/10 rounded-xl group-hover:scale-110 transition-transform"><FaFacebook size={22} className="text-blue-500" /></div>
                <span className="font-semibold text-gray-200 text-sm">Facebook</span>
              </button>
              <button className="flex items-center gap-3 bg-gray-900/50 hover:bg-gray-800 border border-gray-800 hover:border-gray-600 p-3 rounded-2xl transition-all group">
                <div className="p-2 bg-blue-400/10 rounded-xl group-hover:scale-110 transition-transform"><FaLinkedin size={22} className="text-blue-400" /></div>
                <span className="font-semibold text-gray-200 text-sm">LinkedIn</span>
              </button>
              <button className="flex items-center gap-3 bg-gray-900/50 hover:bg-gray-800 border border-gray-800 hover:border-gray-600 p-3 rounded-2xl transition-all group">
                <div className="p-2 bg-gray-300/10 rounded-xl group-hover:scale-110 transition-transform"><FaTwitter size={22} className="text-gray-300" /></div>
                <span className="font-semibold text-gray-200 text-sm">X (Twitter)</span>
              </button>
              <button className="flex items-center gap-3 bg-gray-900/50 hover:bg-gray-800 border border-gray-800 hover:border-gray-600 p-3 rounded-2xl transition-all group">
                <div className="p-2 bg-red-500/10 rounded-xl group-hover:scale-110 transition-transform"><FaYoutube size={22} className="text-red-500" /></div>
                <span className="font-semibold text-gray-200 text-sm">YouTube</span>
              </button>
              <button className="flex items-center gap-3 bg-gray-900/50 hover:bg-gray-800 border border-gray-800 hover:border-gray-600 p-3 rounded-2xl transition-all group">
                <div className="p-2 bg-gray-100/10 rounded-xl group-hover:scale-110 transition-transform"><SiThreads size={22} className="text-white" /></div>
                <span className="font-semibold text-gray-200 text-sm">Threads</span>
              </button>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-800/80 flex justify-center items-center gap-3 text-[10px] text-gray-500 font-medium">
              <Link href="/terms" className="hover:text-gray-300 transition-colors">Terms & Conditions</Link>
              <span>•</span>
              <Link href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            </div>

          </div>
        </div>
      )}
    </>
  );
}