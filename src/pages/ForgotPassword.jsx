import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-background text-on-background font-sans mesh-bg min-h-screen flex items-center justify-center p-6 selection:bg-primary-orange/30 selection:text-primary-orange">
      <main className="w-full max-w-[440px] animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Header / Logo Area */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-2">
            <span className="material-symbols-outlined text-primary-orange text-[40px]">key</span>
          </div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight">Forgot Password</h1>
          <p className="text-sm text-on-surface-variant mt-1">Reset your verification access.</p>
        </div>

        {/* Auth Card */}
        <div className="glass-surface rounded-xl p-8 shadow-xl relative overflow-hidden bg-white">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary-orange/30 to-transparent"></div>
          
          {submitted ? (
            <div className="text-center py-4">
              <span className="material-symbols-outlined text-5xl text-emerald-500 mb-4 animate-bounce">check_circle</span>
              <h3 className="text-lg font-bold text-on-surface">Check your email</h3>
              <p className="text-sm text-on-surface-variant mt-2">
                We've sent password reset instructions to <span className="font-semibold">{email}</span>.
              </p>
              <Link to="/login" className="gradient-cta w-full py-3 rounded-lg font-semibold text-white shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1 mt-6">
                Back to Sign In
              </Link>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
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
                />
              </div>

              <button 
                className="gradient-cta w-full py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-primary-orange/20 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1 mt-6" 
                type="submit"
              >
                <span>Send Reset Link</span>
                <span className="material-symbols-outlined text-[18px]">mail</span>
              </button>
            </form>
          )}
        </div>

        {/* Footer Links */}
        <div className="mt-6 text-center text-sm text-on-surface-variant">
          Remember password? 
          <Link className="text-primary-orange font-bold hover:underline ml-1" to="/login">Sign In</Link>
        </div>
      </main>
    </div>
  );
}
