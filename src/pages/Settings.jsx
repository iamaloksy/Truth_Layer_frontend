import React, { useState } from "react";
import { useAuth } from "../App";

export default function Settings() {
  const { user, updateProfile } = useAuth();

  const [fullName, setFullName] = useState(user?.full_name || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [geminiKey, setGeminiKey] = useState(user?.gemini_key || "");
  const [tavilyKey, setTavilyKey] = useState(user?.tavily_key || "");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [showGemini, setShowGemini] = useState(false);
  const [showTavily, setShowTavily] = useState(false);
  const [activeTab, setActiveTab] = useState("profile"); // "profile" | "api"

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSaving(true);
    try {
      await updateProfile(fullName, password, geminiKey, tavilyKey);
      setSuccess("Settings saved successfully.");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-bold text-on-surface">Settings</h2>
        <p className="text-sm text-on-surface-variant mt-1">
          Manage your account profile and API key configuration.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 w-fit">
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-5 py-2 rounded-md text-sm font-semibold transition-all ${
            activeTab === "profile"
              ? "bg-white text-on-surface shadow-sm"
              : "text-on-surface-variant hover:text-on-surface"
          }`}
        >
          Profile
        </button>
        <button
          onClick={() => setActiveTab("api")}
          className={`px-5 py-2 rounded-md text-sm font-semibold transition-all ${
            activeTab === "api"
              ? "bg-white text-on-surface shadow-sm"
              : "text-on-surface-variant hover:text-on-surface"
          }`}
        >
          API Keys
        </button>
      </div>

      {/* Feedback Messages */}
      {success && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-lg text-sm">
          <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          {success}
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 text-red-700 rounded-lg text-sm">
          <span className="material-symbols-outlined text-base">error</span>
          {error}
        </div>
      )}

      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="glass-card rounded-xl overflow-hidden bg-white shadow-sm">
            {/* Account Identity */}
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
              <h3 className="font-bold text-sm text-on-surface">Account Identity</h3>
              <p className="text-xs text-on-surface-variant">Update your display name and email.</p>
            </div>
            <div className="p-6 space-y-5">
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center text-2xl font-bold text-white overflow-hidden border-2 border-primary/20">
                  {user?.full_name?.charAt(0).toUpperCase() || "U"}
                </div>
                <div>
                  <p className="font-bold text-sm text-on-surface">{user?.full_name || "User"}</p>
                  <p className="text-xs text-on-surface-variant">{user?.email}</p>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant" htmlFor="fullName">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  className="w-full bg-slate-50 border border-outline-variant/50 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant" htmlFor="email">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full bg-slate-100 border border-outline-variant/30 rounded-lg px-4 py-2 text-sm text-on-surface-variant cursor-not-allowed"
                  value={user?.email || ""}
                  disabled
                />
                <p className="text-[10px] text-on-surface-variant/60 pl-1">Email cannot be changed.</p>
              </div>
            </div>

            {/* Password Change */}
            <div className="px-6 py-4 border-t border-b border-slate-100 bg-slate-50">
              <h3 className="font-bold text-sm text-on-surface">Change Password</h3>
              <p className="text-xs text-on-surface-variant">Leave blank to keep your current password.</p>
            </div>
            <div className="p-6 space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant" htmlFor="newPassword">
                  New Password
                </label>
                <input
                  id="newPassword"
                  type="password"
                  className="w-full bg-slate-50 border border-outline-variant/50 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant" htmlFor="confirmPassword">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  className="w-full bg-slate-50 border border-outline-variant/50 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>
        )}

        {/* API Keys Tab */}
        {activeTab === "api" && (
          <div className="glass-card rounded-xl overflow-hidden bg-white shadow-sm">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
              <h3 className="font-bold text-sm text-on-surface">API Configuration</h3>
              <p className="text-xs text-on-surface-variant">
                Your API keys are encrypted and stored securely. They override server defaults.
              </p>
            </div>
            <div className="p-6 space-y-6">
              {/* Gemini Key */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 rounded bg-blue-50 flex items-center justify-center">
                    <span className="material-symbols-outlined text-blue-500 text-[14px]">smart_toy</span>
                  </div>
                  <label className="text-sm font-bold text-on-surface" htmlFor="geminiKey">
                    Google Gemini API Key
                  </label>
                </div>
                <div className="relative">
                  <input
                    id="geminiKey"
                    type={showGemini ? "text" : "password"}
                    className="w-full bg-slate-50 border border-outline-variant/50 rounded-lg px-4 py-2 pr-10 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    value={geminiKey}
                    onChange={(e) => setGeminiKey(e.target.value)}
                    placeholder="AIza..."
                  />
                  <button
                    type="button"
                    onClick={() => setShowGemini(!showGemini)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 hover:text-on-surface"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showGemini ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
                <p className="text-[10px] text-on-surface-variant/60 pl-1">
                  Used for claim extraction and AI fact-checking. Get yours at{" "}
                  <a
                    href="https://aistudio.google.com/app/apikey"
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline"
                  >
                    aistudio.google.com
                  </a>
                </p>
              </div>

              {/* Tavily Key */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 rounded bg-amber-50 flex items-center justify-center">
                    <span className="material-symbols-outlined text-amber-500 text-[14px]">travel_explore</span>
                  </div>
                  <label className="text-sm font-bold text-on-surface" htmlFor="tavilyKey">
                    Tavily Search API Key
                  </label>
                </div>
                <div className="relative">
                  <input
                    id="tavilyKey"
                    type={showTavily ? "text" : "password"}
                    className="w-full bg-slate-50 border border-outline-variant/50 rounded-lg px-4 py-2 pr-10 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    value={tavilyKey}
                    onChange={(e) => setTavilyKey(e.target.value)}
                    placeholder="tvly-..."
                  />
                  <button
                    type="button"
                    onClick={() => setShowTavily(!showTavily)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 hover:text-on-surface"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showTavily ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
                <p className="text-[10px] text-on-surface-variant/60 pl-1">
                  Powers live web search for claim verification. Get yours at{" "}
                  <a
                    href="https://tavily.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline"
                  >
                    tavily.com
                  </a>
                </p>
              </div>

              {/* Key Status Indicators */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-3">Key Status</p>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${geminiKey && geminiKey !== "YOUR_GEMINI_API_KEY" ? "bg-emerald-500" : "bg-slate-300"}`}></span>
                    <span className="text-on-surface-variant">Gemini API</span>
                  </div>
                  <span className={`font-bold ${geminiKey && geminiKey !== "YOUR_GEMINI_API_KEY" ? "text-emerald-600" : "text-on-surface-variant/40"}`}>
                    {geminiKey && geminiKey !== "YOUR_GEMINI_API_KEY" ? "Configured" : "Not Set"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${tavilyKey && tavilyKey !== "YOUR_TAVILY_API_KEY" ? "bg-emerald-500" : "bg-slate-300"}`}></span>
                    <span className="text-on-surface-variant">Tavily Search</span>
                  </div>
                  <span className={`font-bold ${tavilyKey && tavilyKey !== "YOUR_TAVILY_API_KEY" ? "text-emerald-600" : "text-on-surface-variant/40"}`}>
                    {tavilyKey && tavilyKey !== "YOUR_TAVILY_API_KEY" ? "Configured" : "Not Set"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="gradient-cta text-white font-bold py-2.5 px-8 rounded-lg shadow-md hover:brightness-105 active:scale-95 transition-all flex items-center gap-2 text-sm disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {saving ? (
              <>
                <span className="material-symbols-outlined animate-spin text-[18px]">refresh</span>
                Saving...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[18px]">save</span>
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
