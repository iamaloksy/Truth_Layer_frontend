import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../App";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { name: "Dashboard", path: "/app/dashboard", icon: "dashboard" },
    { name: "Upload PDF", path: "/app/upload", icon: "upload_file" },
    { name: "History", path: "/app/history", icon: "history" },
    { name: "Analytics", path: "/app/analytics", icon: "analytics" },
    { name: "Settings", path: "/app/settings", icon: "settings" },
  ];

  return (
    <>
      {/* Mobile Backdrop overlay */}
      {isOpen && (
        <div 
          onClick={toggleSidebar}
          className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm md:hidden"
        />
      )}

      <aside className={`h-screen w-64 fixed left-0 top-0 bg-white border-r border-outline-variant/30 shadow-sm z-50 p-6 flex flex-col transition-transform duration-300 transform ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        <div className="mb-8 flex items-center gap-3 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-container rounded flex items-center justify-center text-primary-orange">
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary leading-none">Truth Layer</h1>
              <p className="font-semibold text-[9px] text-secondary-container uppercase tracking-[0.2em] mt-1">Vivid Engine</p>
            </div>
          </div>
          <button onClick={toggleSidebar} className="md:hidden text-on-surface-variant hover:text-on-surface">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path === "/app/dashboard" && location.pathname.startsWith("/app/results"));
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  isActive 
                    ? "bg-primary-container text-white shadow-sm" 
                    : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 space-y-3">
          <Link 
            to="/app/upload" 
            className="w-full bg-secondary text-on-secondary font-bold py-3 rounded-lg shadow-md hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-2 text-sm"
          >
            <span className="material-symbols-outlined text-sm font-bold">add</span>
            NEW VERIFICATION
          </Link>
          <button 
            onClick={logout} 
            className="w-full border border-outline-variant/60 text-on-surface-variant hover:text-error hover:bg-error-container/10 font-bold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 text-sm"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
