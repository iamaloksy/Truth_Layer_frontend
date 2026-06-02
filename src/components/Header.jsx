import React, { useState, useEffect } from "react";
import { useAuth } from "../App";

export default function Header({ toggleSidebar }) {
  const { user } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    // initial example notifications if desired
  ]);
  const headerRef = React.useRef(null);

  useEffect(() => {
    const handler = (e) => {
      const d = e.detail || {};
      const time = new Date();
      const message = `${d.filename || 'Document'} verified: ${d.verified_count || 0} verified, ${d.inaccurate_count || 0} inaccurate.`;
      const item = {
        id: `${d.document_id || 'doc'}-${time.getTime()}`,
        title: 'Document verification complete',
        message,
        time: time.toISOString(),
        unread: true,
      };

      setNotifications((s) => [item, ...s].slice(0, 10));
    };

    window.addEventListener("verificationComplete", handler);
    return () => window.removeEventListener("verificationComplete", handler);
  }, []);

  // Set CSS variable for header height so main content can use it for padding
  useEffect(() => {
    const setHeaderHeight = () => {
      try {
        const h = headerRef.current?.offsetHeight || 80;
        document.documentElement.style.setProperty("--tl-header-height", `${h}px`);
      } catch (e) {
        // ignore
      }
    };

    setHeaderHeight();
    window.addEventListener("resize", setHeaderHeight);
    return () => window.removeEventListener("resize", setHeaderHeight);
  }, []);

  return (
    <header ref={headerRef} className="fixed top-0 right-0 w-full md:w-[calc(100%-16rem)] z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20 px-6 py-4 flex justify-between items-center h-20 bg-white">
      <div className="flex items-center gap-4 flex-1">
        <button onClick={toggleSidebar} className="md:hidden p-2 text-on-surface-variant hover:text-on-surface rounded-lg">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <div className="relative w-full max-w-md hidden lg:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
          <input 
            className="w-full bg-slate-50 border border-outline-variant/30 rounded-lg py-2 pl-12 pr-4 text-sm focus:ring-1 focus:ring-primary text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none" 
            placeholder="Search claims..." 
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-50 transition-colors text-on-surface-variant relative"
          >
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-secondary rounded-full border border-white"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-outline-variant/30 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <h4 className="font-bold text-sm text-on-surface mb-3 flex items-center justify-between">
                <span>Notifications</span>
                <span className="text-[10px] bg-secondary-container text-white px-2 py-0.5 rounded-full font-bold uppercase">New</span>
              </h4>
              <div className="space-y-3 max-h-64 overflow-auto">
                {notifications.length === 0 && (
                  <div className="p-2 text-xs text-on-surface-variant">No notifications</div>
                )}

                {notifications.map((n) => (
                  <div key={n.id} className="p-2 hover:bg-slate-50 rounded-lg cursor-pointer text-xs transition-colors">
                    <p className="font-semibold text-on-surface">{n.title}</p>
                    <p className="text-on-surface-variant/70 mt-0.5">{n.message}</p>
                    <span className="text-[9px] text-on-surface-variant/40 block mt-1">{new Date(n.time).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="h-6 w-[1px] bg-outline-variant/30"></div>

        {/* User Info */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
              {user?.full_name || "Guest Analyst"}
            </p>
            <p className="text-[9px] font-bold text-secondary uppercase tracking-wider">
              {user?.email === "admin@company.com" ? "CHIEF ANALYST" : "RESEARCHER"}
            </p>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/40 group-hover:border-primary transition-all">
            <img 
              alt="User" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCc-CKvBdjk-x_biR4txoSaePn2lOxsvafa5ArwG1gkAch33_hHjSouFKi9eyE7CHvsiRgn9uNQb9AuC_0hl8xGlsFoChud5-uiA4dxgY3vc3eJFZkvC8FueIpf3mcReJ9HbN7eNUBs1MYjACMAu-vOYbfBRSwxqzvb7gs4OQeltvz5ZJcUooIko6DfIHMKjTfwKgZ-1uUJD8xJBKohH-8ma1M0xKQ8c_mLGeS14m3QRC3dnurmtXUU9PdE6BNhWgnsdmPCbhPEZQ"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
