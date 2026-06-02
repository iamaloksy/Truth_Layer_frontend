import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total_claims: 0,
    verified_claims: 0,
    inaccurate_claims: 0,
    false_claims: 0,
    accuracy_rate: 0
  });
  const [trends, setTrends] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fake interactive scanner state
  const [scannerProgress, setScannerProgress] = useState(65);

  useEffect(() => {
    async function fetchData() {
      try {
        const statsRes = await api.get("/reports/stats");
        setStats(statsRes.data.stats);
        setTrends(statsRes.data.trends);

        const reportsRes = await api.get("/reports");
        setReports(reportsRes.data);
      } catch (err) {
        console.error("Error loading dashboard data", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();

    // Scanner animation loop
    const interval = setInterval(() => {
      setScannerProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 5) - 2;
        return next > 95 ? 65 : next < 55 ? 65 : next;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse space-y-8">
        <div className="h-10 bg-slate-200 rounded w-1/4"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(n => <div key={n} className="h-28 bg-slate-200 rounded-xl"></div>)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-72 bg-slate-200 rounded-xl"></div>
          <div className="h-72 bg-slate-200 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-[1400px] mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-on-surface tracking-tight">Intelligence Dashboard</h2>
          <p className="text-sm text-on-surface-variant max-w-2xl mt-1">Real-time verification metrics and automated claim analysis summary for your active datasets.</p>
        </div>
        <Link 
          to="/app/upload" 
          className="gradient-cta text-white font-bold py-2.5 px-6 rounded-lg shadow-md hover:brightness-105 active:scale-95 transition-all flex items-center gap-2 text-sm"
        >
          <span className="material-symbols-outlined text-sm font-bold">upload_file</span>
          Start New Verification
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 rounded-xl relative overflow-hidden bg-white shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-primary/10 rounded text-primary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>fact_check</span>
            </div>
            <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded font-bold">+12%</span>
          </div>
          <p className="text-xs font-semibold text-on-surface-variant/70 uppercase tracking-wider">Total Claims</p>
          <h3 className="text-3xl font-bold text-on-surface mt-1">{stats.total_claims}</h3>
        </div>

        <div className="glass-card p-6 rounded-xl relative overflow-hidden bg-white shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-emerald-50 rounded text-emerald-600 border border-emerald-100">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
            <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold">
              {stats.total_claims > 0 ? Math.round((stats.verified_claims / stats.total_claims) * 100) : 0}%
            </span>
          </div>
          <p className="text-xs font-semibold text-on-surface-variant/70 uppercase tracking-wider">Verified Claims</p>
          <h3 className="text-3xl font-bold text-emerald-600 mt-1">{stats.verified_claims}</h3>
        </div>

        <div className="glass-card p-6 rounded-xl relative overflow-hidden bg-white shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-amber-50 rounded text-amber-600 border border-amber-100">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
            </div>
            <span className="text-[10px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded font-bold">
              {stats.total_claims > 0 ? Math.round((stats.inaccurate_claims / stats.total_claims) * 100) : 0}%
            </span>
          </div>
          <p className="text-xs font-semibold text-on-surface-variant/70 uppercase tracking-wider">Inaccurate</p>
          <h3 className="text-3xl font-bold text-amber-600 mt-1">{stats.inaccurate_claims}</h3>
        </div>

        <div className="glass-card p-6 rounded-xl relative overflow-hidden bg-white shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-red-50 rounded text-red-600 border border-red-100">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>cancel</span>
            </div>
            <span className="text-[10px] text-red-600 bg-red-50 px-2 py-0.5 rounded font-bold">
              {stats.total_claims > 0 ? Math.round((stats.false_claims / stats.total_claims) * 100) : 0}%
            </span>
          </div>
          <p className="text-xs font-semibold text-on-surface-variant/70 uppercase tracking-wider">False Claims</p>
          <h3 className="text-3xl font-bold text-red-600 mt-1">{stats.false_claims}</h3>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trends Chart */}
        <div className="lg:col-span-2 glass-card rounded-xl p-6 bg-white shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="text-lg font-bold text-on-surface">Verification Trends</h4>
              <p className="text-xs text-on-surface-variant">Confidence scoring over processed reports</p>
            </div>
            <div className="flex bg-slate-100 p-1 rounded-lg">
              <button className="px-3 py-1 rounded text-xs font-bold bg-white shadow-sm text-primary">Overview</button>
            </div>
          </div>
          <div className="h-64 relative flex items-end gap-2 px-2 border-b border-l border-slate-100 pb-2">
            {trends.length === 0 ? (
              <div className="absolute inset-0 flex items-center justify-center text-xs text-on-surface-variant/50">
                Upload reports to see trends.
              </div>
            ) : (
              <div className="w-full h-full flex items-end justify-between gap-4">
                {trends.map((item, index) => {
                  const maxVal = Math.max(...trends.map(t => t.verified + t.inaccurate + t.false), 1);
                  const total = item.verified + item.inaccurate + item.false;
                  const height = total > 0 ? `${(total / maxVal) * 90}%` : "10%";
                  
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center h-full justify-end">
                      <div className="w-full flex flex-col justify-end rounded-t-md overflow-hidden" style={{ height }}>
                        {item.verified > 0 && <div className="bg-emerald-500 w-full" style={{ height: `${(item.verified / total) * 100}%` }} title={`Verified: ${item.verified}`} />}
                        {item.inaccurate > 0 && <div className="bg-amber-500 w-full" style={{ height: `${(item.inaccurate / total) * 100}%` }} title={`Inaccurate: ${item.inaccurate}`} />}
                        {item.false > 0 && <div className="bg-red-500 w-full" style={{ height: `${(item.false / total) * 100}%` }} title={`False: ${item.false}`} />}
                      </div>
                      <span className="text-[10px] text-on-surface-variant truncate w-16 text-center mt-2">{item.name.replace('.pdf', '')}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Accuracy pie indicator */}
        <div className="glass-card rounded-xl p-6 flex flex-col ai-accent shadow-sm">
          <h4 className="text-lg font-bold text-on-surface mb-6">AI Accuracy</h4>
          <div className="flex-1 flex flex-col justify-center items-center">
            <div className="relative w-44 h-44 rounded-full border-[10px] border-slate-100 flex items-center justify-center">
              <svg className="absolute inset-0 -rotate-90 w-full h-full" viewBox="0 0 32 32">
                <circle 
                  cx="16" 
                  cy="16" 
                  fill="transparent" 
                  r="16" 
                  stroke="#f97316" 
                  strokeDasharray={`${stats.accuracy_rate} 100`} 
                  strokeWidth="10"
                ></circle>
              </svg>
              <div className="bg-white rounded-full w-28 h-28 flex flex-col items-center justify-center z-10 shadow-md">
                <span className="text-4xl font-bold text-primary">{stats.accuracy_rate}%</span>
                <span className="text-[10px] font-bold text-secondary tracking-wider mt-0.5">VERIFIED RATE</span>
              </div>
            </div>
            <div className="w-full mt-6 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary-orange"></div>
                  <span className="text-on-surface-variant">Confirmed True</span>
                </div>
                <span className="font-bold text-on-surface">{stats.accuracy_rate}%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
                  <span className="text-on-surface-variant">Flagged / False / Inaccurate</span>
                </div>
                <span className="font-bold text-on-surface">{Math.max(0, Math.round(100 - stats.accuracy_rate))}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity & Scanner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-xl overflow-hidden bg-white shadow-sm flex flex-col">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h4 className="text-base font-bold text-on-surface">Recent Reports</h4>
            <Link to="/app/history" className="text-secondary font-bold text-xs hover:underline">VIEW ALL</Link>
          </div>
          <div className="divide-y divide-slate-100 flex-1">
            {reports.length === 0 ? (
              <div className="p-8 text-center text-sm text-on-surface-variant/50">
                No verified documents yet. Upload a PDF to get started!
              </div>
            ) : (
              reports.slice(0, 3).map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => navigate(`/app/results/${item.document_id}`)}
                  className="p-6 hover:bg-slate-50 transition-colors group cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                      <span className="material-symbols-outlined">description</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-4">
                        <h5 className="font-bold text-sm text-on-surface truncate group-hover:text-primary transition-colors">
                          {item.document_name}
                        </h5>
                        <span className="text-xs text-on-surface-variant/60 shrink-0">
                          {new Date(item.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant mt-1">
                        AI detected {item.total_claims} claims. {item.verified_count} verified, {item.inaccurate_count} inaccurate, {item.false_count} false.
                      </p>
                      <div className="flex gap-2 mt-3">
                        <span className={`text-[9px] px-2 py-0.5 rounded border uppercase font-bold ${
                          item.false_count > 0 
                            ? "bg-red-50 text-red-700 border-red-100" 
                            : item.inaccurate_count > 0 
                            ? "bg-amber-50 text-amber-700 border-amber-100" 
                            : "bg-emerald-50 text-emerald-700 border-emerald-100"
                        }`}>
                          {item.false_count > 0 ? "Disputed Claims" : item.inaccurate_count > 0 ? "Warning" : "Fully Verified"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Active Scanner Widget */}
        <div className="glass-card rounded-xl p-6 ai-accent flex flex-col shadow-sm">
          <h4 className="text-xs font-bold text-secondary tracking-widest mb-4 uppercase">ACTIVE SCANNER</h4>
          <div className="relative h-32 w-full bg-slate-50 rounded-xl mb-4 overflow-hidden flex items-center justify-center border border-slate-100 shadow-inner">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-secondary/30 animate-pulse"></div>
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary shadow-[0_0_10px_rgba(157,67,0,0.5)] animate-bounce"></div>
            </div>
            <div className="z-10 text-center">
              <span className="text-[10px] text-primary-orange mb-1 block uppercase font-bold tracking-widest">Global Sourcing</span>
              <div className="flex items-center gap-1.5 justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping"></span>
                <span className="text-xs font-bold text-on-surface">NEURAL MESH ACTIVE</span>
              </div>
            </div>
          </div>
          <div className="space-y-3 mt-auto">
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">Sources Indexed</span>
              <span className="text-on-surface font-bold">14.2M</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-primary h-full transition-all duration-1000" 
                style={{ width: `${scannerProgress}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">API Latency</span>
              <span className="text-primary font-bold">42ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
