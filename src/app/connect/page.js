'use client';

import React, { useState, useEffect } from 'react';
import { FiFacebook, FiInstagram, FiGlobe, FiCheckCircle, FiRefreshCw, FiSend, FiKey } from 'react-icons/fi';

export default function ConnectPage() {
  const [loading, setLoading] = useState(false);
  const [pages, setPages] = useState([]);
  const [pageId, setPageId] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [postMessage, setPostMessage] = useState('Hello Stonenox! Automated test post from dashboard 🚀');
  const [postingStatus, setPostingStatus] = useState('');
  const [userId, setUserId] = useState('');

  // 1. AUTH GUARD & SESSION CHECK: Check if user is logged into Stonenox
  useEffect(() => {
    async function verifyUserSession() {
      try {
        const res = await fetch('/api/auth/session');
        const data = await res.json();

        if (!data.authenticated) {
          // Agar user login nahi hai, toh main Stonenox login page par bhej do
          window.location.href = 'https://stonenox.com/login';
          return;
        }

        setUserId(data.userId);
        localStorage.setItem('stonenox_user_id', data.userId);
      } catch (err) {
        console.error("Session verification failed", err);
        window.location.href = 'https://stonenox.com/login';
      }
    }

    verifyUserSession();

    // 2. PARSE PAGES FROM URL AFTER META CALLBACK REDIRECT
    const query = new URLSearchParams(window.location.search);
    const pagesParam = query.get('pages');
    const urlPageId = query.get('pageId');
    const urlToken = query.get('token');

    if (urlPageId) setPageId(urlPageId);
    if (urlToken) setAccessToken(urlToken);

    if (pagesParam) {
      try {
        const decodedPages = JSON.parse(decodeURIComponent(pagesParam));
        setPages(decodedPages);
        if (decodedPages.length > 0 && !urlPageId) {
          setPageId(decodedPages[0].id);
          setAccessToken(decodedPages[0].access_token);
        }
      } catch (e) {
        console.error('Error parsing pages', e);
      }
    }
  }, []);

  // 3. META OAUTH REDIRECT WITH REAL USER ID IN 'state'
  const handleMetaConnect = () => {
    setLoading(true);
    const appId = process.env.NEXT_PUBLIC_META_APP_ID;
    const currentUserId = userId || localStorage.getItem('stonenox_user_id') || 'demo_user_id';
    
    const baseUrl = 'https://clubhouse-contest-padding.ngrok-free.dev';
    const redirectUri = encodeURIComponent(`${baseUrl}/api/auth/meta/callback`);
    const scope = 'pages_show_list,pages_manage_posts,pages_read_engagement';
    
    // Pass real userId inside 'state' parameter so callback can capture it securely
    const metaAuthUrl = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${appId}&redirect_uri=${redirectUri}&scope=${scope}&response_type=code&state=${currentUserId}&auth_type=reauthenticate`;
    window.location.href = metaAuthUrl;
  };

  const handlePublishPost = async () => {
    if (!pageId || !accessToken) {
      alert('Pehle Facebook Account connect karo!');
      return;
    }

    setPostingStatus('Publishing post to Facebook...');
    try {
      const res = await fetch('/api/posts/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pageId: pageId,
          accessToken: accessToken,
          message: postMessage
        })
      });
      const data = await res.json();
      if (data.success) {
        setPostingStatus(`Success! Post live ho gayi. ID: ${data.postId}`);
      } else {
        setPostingStatus('Error: ' + (data.details?.error?.message || data.error));
      }
    } catch (err) {
      setPostingStatus('Network error while posting!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 md:p-10">
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Header & Connection Section */}
        <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-xl space-y-4">
          <h1 className="text-xl font-bold">Stonenox Social Channels</h1>
          <p className="text-xs text-gray-400">Manage and connect your Meta (Facebook & Instagram) pages securely.</p>

          <button
            onClick={handleMetaConnect}
            disabled={loading}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-lg"
          >
            {loading ? <FiRefreshCw className="animate-spin" /> : <FiFacebook />}
            {pageId ? 'Reconnect / Switch Facebook Page' : 'Connect Facebook & Instagram'}
          </button>

          {/* Connected Channels List UI */}
          <div className="space-y-2 pt-2">
            <p className="text-xs font-semibold text-gray-400">Connected Channels Status:</p>
            
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-gray-950 border border-gray-800">
              <div className="flex items-center gap-3">
                <FiFacebook className="text-blue-400" size={20} />
                <div>
                  <p className="text-xs font-bold text-white">Facebook Page</p>
                  <p className="text-[10px] text-gray-400">{pageId ? `Connected (ID: ${pageId})` : 'Not Connected'}</p>
                </div>
              </div>
              {pageId ? <FiCheckCircle className="text-emerald-400" size={18} /> : <span className="text-xs text-yellow-500">Pending</span>}
            </div>
          </div>
        </div>

        {/* Direct Post Publisher Box */}
        {pageId && (
          <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-xl space-y-4">
            <h2 className="text-base font-semibold flex items-center gap-2">
              <FiKey className="text-yellow-400" /> Create & Publish Post
            </h2>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-400">Post Message:</label>
                <textarea 
                  rows="3"
                  value={postMessage}
                  onChange={(e) => setPostMessage(e.target.value)}
                  className="w-full p-3 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-blue-500 mt-1"
                />
              </div>

              <button
                onClick={handlePublishPost}
                className="py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-sm font-medium rounded-xl transition flex items-center gap-2 w-full justify-center shadow-lg"
              >
                <FiSend size={16} /> Publish Post Now
              </button>

              {postingStatus && (
                <p className="text-xs p-3 bg-gray-950 rounded-lg border border-gray-800 text-emerald-400">
                  {postingStatus}
                </p>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}