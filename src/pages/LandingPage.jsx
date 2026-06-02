import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../App";

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="bg-background text-on-background mesh-gradient min-h-screen font-sans selection:bg-primary/30 selection:text-primary">
      {/* TopAppBar Shell */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-4 bg-surface/80 backdrop-blur-xl border-b border-on-surface/5 shadow-sm">
        <div class="flex items-center gap-6">
          <span class="font-bold text-2xl tracking-tight text-primary">Truth Layer</span>
          <nav class="hidden md:flex gap-6 ml-12">
            <a class="font-medium text-sm text-primary border-b-2 border-primary pb-1" href="#">Home</a>
            <a class="font-medium text-sm text-on-surface-variant hover:text-primary transition-colors px-1 py-1" href="#features">Features</a>
            <a class="font-medium text-sm text-on-surface-variant hover:text-primary transition-colors px-1 py-1" href="#pricing">Pricing</a>
          </nav>
        </div>
        <div class="flex items-center gap-4">
          {user ? (
            <Link to="/app/dashboard" className="bg-primary text-on-primary px-6 py-2 rounded-lg font-semibold transition-transform hover:scale-105 active:scale-95 shadow-md shadow-primary/10">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-on-surface hover:text-primary font-semibold transition-colors">
                Login
              </Link>
              <Link to="/register" className="bg-primary text-on-primary px-5 py-2 rounded-lg font-semibold transition-transform hover:scale-105 active:scale-95 shadow-md shadow-primary/10">
                Get Started
              </Link>
            </>
          )}
        </div>
      </header>

      <main class="pt-24">
        {/* Hero Section */}
        <section class="max-w-7xl mx-auto px-6 md:px-12 py-16 text-center relative overflow-hidden">
          <div class="relative z-10">
            <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary py-1">
              AI-Powered Fact Verification
            </h1>
            <p class="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-8">
              Automated claim checking for the misinformation era. Upload your documents and let our neural networks cross-reference evidence across 10,000+ verified sources in seconds.
            </p>
            <div class="flex flex-col md:flex-row gap-4 justify-center items-center">
              <Link to={user ? "/app/upload" : "/register"} class="bg-primary text-on-primary px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
                <span class="material-symbols-outlined">upload_file</span>
                Upload PDF to Verify
              </Link>
              <a href="#features" class="border border-outline-variant text-on-surface px-8 py-3 rounded-lg font-semibold transition-all hover:bg-surface-variant/30">
                Learn How It Works
              </a>
            </div>
          </div>
          {/* Glassmorphic Dashboard Preview */}
          <div class="mt-16 relative mx-auto max-w-5xl group">
            <div class="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            <div class="relative glass-card rounded-xl overflow-hidden shadow-2xl border border-on-surface/5 bg-white">
              <div class="h-8 bg-slate-100 flex items-center px-4 gap-1 border-b border-on-surface/5">
                <div class="w-2.5 h-2.5 rounded-full bg-error/50"></div>
                <div class="w-2.5 h-2.5 rounded-full bg-tertiary/50"></div>
                <div class="w-2.5 h-2.5 rounded-full bg-primary/50"></div>
                <div class="flex-1 flex justify-center">
                  <div class="bg-white px-8 py-1 rounded text-[10px] text-on-surface-variant font-mono">analysis_dashboard_v4.pdf</div>
                </div>
              </div>
              <div className="p-8 bg-slate-50 min-h-[300px] flex items-center justify-center">
                <div className="text-center">
                  <span className="material-symbols-outlined text-[64px] text-primary animate-pulse">fact_check</span>
                  <h4 className="text-lg font-semibold mt-4 text-on-surface">Interactive AI Verification Panel</h4>
                  <p className="text-sm text-on-surface-variant mt-2 max-w-md">Extracts key figures and parses claims against Google Gemini &amp; Tavily evidence databases.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section class="max-w-7xl mx-auto px-6 md:px-12 py-16" id="features">
          <div class="text-center mb-12">
            <span class="text-secondary font-semibold uppercase tracking-widest text-xs">Capabilities</span>
            <h2 class="text-3xl md:text-4xl font-bold mt-2 text-on-surface">Built for Precision</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 min-h-[500px]">
            <div class="md:col-span-2 md:row-span-2 glass-card p-8 rounded-xl flex flex-col justify-end relative overflow-hidden group shadow-sm bg-white">
              <div class="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-secondary/5 to-transparent"></div>
              <span class="material-symbols-outlined text-secondary text-5xl mb-6">psychology</span>
              <h3 class="text-xl font-bold mb-2 text-on-surface">Neural Semantic Analysis</h3>
              <p class="text-on-surface-variant text-sm">Deep learning models that understand context, nuance, and intent beyond simple keyword matching. Detects linguistic patterns typical of misinformation.</p>
            </div>
            <div class="md:col-span-2 glass-card p-8 rounded-xl flex items-center gap-6 group shadow-sm bg-white">
              <div class="p-4 rounded-lg bg-secondary-container/10 border border-secondary/20">
                <span class="material-symbols-outlined text-secondary text-3xl">verified_user</span>
              </div>
              <div>
                <h3 class="text-lg font-bold mb-1 text-on-surface">Source Credibility Engine</h3>
                <p class="text-on-surface-variant text-sm">Real-time cross-referencing against our proprietary database of 10k+ vetted sources.</p>
              </div>
            </div>
            <div class="glass-card p-6 rounded-xl flex flex-col items-center text-center justify-center group hover:border-primary/50 transition-colors shadow-sm bg-white">
              <span class="material-symbols-outlined text-primary text-4xl mb-3">history_edu</span>
              <h3 class="font-bold mb-1 text-on-surface text-sm">Citation Trace</h3>
              <p class="text-on-surface-variant text-[12px]">Backtrack any claim to its original primary source document.</p>
            </div>
            <div class="glass-card p-6 rounded-xl flex flex-col items-center text-center justify-center group hover:border-primary/50 transition-colors shadow-sm bg-white">
              <span class="material-symbols-outlined text-primary text-4xl mb-3">speed</span>
              <h3 class="font-bold mb-1 text-on-surface text-sm">Sub-Second Audit</h3>
              <p class="text-on-surface-variant text-[12px]">Verify entire 100-page whitepapers in under 5 seconds.</p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section class="bg-slate-50 py-16 border-y border-slate-100">
          <div class="max-w-7xl mx-auto px-6 md:px-12">
            <div class="flex flex-col md:flex-row items-center gap-12">
              <div class="md:w-1/2">
                <h2 class="text-3xl font-bold mb-8 text-on-surface">How Truth Layer Works</h2>
                <div class="space-y-6">
                  <div class="flex gap-4">
                    <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-primary flex items-center justify-center font-bold text-on-primary text-lg">1</div>
                    <div>
                      <h4 class="text-lg font-bold text-primary mb-1">Upload</h4>
                      <p class="text-on-surface-variant text-sm">Drop your PDF, Word doc, or link. Our system ingests the data securely with enterprise-grade encryption.</p>
                    </div>
                  </div>
                  <div class="flex gap-4">
                    <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-secondary flex items-center justify-center font-bold text-on-secondary text-lg">2</div>
                    <div>
                      <h4 class="text-lg font-bold text-secondary mb-1">Extract</h4>
                      <p class="text-on-surface-variant text-sm">AI models parse every single sentence, identifying factual claims, statistics, and causal relationships.</p>
                    </div>
                  </div>
                  <div class="flex gap-4">
                    <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-tertiary flex items-center justify-center font-bold text-on-tertiary text-lg">3</div>
                    <div>
                      <h4 class="text-lg font-bold text-tertiary mb-1">Verify</h4>
                      <p class="text-on-surface-variant text-sm">Claims are cross-checked. You receive a structured report with confidence scores and source citations.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div class="md:w-1/2 flex justify-center">
                <div class="relative glass-card p-4 rounded-xl border border-on-surface/5 shadow-xl bg-white max-w-md">
                  <span className="material-symbols-outlined text-[120px] text-secondary/40 block text-center animate-bounce">search_insights</span>
                  <p className="text-center text-sm font-semibold text-on-surface-variant mt-4">Analyzing claims in real time...</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section class="max-w-7xl mx-auto px-6 md:px-12 py-16" id="pricing">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-on-surface">Simple, Transparent Pricing</h2>
            <p class="text-on-surface-variant text-sm mt-2">Choose the plan that fits your verification volume.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="glass-card p-8 rounded-xl border border-on-surface/5 flex flex-col shadow-sm bg-white">
              <h3 class="text-lg font-bold mb-1 text-on-surface">Free</h3>
              <div class="text-4xl font-bold mb-6 text-on-surface">$0<span class="text-sm font-normal text-on-surface-variant">/mo</span></div>
              <ul class="space-y-3 mb-8 flex-1">
                <li class="flex items-center gap-2 text-sm text-on-surface-variant"><span class="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> 5 Verifications / month</li>
                <li class="flex items-center gap-2 text-sm text-on-surface-variant"><span class="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Standard AI Engine</li>
                <li class="flex items-center gap-2 text-sm text-on-surface-variant"><span class="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Web Sources Only</li>
              </ul>
              <Link to="/register" class="w-full py-2 rounded-lg border border-outline text-center text-on-surface hover:bg-slate-50 transition-colors font-semibold">Get Started</Link>
            </div>
            <div class="glass-card p-8 rounded-xl border-2 border-primary relative flex flex-col scale-105 bg-slate-50 shadow-xl">
              <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Most Popular</div>
              <h3 class="text-lg font-bold mb-1 text-on-surface">Pro</h3>
              <div class="text-4xl font-bold mb-6 text-on-surface">$49<span class="text-sm font-normal text-on-surface-variant">/mo</span></div>
              <ul class="space-y-3 mb-8 flex-1">
                <li class="flex items-center gap-2 text-sm text-on-surface"><span class="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> 100 Verifications / month</li>
                <li class="flex items-center gap-2 text-sm text-on-surface"><span class="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Advanced Neural Analysis</li>
                <li class="flex items-center gap-2 text-sm text-on-surface"><span class="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Multi-Language Support</li>
                <li class="flex items-center gap-2 text-sm text-on-surface"><span class="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Export PDF Reports</li>
              </ul>
              <Link to="/register" class="w-full py-2 rounded-lg bg-primary text-on-primary text-center hover:bg-primary/95 transition-all font-bold">Upgrade to Pro</Link>
            </div>
            <div class="glass-card p-8 rounded-xl border border-on-surface/5 flex flex-col shadow-sm bg-white">
              <h3 class="text-lg font-bold mb-1 text-on-surface">Enterprise</h3>
              <div class="text-4xl font-bold mb-6 text-on-surface">Custom</div>
              <ul class="space-y-3 mb-8 flex-1">
                <li class="flex items-center gap-2 text-sm text-on-surface-variant"><span class="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Unlimited Verifications</li>
                <li class="flex items-center gap-2 text-sm text-on-surface-variant"><span class="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Custom Data Ingestion</li>
                <li class="flex items-center gap-2 text-sm text-on-surface-variant"><span class="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> API Access (V3)</li>
                <li class="flex items-center gap-2 text-sm text-on-surface-variant"><span class="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Dedicated Manager</li>
              </ul>
              <a href="mailto:sales@truthlayer.ai" class="w-full py-2 rounded-lg border border-secondary text-center text-secondary hover:bg-secondary/5 transition-colors font-semibold">Contact Sales</a>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section class="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <div class="bg-surface-container-high rounded-xl p-12 border border-on-surface/5 text-center relative overflow-hidden shadow-lg bg-white">
            <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
            <h2 class="text-3xl font-bold mb-4 text-on-surface">Ready to reveal the truth?</h2>
            <p class="text-on-surface-variant text-sm mb-8 max-w-xl mx-auto">Start your first verification today and join 500+ enterprises making data-driven decisions with confidence.</p>
            <div class="flex justify-center">
              <Link to="/register" class="bg-primary text-on-primary px-8 py-3 rounded-lg font-bold flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-primary/20">
                <span class="material-symbols-outlined">rocket_launch</span>
                Start Free Trial
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Shell */}
      <footer class="w-full py-12 bg-white border-t border-slate-100 mt-16">
        <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6 md:px-12 gap-8">
          <div class="flex flex-col gap-1">
            <span class="font-bold text-primary">Truth Layer AI</span>
            <p class="text-xs text-on-surface-variant max-w-[280px]">Precision in Information. Building the infrastructure of trust for the digital age.</p>
          </div>
          <div class="flex gap-6 flex-wrap justify-center text-xs text-on-surface-variant">
            <a class="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a class="hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a class="hover:text-primary transition-colors" href="#">Security</a>
            <a class="hover:text-primary transition-colors" href="#">API Documentation</a>
          </div>
          <div class="flex gap-4">
            <span class="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">language</span>
            <span class="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">share</span>
          </div>
        </div>
        <div class="max-w-7xl mx-auto px-6 md:px-12 mt-8 text-center md:text-left">
          <p class="text-[11px] text-on-surface-variant opacity-50">© 2026 Truth Layer AI. Precision in Information.</p>
        </div>
      </footer>
    </div>
  );
}
