"use client";

import React, { useState, useMemo } from "react";
import { 
  FiLayers, 
  FiCalendar, 
  FiClock, 
  FiPlus, 
  FiInstagram, 
  FiFacebook, 
  FiX, 
  FiGlobe,
  FiZap,
  FiLoader,
  FiCpu,
  FiRefreshCw,
  FiSearch,
  FiTrash2,
  FiFolder,
  FiCheckCircle,
  FiImage
} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

export default function UltimatePremiumScheduler() {
  // 🎛️ Navigation & Base States
  const [activeTab, setActiveTab] = useState("queue"); 
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  
  // 🔍 Filters & Bulk Selection
  const [searchQuery, setSearchQuery] = useState("");
  const [platformFilter, setPlatformFilter] = useState("all"); 
  const [selectedPostIds, setSelectedPostIds] = useState([]); 

  // 🧠 Stonenox AI Engine System States
  const [isAiModeOn, setIsAiModeOn] = useState(false); 
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [businessNiche, setBusinessNiche] = useState("");
  const [regeneratingId, setRegeneratingId] = useState(null); 
  
  // ⚡ Sandbox Visual Test States
  const [imagePrompt, setImagePrompt] = useState("");
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [imageLoading, setImageLoading] = useState(false);

  // 🔌 Connection Channels Setup
  const [fbConnected] = useState(true);
  const [instaConnected] = useState(true);
  const [googleConnected] = useState(false);

  // 📝 Form Payload Manual States
  const [caption, setCaption] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [isDraftCheck, setIsDraftCheck] = useState(false);

  // 🗄️ Core Memory Streams Global State Map
  const [posts, setPosts] = useState([
    {
      id: "mock_1",
      caption: "Stonenox digital web systems driving high-performance organic SEO campaigns for local commercial hubs in Chhattisgarh! 🚀 #StonenoxCore",
      platforms: ["instagram", "facebook"],
      date: "2026-06-16",
      time: "11:30 AM",
      status: "queue",
      isAi: false,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: "mock_2",
      caption: "Draft Architecture Blueprint: Advanced localized schema configurations for multi-branch clinics.",
      platforms: ["google_business"],
      date: "2026-06-19",
      time: "04:15 PM",
      status: "drafts",
      isAi: false,
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: "mock_3",
      caption: "🤖 [Stonenox AI] Automate your fitness brand layouts to lock consistent daily reach indices.",
      platforms: ["instagram"],
      date: "2026-06-17",
      time: "09:00 AM",
      status: "approvals",
      isAi: true,
      nicheRef: "Gym",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&auto=format&fit=crop&q=60"
    }
  ]);

  const togglePlatform = (platform) => {
    if (selectedPlatforms.includes(platform)) {
      setSelectedPlatforms(selectedPlatforms.filter(p => p !== platform));
    } else {
      setSelectedPlatforms([...selectedPlatforms, platform]);
    }
  };

  // 🎨 Flux Portrait Sandbox Generator
  const handleGenerateSandboxImage = (e) => {
    e.preventDefault();
    if (!imagePrompt.trim()) return alert("Bhai, pehle prompt dalo!");

    setImageLoading(true);
    const cleanPrompt = encodeURIComponent(imagePrompt.trim());
    const randomSeed = Math.floor(Math.random() * 100000);
    const portraitUrl = `https://image.pollinations.ai/p/${cleanPrompt}?width=1080&height=1350&model=flux&seed=${randomSeed}`;
    setGeneratedUrl(portraitUrl);
  };

  // 🧠 AI 3-Day Blast Pipeline
  const trigger3DayAiPipeline = (e) => {
    e.preventDefault();
    if (!businessNiche) return alert("Bhai, pehle niche type karo!");
    
    setIsAiGenerating(true);
    setTimeout(() => {
      const today = new Date();
      const generatedAiNodes = [];
      for (let i = 1; i <= 3; i++) {
        const targetDate = new Date(today);
        targetDate.setDate(today.getDate() + i);
        const formattedDate = targetDate.toISOString().split("T")[0];
        generatedAiNodes.push({
          id: `ai_node_${Date.now()}_${i}`,
          caption: `🤖 [Stonenox AI] Automatic high-impact post optimized for ${businessNiche}! #StonenoxAI #${businessNiche}`,
          platforms: ["instagram", "facebook", "google_business"],
          date: formattedDate,
          time: `09:${15 * i} AM`,
          status: "approvals", 
          isAi: true,
          nicheRef: businessNiche, 
          image: generatedUrl || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=60"
        });
      }
      setPosts([...generatedAiNodes, ...posts]);
      setIsAiGenerating(false);
      setBusinessNiche("");
      setActiveTab("approvals"); 
    }, 1500);
  };

  const handleRegeneratePost = (postId, niche) => {
    setRegeneratingId(postId);
    setTimeout(() => {
      const randomCaption = `🤖 [Stonenox AI v0.1] Refreshed automated strategy statement fine-tuned for ${niche || "business"} audience. ✨`;
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, caption: randomCaption } : p));
      setRegeneratingId(null);
    }, 1000);
  };

  const handleManualPostSubmit = (e) => {
    e.preventDefault();
    if (!caption || selectedPlatforms.length === 0 || !scheduleDate || !scheduleTime) {
      return alert("Bhai saari fields set karo pehle!");
    }
    const newManualPost = {
      id: Date.now(),
      caption,
      platforms: selectedPlatforms,
      date: scheduleDate,
      time: scheduleTime,
      status: isDraftCheck ? "drafts" : "queue",
      isAi: false,
      image: generatedUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=60"
    };
    setPosts([newManualPost, ...posts]);
    setIsPostModalOpen(false);
    setCaption("");
    setSelectedPlatforms([]);
  };

  const approvePostNode = (postId) => setPosts(posts.map(p => p.id === postId ? { ...p, status: "queue" } : p));
  const rejectPostNode = (postId) => setPosts(posts.filter(p => p.id !== postId));

  const handleSelectPost = (postId) => {
    setSelectedPostIds(selectedPostIds.includes(postId) ? selectedPostIds.filter(id => id !== postId) : [...selectedPostIds, postId]);
  };

  const handleSelectAllOnCurrentTab = (filteredList) => {
    setSelectedPostIds(selectedPostIds.length === filteredList.length ? [] : filteredList.map(p => p.id));
  };

  const executeBulkStatusChange = (newStatus) => {
    setPosts(posts.map(p => selectedPostIds.includes(p.id) ? { ...p, status: newStatus } : p));
    setSelectedPostIds([]); 
  };

  const executeBulkDelete = () => {
    setPosts(posts.filter(p => !selectedPostIds.includes(p.id)));
    setSelectedPostIds([]);
  };

  const queuedCount = posts.filter(p => p.status === "queue").length;
  const draftsCount = posts.filter(p => p.status === "drafts").length;
  const approvalsCount = posts.filter(p => p.status === "approvals").length;
  const sentCount = posts.filter(p => p.status === "sent").length;

  const processedFilteredViewList = useMemo(() => {
    return posts.filter(p => {
      return p.status === activeTab && 
             p.caption.toLowerCase().includes(searchQuery.toLowerCase()) && 
             (platformFilter === "all" || p.platforms.includes(platformFilter));
    });
  }, [posts, activeTab, searchQuery, platformFilter]);

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 pb-16 pt-2 md:pt-4">
      
      {/* 🔝 MAIN NAVIGATION TOP BAR */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#121212] border border-neutral-800/80 p-6 rounded-3xl shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white shrink-0 shadow-inner">
            <FiLayers size={22} />
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold text-white">All Channels Pipeline</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className={`w-2.5 h-2.5 rounded-full ${fbConnected ? "bg-emerald-400" : "bg-neutral-700"}`} title="Facebook" />
              <span className={`w-2.5 h-2.5 rounded-full ${instaConnected ? "bg-pink-400" : "bg-neutral-700"}`} title="Instagram" />
              <span className={`w-2.5 h-2.5 rounded-full ${googleConnected ? "bg-blue-400" : "bg-neutral-700"}`} title="Google Business" />
              <span className="text-xs text-neutral-400 ml-1 font-medium">Active Sync Matrix</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex bg-neutral-900 p-1.5 rounded-2xl border border-neutral-800">
            <button type="button" className="px-4 py-2 rounded-xl text-xs font-bold bg-neutral-800 text-white shadow">List</button>
            <button type="button" className="px-4 py-2 rounded-xl text-xs font-bold text-neutral-400 hover:text-white transition-colors">Calendar</button>
          </div>
          <button type="button" onClick={() => setIsPostModalOpen(true)} className="h-11 px-6 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20 active:scale-[0.98] cursor-pointer">
            <FiPlus size={16} /> New Post
          </button>
        </div>
      </div>

      {/* 🧠 PREMIUM AI CONTROL STRIP */}
      <div className="bg-[#121212] border border-neutral-800/80 p-6 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <span className="p-3.5 rounded-2xl bg-neutral-900 text-indigo-400 border border-neutral-800 flex items-center justify-center shadow-inner">
            <FiCpu size={22} className={isAiGenerating ? "animate-spin" : ""} />
          </span>
          <div>
            <p className="text-base font-bold text-white tracking-wide">Stonenox AI Autopilot</p>
            <p className="text-xs text-neutral-400 mt-0.5">Automated visual loops generation & content scheduling engine.</p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          <span className="text-xs font-bold text-neutral-400 uppercase font-mono">Autopilot:</span>
          <button 
            type="button" 
            onClick={() => setIsAiModeOn(!isAiModeOn)} 
            className={`w-12 h-7 rounded-full p-1 transition-all focus:outline-none flex items-center shrink-0 cursor-pointer ${isAiModeOn ? "bg-blue-600" : "bg-neutral-800"}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white shadow-md transition-all ${isAiModeOn ? "translate-x-5" : "translate-x-0"}`} />
          </button>
        </div>
      </div>

      {/* 🚨 DOWN DRAWER SLIDER: AI CONFIGURATION PANEL 🚨 */}
      {isAiModeOn && (
        <div className="bg-[#121212] border border-neutral-800/80 p-6 md:p-8 rounded-3xl space-y-6 shadow-2xl animate-fade-in w-full">
          <form onSubmit={trigger3DayAiPipeline} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div className="sm:col-span-2 space-y-2">
              <label className="block text-xs font-bold text-neutral-300 uppercase font-mono tracking-wider">Business Niche Target</label>
              <input 
                type="text" value={businessNiche} onChange={(e) => setBusinessNiche(e.target.value)}
                placeholder="Niche Category (e.g., Gym, Real Estate, Agency)" 
                className="w-full bg-[#18181b] border border-neutral-800 focus:border-neutral-600 p-4 rounded-2xl text-xs text-white focus:outline-none transition-all placeholder-neutral-600 font-medium"
              />
            </div>
            <button type="submit" disabled={isAiGenerating || !businessNiche} className="w-full h-12 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 cursor-pointer disabled:opacity-50">
              {isAiGenerating ? <FiLoader className="animate-spin" size={16} /> : <FiZap size={16} />} Blast 3-Days AI Loop
            </button>
          </form>

          {/* Sandbox Visual Grid Splitter */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 border-t border-neutral-800/80 items-start">
            <div className="md:col-span-7 space-y-3">
              <label className="block text-xs font-bold text-neutral-300 uppercase font-mono tracking-wider">Visual Sandbox Prompt</label>
              <textarea
                value={imagePrompt} onChange={(e) => setImagePrompt(e.target.value)} rows="3"
                placeholder='e.g., A clean dark poster for "STONENOX" reading "SEO GROWTH", 4:5 ratio'
                className="w-full bg-[#18181b] border border-neutral-800 focus:border-neutral-600 p-4 rounded-2xl text-xs text-neutral-200 placeholder-neutral-600 focus:outline-none resize-none transition-all font-medium"
              />
              <button type="button" onClick={handleGenerateSandboxImage} disabled={imageLoading} className="w-full h-11 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-bold rounded-2xl text-xs uppercase transition-all cursor-pointer">
                {imageLoading ? "Rendering Dynamic Assets... ⌛" : "Test Image Generation 🚀"}
              </button>
            </div>

            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="w-[210px] h-[260px] bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden relative shadow-xl">
                {generatedUrl ? (
                  <img 
                    src={generatedUrl} alt="Flux Testing Screen" 
                    className={`w-full h-full object-cover ${imageLoading ? "opacity-30" : "opacity-100"}`}
                    onLoad={() => setImageLoading(false)} 
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-center p-4 text-neutral-500">
                    <FiImage size={26} className="mb-2 text-neutral-700" />
                    <span className="text-[10px] font-bold uppercase font-mono tracking-wider text-neutral-500">Portrait Canvas (1080x1350)</span>
                  </div>
                )}
                {imageLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-xs">
                    <FiLoader className="animate-spin text-white" size={20} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* PIPELINE STREAM FLOW SCHEDULER MATRIX GRID VIEW */}
      {/* ======================================================== */}
      
      {/* 🧭 NAVIGATION TABS MATRIX */}
      <div className="flex items-center gap-6 text-xs font-bold border-b border-neutral-800 pb-3 overflow-x-auto w-full">
        <button type="button" onClick={() => { setActiveTab("queue"); setSelectedPostIds([]); }} className={`pb-2 relative transition-all cursor-pointer ${activeTab === "queue" ? "text-white font-black text-sm" : "text-neutral-400 hover:text-white"}`}>
          Queue <span className="ml-1.5 px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded-md text-[10px] text-neutral-300 font-mono font-bold">{queuedCount}</span>
          {activeTab === "queue" && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500 rounded-full" />}
        </button>
        <button type="button" onClick={() => { setActiveTab("drafts"); setSelectedPostIds([]); }} className={`pb-2 relative transition-all cursor-pointer ${activeTab === "drafts" ? "text-white font-black text-sm" : "text-neutral-400 hover:text-white"}`}>
          Drafts <span className="ml-1.5 px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded-md text-[10px] text-neutral-300 font-mono font-bold">{draftsCount}</span>
          {activeTab === "drafts" && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500 rounded-full" />}
        </button>
        <button type="button" onClick={() => { setActiveTab("approvals"); setSelectedPostIds([]); }} className={`pb-2 relative flex items-center gap-1.5 transition-all cursor-pointer ${activeTab === "approvals" ? "text-white font-black text-sm" : "text-neutral-400 hover:text-white"}`}>
          Approvals <FiZap size={11} className="text-yellow-400" />
          <span className="px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded-md text-[10px] text-neutral-300 font-mono font-bold">{approvalsCount}</span>
          {activeTab === "approvals" && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500 rounded-full" />}
        </button>
        <button type="button" onClick={() => { setActiveTab("sent"); setSelectedPostIds([]); }} className={`pb-2 relative transition-all cursor-pointer ${activeTab === "sent" ? "text-white font-black text-sm" : "text-neutral-400 hover:text-white"}`}>
          Sent <span className="ml-1.5 px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded-md text-[10px] text-neutral-300 font-mono font-bold">{sentCount}</span>
          {activeTab === "sent" && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500 rounded-full" />}
        </button>
      </div>

      {/* 🛠️ FILTER STRUCTURAL TOOLBAR STRIP */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-[#121212] border border-neutral-800/80 p-4 rounded-2xl w-full">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" size={15} />
          <input 
            type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search filtered channel captions copy context..." 
            className="w-full bg-[#18181b] border border-neutral-800 rounded-xl pl-10 pr-4 h-11 text-xs focus:outline-none focus:border-neutral-600 transition-all text-white font-medium placeholder-neutral-500"
          />
        </div>

        <select 
          value={platformFilter} onChange={(e) => setPlatformFilter(e.target.value)}
          className="bg-[#18181b] border border-neutral-800 text-neutral-300 h-11 rounded-xl px-4 text-xs font-semibold focus:outline-none cursor-pointer"
        >
          <option value="all">Show All Connected</option>
          <option value="instagram">Instagram Only</option>
          <option value="facebook">Facebook Only</option>
          <option value="google_business">Google My Business</option>
        </select>
      </div>

      {/* 🚨 BULK ACTION STICKY MODULE BAR */}
      {selectedPostIds.length > 0 && (
        <div className="bg-[#18181b] border border-neutral-800 px-5 py-3.5 rounded-2xl flex items-center justify-between flex-wrap gap-3 w-full shadow-xl animate-fade-in">
          <p className="text-xs font-bold font-mono text-neutral-300">Selected Nodes: <span className="text-white font-black">{selectedPostIds.length}</span></p>
          <div className="flex items-center gap-2">
            {activeTab !== "queue" && (
              <button type="button" onClick={() => executeBulkStatusChange("queue")} className="h-9 px-4 rounded-xl bg-blue-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"><FiCheckCircle size={14} /> Approve</button>
            )}
            {activeTab !== "drafts" && (
              <button type="button" onClick={() => executeBulkStatusChange("drafts")} className="h-9 px-4 rounded-xl bg-neutral-800 text-neutral-300 border border-neutral-700 text-xs font-bold uppercase flex items-center gap-1.5 cursor-pointer"><FiFolder size={14} /> Draft</button>
            )}
            <button type="button" onClick={executeBulkDelete} className="h-9 px-4 rounded-xl bg-neutral-900 border border-neutral-800 text-red-400 text-xs font-bold uppercase flex items-center gap-1.5 hover:bg-red-500/10 cursor-pointer"><FiTrash2 size={14} /> Delete</button>
          </div>
        </div>
      )}

      {/* 🏜️ HIGH PERFORMANCE LIST STREAM REPOSITORY VIEW */}
      <div className="min-h-[220px] w-full">
        {processedFilteredViewList.length === 0 ? (
          <div className="text-center py-16 bg-[#121212] border border-neutral-800/80 rounded-3xl">
            <p className="text-neutral-400 text-xs font-medium">No items match your criteria. Reset query configurations.</p>
          </div>
        ) : (
          <div className="w-full space-y-3">
            <div className="flex items-center px-3 pb-2 text-[10px] font-bold text-neutral-500 font-mono uppercase tracking-widest border-b border-neutral-800/80">
              <input 
                type="checkbox"
                checked={selectedPostIds.length === processedFilteredViewList.length && processedFilteredViewList.length > 0}
                onChange={() => handleSelectAllOnCurrentTab(processedFilteredViewList)}
                className="w-4 h-4 bg-[#18181b] border-neutral-700 rounded focus:ring-0 accent-blue-600 mr-3 cursor-pointer"
              />
              <span>Select All Display Nodes</span>
            </div>

            {processedFilteredViewList.map((post) => {
              const isChecked = selectedPostIds.includes(post.id);
              return (
                <div 
                  key={post.id} 
                  className={`border rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-200 ${
                    isChecked ? "bg-neutral-900/60 border-neutral-700" : "bg-[#121212] border-neutral-800/80 hover:border-neutral-700"
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0 w-full flex-1">
                    <input 
                      type="checkbox" checked={isChecked} onChange={() => handleSelectPost(post.id)}
                      className="w-4 h-4 bg-[#18181b] border-neutral-700 rounded focus:ring-0 accent-blue-600 shrink-0 cursor-pointer"
                    />

                    <div className="w-14 h-14 bg-neutral-900 rounded-xl overflow-hidden shrink-0 border border-neutral-800">
                      <img src={post.image} alt="Art Asset" className="w-full h-full object-cover" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs md:text-sm font-medium text-neutral-200 line-clamp-1 leading-normal">{post.caption}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs font-mono text-neutral-400 font-medium">
                        <span className="flex items-center gap-1"><FiCalendar size={13} /> {post.date}</span>
                        <span className="flex items-center gap-1"><FiClock size={13} /> {post.time}</span>
                        {post.isAi && <span className="text-[10px] font-extrabold bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded text-indigo-400 tracking-wide">AI DATA</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 justify-end border-t sm:border-t-0 border-neutral-800 pt-3 sm:pt-0 shrink-0 w-full sm:w-auto">
                    {activeTab === "approvals" ? (
                      <>
                        <button 
                          type="button" disabled={regeneratingId === post.id}
                          onClick={() => handleRegeneratePost(post.id, post.nicheRef)}
                          className="h-10 px-3.5 bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-bold rounded-xl hover:text-white flex items-center gap-1.5 cursor-pointer"
                        >
                          {regeneratingId === post.id ? <FiLoader className="animate-spin" size={14} /> : <FiRefreshCw size={14} />}
                          <span>Regen</span>
                        </button>
                        <button type="button" onClick={() => rejectPostNode(post.id)} className="h-10 px-3.5 border border-neutral-800 text-neutral-400 text-xs font-bold rounded-xl hover:text-white uppercase cursor-pointer">Reject</button>
                        <button type="button" onClick={() => approvePostNode(post.id)} className="h-10 px-5 bg-blue-600 text-white text-xs font-bold rounded-xl uppercase tracking-wider hover:bg-blue-500 shadow-lg shadow-blue-600/20 transition-all cursor-pointer">Approve</button>
                      </>
                    ) : (
                      <div className="flex items-center gap-2">
                        {post.platforms.map(p => (
                          <span key={p} className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 flex items-center justify-center shadow-inner">
                            {p === "instagram" && <FiInstagram size={14} className="text-pink-500" />}
                            {p === "facebook" && <FiFacebook size={14} className="text-blue-500" />}
                            {p === "google_business" && <FcGoogle size={14} />}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* 📍 FLOATING COMPOSER MODAL WINDOW BOX */}
      {/* ======================================================== */}
      {isPostModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[#121212] border border-neutral-800 w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-5 relative">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-2"><FiPlus size={15} /> Compose Post Node</h2>
              <button type="button" onClick={() => setIsPostModalOpen(false)} className="p-1.5 rounded-xl text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 transition-all cursor-pointer"><FiX size={16} /></button>
            </div>

            <form onSubmit={handleManualPostSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block pl-0.5">Target Channel Stream</label>
                <div className="grid grid-cols-3 gap-2">
                  <div onClick={() => togglePlatform("instagram")} className={`flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${selectedPlatforms.includes("instagram") ? "bg-blue-600 text-white border-blue-600 shadow-md" : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white"}`}>Insta</div>
                  <div onClick={() => togglePlatform("facebook")} className={`flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${selectedPlatforms.includes("facebook") ? "bg-blue-600 text-white border-blue-600 shadow-md" : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white"}`}>Facebk</div>
                  <div onClick={() => togglePlatform("google_business")} className={`flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${selectedPlatforms.includes("google_business") ? "bg-blue-600 text-white border-blue-600 shadow-md" : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white"}`}>Google</div>
                </div>
              </div>

              <textarea rows={3} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Type manual copywriting posts copy here..." className="w-full bg-[#18181b] border border-neutral-800 rounded-2xl px-4 py-3.5 text-xs text-white placeholder-neutral-600 focus:outline-none transition-all resize-none font-medium leading-relaxed" />

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block">Target Date</label>
                  <input type="date" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} className="w-full h-11 bg-[#18181b] border border-neutral-800 rounded-xl px-3 text-xs text-white focus:outline-none font-mono" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block">Clock Time</label>
                  <input type="time" value={scheduleTime} onChange={(e) => setScheduleTime(e.target.value)} className="w-full h-11 bg-[#18181b] border border-neutral-800 rounded-xl px-3 text-xs text-white focus:outline-none font-mono" />
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <input type="checkbox" id="draftCheck" checked={isDraftCheck} onChange={(e) => setIsDraftCheck(e.target.checked)} className="w-4 h-4 bg-[#18181b] border-neutral-800 rounded focus:ring-0 accent-blue-600 cursor-pointer" />
                <label htmlFor="draftCheck" className="text-xs font-semibold text-neutral-300 cursor-pointer"> Save as a Draft instead of scheduling</label>
              </div>

              <button type="submit" className="w-full h-12 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center gap-2 text-xs font-bold uppercase shadow-lg shadow-blue-600/20 cursor-pointer transition-all">Pipeline Dispatch Node</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}