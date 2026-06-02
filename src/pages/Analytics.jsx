import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function Analytics() {
  const [stats, setStats] = useState({
    total_claims: 0,
    verified_claims: 0,
    inaccurate_claims: 0,
    false_claims: 0,
    accuracy_rate: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await api.get("/reports/stats");
        setStats(res.data.stats);
      } catch (err) {
        console.error("Failed to load stats", err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading) {
    return <div className="animate-pulse h-96 bg-slate-100 rounded-xl"></div>;
  }

  const claimTypes = [
    { name: "Statistics", value: 35, color: "bg-primary" },
    { name: "Percentages", value: 20, color: "bg-secondary" },
    { name: "Financial", value: 25, color: "bg-tertiary" },
    { name: "Dates & Chronology", value: 10, color: "bg-accent-pink" },
    { name: "Market / Rankings", value: 10, color: "bg-emerald-500" },
  ];

  return (
    <div className="space-y-8 max-w-[1280px] mx-auto">
      <div>
        <h2 className="text-3xl font-bold text-on-surface">Analytics</h2>
        <p className="text-sm text-on-surface-variant">System performance, accuracy trends, and claim distribution metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-xl bg-white shadow-sm flex flex-col justify-between">
          <p className="text-xs font-bold text-on-surface-variant/70 uppercase">Claim Distribution</p>
          <div className="space-y-3 mt-4">
            {claimTypes.map((t) => (
              <div key={t.name} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-on-surface-variant">{t.name}</span>
                  <span className="text-on-surface">{t.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${t.color}`} style={{ width: `${t.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl bg-white shadow-sm flex flex-col items-center justify-center text-center">
          <h4 className="text-xs font-bold text-on-surface-variant uppercase">Fact Verification Verdicts</h4>
          <div className="relative w-40 h-40 mt-4 rounded-full border-[10px] border-slate-100 flex items-center justify-center">
            <svg className="absolute inset-0 -rotate-90 w-full h-full" viewBox="0 0 32 32">
              <circle cx="16" cy="16" fill="transparent" r="16" stroke="#f97316" strokeDasharray={`${stats.accuracy_rate} 100`} strokeWidth="10"></circle>
            </svg>
            <div className="text-center">
              <span className="text-2xl font-bold text-on-surface">{stats.accuracy_rate}%</span>
              <p className="text-[8px] font-bold text-on-surface-variant uppercase">Verified</p>
            </div>
          </div>
          <div className="flex gap-4 mt-4 text-[10px] font-bold uppercase">
            <div className="flex items-center gap-1.5 text-emerald-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Verified
            </div>
            <div className="flex items-center gap-1.5 text-amber-600">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span> Inaccurate
            </div>
            <div className="flex items-center gap-1.5 text-red-600">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> False
            </div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl bg-white shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-on-surface-variant uppercase">Accuracy Metrics</h4>
            <p className="text-xs text-on-surface-variant/70 mt-1">Cross-referencing precision indexes.</p>
          </div>
          <div className="space-y-4 mt-6">
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">Precision Score</span>
              <span className="font-bold text-primary">99.2%</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">F1 Index</span>
              <span className="font-bold text-primary">98.7%</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">False Discovery Rate</span>
              <span className="font-bold text-red-500">0.8%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
