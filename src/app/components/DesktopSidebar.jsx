'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Icons
import { FiGrid, FiUsers, FiZap, FiMessageSquare, FiCreditCard, FiSettings, FiUser, FiLogOut, FiPlusCircle, FiInfo, FiAlertTriangle, FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { FaInstagram, FaFacebook, FaGoogle, FaLinkedin, FaTwitter, FaYoutube } from 'react-icons/fa';
import { SiThreads } from 'react-icons/si'; 

export default function DesktopSidebar({ isCollapsed, setIsCollapsed }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAiPostOn, setIsAiPostOn] = useState(false);
  const [isAiCommentsOn, setIsAiCommentsOn] = useState(false);
  const [aiWarningType, setAiWarningType] = useState(null); 

  const handleAiToggle = (type) => {
    if (type === 'post') {
      if (isAiPostOn) setIsAiPostOn(false);
      else setAiWarningType('post');
    } else if (type === 'comments') {
      if (isAiCommentsOn) setIsAiCommentsOn(false);
      else setAiWarningType('comments');
    }
  };

  const confirmAiEnable = () => {
    if (aiWarningType === 'post') setIsAiPostOn(true);
    if (aiWarningType === 'comments') setIsAiCommentsOn(true);
    setAiWarningType(null);
  };

  return (
    <>
      <aside 
        className={`hidden md:flex flex-col h-screen fixed left-0 top-0 bg-[#0a0a0a] transition-all duration-300 ease-in-out z-40 shrink-0 ${
          isCollapsed ? 'w-[88px]' : 'w-[280px]'
        }`}
      >
        {/* Header: Logo & Collapse Button */}
        <div className={`flex items-center h-[76px] px-5 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          <Link href="/dashboard" className="flex items-center gap-2" title="Stonenox Dashboard">
            <Image 
              src="/images/stonenox_logo.png" 
              alt="Logo" 
              width={isCollapsed ? 36 : 42} 
              height={isCollapsed ? 36 : 42} 
              className="object-contain invert mix-blend-screen transition-all duration-300"
            />
            {!isCollapsed && (
              <span className="font-extrabold text-[22px] tracking-wide text-white font-sans">
                stonenox
              </span>
            )}
          </Link>

          {!isCollapsed && (
            <button 
              onClick={() => setIsCollapsed(true)}
              className="text-gray-500 hover:text-white transition-colors hover:bg-gray-900/50 p-1.5 rounded-lg"
              title="Minimize Sidebar"
            >
              <FiChevronLeft size={22} />
            </button>
          )}
        </div>

        {isCollapsed && (
          <div className="flex justify-center mt-2">
            <button 
              onClick={() => setIsCollapsed(false)}
              className="text-gray-500 hover:text-white transition-colors hover:bg-gray-900/50 p-1.5 rounded-lg"
              title="Expand Sidebar"
            >
              <FiChevronRight size={22} />
            </button>
          </div>
        )}

        {/* Navigation Links */}
        <div className={`flex flex-col gap-1 mt-2 overflow-y-auto pb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] ${isCollapsed ? 'px-3' : 'px-4'}`}>
          
          {!isCollapsed && (
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 ml-3">
              Main Menu
            </span>
          )}

          <Link href="/profile" title="Profile" className={`flex items-center text-gray-400 hover:text-white hover:bg-gray-900/50 transition-all rounded-2xl group ${isCollapsed ? 'justify-center p-3.5' : 'p-3 gap-3'}`}>
            <FiUser size={isCollapsed ? 24 : 20} className="group-hover:text-blue-500 transition-colors" />
            {!isCollapsed && <span className="font-medium text-[15px]">Profile</span>}
          </Link>

          <Link href="/dashboard" title="Dashboard" className={`flex items-center text-gray-400 hover:text-white hover:bg-gray-900/50 transition-all rounded-2xl group ${isCollapsed ? 'justify-center p-3.5' : 'p-3 gap-3'}`}>
            <FiGrid size={isCollapsed ? 24 : 20} className="group-hover:text-blue-500 transition-colors" />
            {!isCollapsed && <span className="font-medium text-[15px]">Dashboard</span>}
          </Link>

          {/* Connect Channels Section */}
          {!isCollapsed && (
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 ml-3 mt-4">
              Connect Channels
            </span>
          )}

          <button title="Connect Instagram" className={`flex items-center text-gray-400 hover:text-white hover:bg-gray-900/50 transition-all rounded-2xl group ${isCollapsed ? 'justify-center p-3.5' : 'p-3 justify-between'}`}>
            <div className="flex items-center gap-3">
              <FaInstagram size={isCollapsed ? 24 : 20} className="text-pink-500" />
              {!isCollapsed && <span className="font-medium text-[15px]">Instagram</span>}
            </div>
            {!isCollapsed && <span className="text-[10px] font-bold text-gray-900 bg-gray-200 px-2 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">Connect</span>}
          </button>

          <button title="Connect Facebook" className={`flex items-center text-gray-400 hover:text-white hover:bg-gray-900/50 transition-all rounded-2xl group ${isCollapsed ? 'justify-center p-3.5' : 'p-3 justify-between'}`}>
            <div className="flex items-center gap-3">
              <FaFacebook size={isCollapsed ? 24 : 20} className="text-blue-500" />
              {!isCollapsed && <span className="font-medium text-[15px]">Facebook</span>}
            </div>
            {!isCollapsed && <span className="text-[10px] font-bold text-gray-900 bg-gray-200 px-2 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">Connect</span>}
          </button>

          <button title="Connect Google Business" className={`flex items-center text-gray-400 hover:text-white hover:bg-gray-900/50 transition-all rounded-2xl group ${isCollapsed ? 'justify-center p-3.5' : 'p-3 justify-between'}`}>
            <div className="flex items-center gap-3">
              <FaGoogle size={isCollapsed ? 24 : 18} className="text-red-500" />
              {!isCollapsed && <span className="font-medium text-[15px]">Google Biz</span>}
            </div>
            {!isCollapsed && <span className="text-[10px] font-bold text-gray-900 bg-gray-200 px-2 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">Connect</span>}
          </button>

          <button onClick={() => setIsModalOpen(true)} title="More Channels" className={`flex items-center text-gray-400 hover:text-white hover:bg-gray-900/50 transition-all rounded-2xl group ${isCollapsed ? 'justify-center p-3.5 mt-1' : 'p-3 gap-3'}`}>
            <FiPlusCircle size={isCollapsed ? 24 : 20} className="text-gray-500 group-hover:text-blue-500 transition-colors" />
            {!isCollapsed && <span className="font-medium text-[15px]">More Channels...</span>}
          </button>

          {/* Tools & Settings Section */}
          {!isCollapsed && (
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 ml-3 mt-4">
              Tools & Settings
            </span>
          )}

          <a href="https://crm.stonenox.com" target="_blank" rel="noopener noreferrer" title="AI CRM (External)" className={`flex items-center text-gray-400 hover:text-white hover:bg-gray-900/50 transition-all rounded-2xl group ${isCollapsed ? 'justify-center p-3.5' : 'p-3 gap-3'}`}>
            <FiUsers size={isCollapsed ? 24 : 20} className="group-hover:text-blue-500 transition-colors" />
            {!isCollapsed && <span className="font-medium text-[15px]">AI CRM <span className="text-[9px] bg-gray-800 px-1.5 py-0.5 rounded ml-2">External</span></span>}
          </a>

          <Link href="/billing" title="Billing" className={`flex items-center text-gray-400 hover:text-white hover:bg-gray-900/50 transition-all rounded-2xl group ${isCollapsed ? 'justify-center p-3.5' : 'p-3 gap-3'}`}>
            <FiCreditCard size={isCollapsed ? 24 : 20} className="group-hover:text-blue-500 transition-colors" />
            {!isCollapsed && <span className="font-medium text-[15px]">Billing</span>}
          </Link>

          {/* AI Post Toggle */}
          <div title="Toggle AI Post" className={`flex items-center text-gray-400 hover:bg-gray-900/50 transition-all rounded-2xl cursor-pointer ${isCollapsed ? 'justify-center p-3.5' : 'p-3 justify-between'}`} onClick={() => handleAiToggle('post')}>
            <div className="flex items-center gap-3">
              <FiZap size={isCollapsed ? 24 : 20} className={isAiPostOn ? "text-yellow-400" : "group-hover:text-white"} />
              {!isCollapsed && <span className={`font-medium text-[15px] ${isAiPostOn ? "text-white" : ""}`}>AI Post</span>}
            </div>
            {!isCollapsed && (
              <div className={`w-9 h-5 rounded-full flex items-center p-1 transition-colors duration-300 ${isAiPostOn ? 'bg-blue-500' : 'bg-gray-700'}`}>
                <div className={`w-3.5 h-3.5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isAiPostOn ? 'translate-x-4' : 'translate-x-0'}`}></div>
              </div>
            )}
          </div>

          {/* AI Comments Toggle */}
          <div title="Toggle AI Comments" className={`flex items-center text-gray-400 hover:bg-gray-900/50 transition-all rounded-2xl cursor-pointer ${isCollapsed ? 'justify-center p-3.5' : 'p-3 justify-between'}`} onClick={() => handleAiToggle('comments')}>
            <div className="flex items-center gap-3">
              <FiMessageSquare size={isCollapsed ? 24 : 20} className={isAiCommentsOn ? "text-green-400" : "group-hover:text-white"} />
              {!isCollapsed && <span className={`font-medium text-[15px] ${isAiCommentsOn ? "text-white" : ""}`}>AI Comments</span>}
            </div>
            {!isCollapsed && (
              <div className={`w-9 h-5 rounded-full flex items-center p-1 transition-colors duration-300 ${isAiCommentsOn ? 'bg-blue-500' : 'bg-gray-700'}`}>
                <div className={`w-3.5 h-3.5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isAiCommentsOn ? 'translate-x-4' : 'translate-x-0'}`}></div>
              </div>
            )}
          </div>

          <Link href="/settings" title="Settings" className={`flex items-center text-gray-400 hover:text-white hover:bg-gray-900/50 transition-all rounded-2xl group ${isCollapsed ? 'justify-center p-3.5' : 'p-3 gap-3'}`}>
            <FiSettings size={isCollapsed ? 24 : 20} className="group-hover:text-blue-500 transition-colors" />
            {!isCollapsed && <span className="font-medium text-[15px]">Settings</span>}
          </Link>
        </div>

        {/* Footer: Logout */}
        <div className="mt-auto p-4 mb-2">
          <button 
            title="Logout"
            onClick={() => console.log("Logging out...")} 
            className={`flex items-center text-gray-400 hover:text-red-400 hover:bg-red-950/30 transition-all rounded-2xl w-full ${isCollapsed ? 'justify-center p-3.5' : 'p-3 gap-3'}`}
          >
            <FiLogOut size={isCollapsed ? 24 : 20} />
            {!isCollapsed && <span className="font-medium text-[15px]">Logout</span>}
          </button>
        </div>
      </aside>

      {/* AI Warning Modal */}
      {aiWarningType && (
        <div className="fixed inset-0 bg-black/80 z-[120] flex items-center justify-center p-5 backdrop-blur-sm transition-opacity">
          <div className="bg-[#0a0a0a] border border-gray-800 rounded-3xl w-full max-w-sm p-6 shadow-2xl">
            <div className="w-14 h-14 bg-yellow-500/10 rounded-full flex items-center justify-center mb-4 border border-yellow-500/20">
              <FiAlertTriangle size={28} className="text-yellow-500" />
            </div>
            <h3 className="text-xl font-extrabold text-white mb-2">Enable AI Feature</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              You are choosing to enable an automated AI feature. <strong className="text-gray-200">Please note:</strong> AI can sometimes make mistakes. By proceeding, you agree that Stonenox is <span className="text-red-400">not responsible</span> for any errors generated.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setAiWarningType(null)} className="flex-1 py-3 px-4 rounded-xl text-white font-semibold bg-gray-800 hover:bg-gray-700 transition-colors">Cancel</button>
              <button onClick={confirmAiEnable} className="flex-1 py-3 px-4 rounded-xl text-white font-semibold bg-blue-600 hover:bg-blue-500 transition-colors shadow-lg">Yes, Turn On</button>
            </div>
          </div>
        </div>
      )}

      {/* More Channels Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-sm transition-opacity">
          <div className="bg-[#0a0a0a] border border-gray-800 rounded-3xl w-full max-w-md p-6 relative shadow-2xl">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white bg-gray-900 hover:bg-gray-800 p-2 rounded-full transition-all">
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