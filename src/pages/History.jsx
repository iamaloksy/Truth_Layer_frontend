import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function History() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReports() {
      try {
        const res = await api.get("/reports");
        setReports(res.data);
      } catch (err) {
        console.error("Failed to load reports history", err);
      } finally {
        setLoading(false);
      }
    }
    loadReports();
  }, []);

  const handleExportCSV = async (reportId) => {
    try {
      const response = await api.get(`/reports/${reportId}/export/csv`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `TruthLayer_Report_${reportId}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert("Failed to export CSV.");
    }
  };

  const handleExportPDF = async (reportId) => {
    try {
      const response = await api.get(`/reports/${reportId}/export/pdf`, {
        responseType: "blob",
        headers: { Accept: "text/html" },
      });
      const url = window.URL.createObjectURL(new Blob([response.data], { type: "text/html" }));
      window.open(url, "_blank");
    } catch (err) {
      alert("Failed to open PDF report.");
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-10 bg-slate-200 rounded w-1/4"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(n => <div key={n} className="h-64 bg-slate-200 rounded-xl"></div>)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-[1280px] mx-auto">
      {/* Header & Filter Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold text-primary mb-1">Verification History</h2>
          <p className="text-sm text-on-surface-variant">
            Manage and review your processed documents and <span className="text-accent-pink font-semibold">AI-verified</span> claims.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg border border-slate-200">
          <button className="px-4 py-1.5 bg-white text-on-surface rounded-md text-xs font-semibold shadow-sm">All Files</button>
        </div>
      </div>

      {/* Bento-style Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-white rounded-xl border border-slate-100 p-8">
            <span className="material-symbols-outlined text-slate-300 text-5xl">folder_open</span>
            <p className="text-sm text-on-surface-variant mt-3">No verifications in your history.</p>
            <button 
              onClick={() => navigate("/app/upload")}
              className="mt-4 bg-primary text-white text-xs font-bold px-4 py-2 rounded-lg"
            >
              Verify First PDF
            </button>
          </div>
        ) : (
          reports.map((report) => {
            const accuracy = report.total_claims > 0 
              ? Math.round((report.verified_count / report.total_claims) * 100)
              : 100;
              
            let statusText = "Verified";
            let statusColor = "bg-emerald-50 text-emerald-700 border-emerald-100";
            let dotColor = "bg-emerald-500";
            
            if (report.false_count > 0) {
              statusText = "Disputed";
              statusColor = "bg-red-50 text-red-700 border-red-100";
              dotColor = "bg-red-500";
            } else if (report.inaccurate_count > 0) {
              statusText = "Warnings";
              statusColor = "bg-amber-50 text-amber-700 border-amber-100";
              dotColor = "bg-amber-500";
            }

            return (
              <div key={report.id} className="glass-card p-6 rounded-xl flex flex-col transition-all group bg-white shadow-sm hover:border-primary/30">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <span className="material-symbols-outlined">description</span>
                  </div>
                  <div className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] uppercase font-bold ${statusColor}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
                    <span>{statusText}</span>
                  </div>
                </div>
                
                <h3 className="font-bold text-on-surface text-base mb-1 truncate" title={report.document_name}>
                  {report.document_name}
                </h3>
                <p className="text-xs text-on-surface-variant mb-6">
                  {new Date(report.created_at).toLocaleDateString()}
                </p>
                
                <div className="space-y-4 mb-6 mt-auto">
                  <div className="flex justify-between items-end text-xs">
                    <span className="font-semibold text-on-surface-variant uppercase tracking-wider text-[9px]">AI Score</span>
                    <span className="font-bold text-primary text-base">{accuracy}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${accuracy}%` }}></div>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-accent-pink">
                    <span className="material-symbols-outlined text-[18px]">verified_user</span>
                    <span>{report.verified_count} Claims Verified</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => navigate(`/app/results/${report.document_id}`)}
                    className="w-full py-2 bg-slate-50 border border-outline-variant hover:bg-primary/5 hover:border-primary/30 text-on-surface text-xs rounded-lg font-semibold transition-all flex items-center justify-center gap-1"
                  >
                    Details
                  </button>
                  <button 
                    onClick={() => handleExportCSV(report.id)}
                    className="w-full py-2 bg-slate-50 border border-outline-variant hover:bg-primary/5 hover:border-primary/30 text-on-surface text-xs rounded-lg font-semibold transition-all flex items-center justify-center gap-1"
                  >
                    Export CSV
                  </button>
                  <button 
                    onClick={() => handleExportPDF(report.id)}
                    className="col-span-2 py-2 bg-slate-100 hover:bg-slate-200 text-on-surface text-xs rounded-lg font-bold transition-all flex items-center justify-center gap-1"
                  >
                    Print PDF Report
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
