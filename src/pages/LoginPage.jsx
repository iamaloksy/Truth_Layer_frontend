import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../App";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/app/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(email, password);
      // Wait for loader simulation like design
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid credentials. Please try again.");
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
          <h1 className="text-3xl font-bold text-on-surface tracking-tight">Truth Layer</h1>
          <p className="text-sm text-on-surface-variant mt-1">Precision in information authentication.</p>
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

          <div className="space-y-6">
            {/* Social logins removed: only email/password sign-in is supported. */}

            {/* Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant ml-1" htmlFor="email">Email Address</label>
                <input 
                  className="w-full bg-slate-50 border border-outline-variant/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-orange/30 focus:border-primary-orange transition-all text-on-surface text-sm placeholder:text-on-surface-variant/40" 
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
                <div className="flex justify-between items-center ml-1">
                  <label className="text-xs font-bold text-on-surface-variant" htmlFor="password">Password</label>
                  <Link className="text-[11px] text-primary-orange hover:underline font-semibold" to="/forgot-password">Forgot Password?</Link>
                </div>
                <div className="relative">
                  <input 
                    className="w-full bg-slate-50 border border-outline-variant/50 rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-orange/30 focus:border-primary-orange transition-all text-on-surface text-sm placeholder:text-on-surface-variant/40" 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 hover:text-on-surface"
                  >
                    <span className="material-symbols-outlined text-[20px]">{showPassword ? "visibility_off" : "visibility"}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-1">
                <input className="w-4 h-4 rounded border-outline-variant bg-slate-50 text-primary-orange focus:ring-primary-orange/30 cursor-pointer" id="remember" type="checkbox"/>
                <label className="text-xs text-on-surface-variant cursor-pointer select-none" htmlFor="remember">Remember this device for 30 days</label>
              </div>

              <button 
                className="gradient-cta w-full py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-primary-orange/20 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1 mt-6 disabled:opacity-70 disabled:cursor-not-allowed" 
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">refresh</span>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-6 text-center text-sm text-on-surface-variant">
          Don't have an account? 
          <Link className="text-primary-orange font-bold hover:underline ml-1" to="/register">Sign Up</Link>
        </div>
        <div className="mt-8 flex justify-center gap-4 text-[10px] text-on-surface-variant/50">
          <Link className="hover:text-on-surface" to="#">Privacy Policy</Link>
          <span>•</span>
          <Link className="hover:text-on-surface" to="#">Terms of Service</Link>
          <span>•</span>
          <Link className="hover:text-on-surface" to="#">Security</Link>
        </div>
      </main>
    </div>
  );
}
