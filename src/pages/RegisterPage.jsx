import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../App";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await register(email, fullName, password);
      setTimeout(() => {
        navigate("/app/dashboard");
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed. Try again.");
      setLoading(false);
    }
  };

  return (
    <div className="bg-background text-on-background font-sans mesh-bg min-h-screen flex items-center justify-center p-6 selection:bg-primary-orange/30 selection:text-primary-orange">
      <main className="w-full max-w-[440px] animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Header / Logo Area */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-2">
            <span className="material-symbols-outlined text-primary-orange text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
          </div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight">Create Account</h1>
          <p className="text-sm text-on-surface-variant mt-1">Start verifying claims in minutes.</p>
        </div>

        {/* Auth Card */}
        <div className="glass-surface rounded-xl p-8 shadow-xl relative overflow-hidden bg-white">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary-orange/30 to-transparent"></div>
          
          {error && (
            <div className="mb-4 p-3 bg-error-container/20 border border-error/20 text-error rounded-lg text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-base">error</span>
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="text-xs font-bold text-on-surface-variant ml-1" htmlFor="fullName">Full Name</label>
              <input 
                className="w-full bg-slate-50 border border-outline-variant/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-orange/30 focus:border-primary-orange transition-all text-on-surface text-sm" 
                id="fullName" 
                type="text" 
                placeholder="Alex Rivera" 
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-on-surface-variant ml-1" htmlFor="email">Email Address</label>
              <input 
                className="w-full bg-slate-50 border border-outline-variant/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-orange/30 focus:border-primary-orange transition-all text-on-surface text-sm" 
                id="email" 
                type="email" 
                placeholder="name@company.com" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-on-surface-variant ml-1" htmlFor="password">Password</label>
              <input 
                className="w-full bg-slate-50 border border-outline-variant/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-orange/30 focus:border-primary-orange transition-all text-on-surface text-sm" 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-on-surface-variant ml-1" htmlFor="confirmPassword">Confirm Password</label>
              <input 
                className="w-full bg-slate-50 border border-outline-variant/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-orange/30 focus:border-primary-orange transition-all text-on-surface text-sm" 
                id="confirmPassword" 
                type="password" 
                placeholder="••••••••" 
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
              />
            </div>

            <button 
              className="gradient-cta w-full py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-primary-orange/20 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1 mt-6" 
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined animate-spin">refresh</span>
                  <span>Registering Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Links */}
        <div className="mt-6 text-center text-sm text-on-surface-variant">
          Already have an account? 
          <Link className="text-primary-orange font-bold hover:underline ml-1" to="/login">Sign In</Link>
        </div>
      </main>
    </div>
  );
}
