import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import EvidenceDrawer from "../components/EvidenceDrawer";
import SkeletonLoader from "../components/SkeletonLoader";

export default function VerificationResults() {
  const { docId } = useParams();
  const navigate = useNavigate();
  
  const [claims, setClaims] = useState([]);
  const [document, setDocument] = useState(null);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("page"); // page or confidence
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const docRes = await api.get(`/upload-pdf/status/${docId}`);
        setDocument(docRes.data);

        const claimsRes = await api.get(`/claims?document_id=${docId}`);
        setClaims(claimsRes.data);
        if (claimsRes.data.length > 0) {
          setSelectedClaim(claimsRes.data[0]);
        }
      } catch (err) {
        console.error("Error loading verification results", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [docId]);

  const handleClaimClick = (claim) => {
    setSelectedClaim(claim);
  };

  // Filter & Search logic
  const filteredClaims = claims.filter((c) => {
    const matchesSearch = c.claim.toLowerCase().includes(searchTerm.toLowerCase());
    const cStatus = c.verification?.status?.toLowerCase() || "unverified";
    
    if (filterStatus === "all") return matchesSearch;
    if (filterStatus === "verified") return matchesSearch && cStatus === "verified";
    if (filterStatus === "inaccurate") return matchesSearch && cStatus === "inaccurate";
    if (filterStatus === "false") return matchesSearch && cStatus === "false";
    return matchesSearch;
  });

  // Sort logic
  const sortedClaims = [...filteredClaims].sort((a, b) => {
    if (sortOrder === "page") {
      return a.page - b.page;
    } else {
      const confA = a.verification?.confidence || 0;
      const confB = b.verification?.confidence || 0;
      return confB - confA;
    }
  });

  if (loading) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto px-4 py-4">
        <div className="space-y-2">
          <div className="h-7 w-64 bg-slate-200 rounded animate-pulse" />
          <div className="h-3 w-96 bg-slate-100 rounded animate-pulse" />
        </div>
        <div className="glass-card rounded-xl overflow-hidden bg-white shadow-sm">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-4 py-3 w-1/2"></th>
                <th className="px-4 py-3 w-1/6"></th>
                <th className="px-4 py-3 w-1/6"></th>
                <th className="px-4 py-3 w-1/6"></th>
              </tr>
            </thead>
            <tbody>
              <SkeletonLoader variant="table-row" count={6} />
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[calc(100vh-120px)] relative pr-0 md:pr-[400px]">
      {/* Main Table Workspace */}
      <div className="flex-1 px-4 py-2 overflow-y-auto max-w-5xl mx-auto w-full">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-on-surface">Verification Results: {document?.name}</h1>
          <p className="text-xs text-on-surface-variant mt-1">
            AI Scan complete. {claims.length} claims extracted — Verified: {document?.verified_count ?? 0}, Inaccurate: {document?.inaccurate_count ?? 0}, False: {document?.false_count ?? 0}.
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6">
          <div className="flex bg-slate-100 rounded-full p-1 border border-outline-variant/30">
            <button 
              onClick={() => setFilterStatus("all")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${filterStatus === "all" ? "bg-primary text-white shadow" : "text-on-surface-variant hover:text-on-surface"}`}
            >
              All ({claims.length})
            </button>
            <button 
              onClick={() => setFilterStatus("verified")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${filterStatus === "verified" ? "bg-primary text-white shadow" : "text-on-surface-variant hover:text-on-surface"}`}
            >
              Verified ({claims.filter(c => c.verification?.status === "VERIFIED").length})
            </button>
            <button 
              onClick={() => setFilterStatus("inaccurate")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${filterStatus === "inaccurate" ? "bg-primary text-white shadow" : "text-on-surface-variant hover:text-on-surface"}`}
            >
              Inaccurate ({claims.filter(c => c.verification?.status === "INACCURATE").length})
            </button>
            <button 
              onClick={() => setFilterStatus("false")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${filterStatus === "false" ? "bg-primary text-white shadow" : "text-on-surface-variant hover:text-on-surface"}`}
            >
              False ({claims.filter(c => c.verification?.status === "FALSE").length})
            </button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Search Input inside Results */}
            <input 
              className="bg-slate-50 border border-outline-variant/30 rounded-lg py-1.5 px-3 text-xs w-full sm:w-48 placeholder:text-on-surface-variant/50 focus:outline-none"
              placeholder="Filter by keyword..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              className="bg-slate-50 border border-outline-variant/30 rounded-lg py-1.5 px-2 text-xs focus:outline-none cursor-pointer"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="page">Sort: Page Order</option>
              <option value="confidence">Sort: AI Confidence</option>
            </select>
          </div>
        </div>

        {/* Claims Table */}
        <div className="glass-card rounded-xl overflow-hidden shadow-sm bg-white border border-slate-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-outline-variant/30 text-xs">
                <th className="px-4 py-3 font-semibold text-on-surface-variant uppercase tracking-wider">Claim Extraction</th>
                <th className="px-4 py-3 font-semibold text-on-surface-variant uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 font-semibold text-on-surface-variant uppercase tracking-wider">Confidence</th>
                <th className="px-4 py-3 font-semibold text-on-surface-variant uppercase tracking-wider text-right">Sources</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {sortedClaims.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center p-8 text-on-surface-variant/50">No matching claims found.</td>
                </tr>
              ) : (
                sortedClaims.map((claim) => {
                  const statusVal = claim.verification?.status || "UNVERIFIED";
                  const isSelected = selectedClaim?.id === claim.id;
                  
                  let chipColor = "bg-slate-100 text-slate-700 border-slate-200";
                  let dotColor = "bg-slate-400";
                  if (statusVal === "VERIFIED") {
                    chipColor = "bg-emerald-50 text-emerald-700 border-emerald-100";
                    dotColor = "bg-emerald-500";
                  } else if (statusVal === "INACCURATE") {
                    chipColor = "bg-amber-50 text-amber-700 border-amber-100";
                    dotColor = "bg-amber-500";
                  } else if (statusVal === "FALSE") {
                    chipColor = "bg-red-50 text-red-700 border-red-100";
                    dotColor = "bg-red-500 animate-pulse";
                  }

                  return (
                    <tr 
                      key={claim.id}
                      onClick={() => handleClaimClick(claim)}
                      className={`hover:bg-slate-50 transition-colors cursor-pointer group ${isSelected ? "bg-primary-orange/5" : ""}`}
                    >
                      <td className="px-4 py-4">
                        <div className="max-w-md">
                          <p className="text-on-surface font-medium line-clamp-2">"{claim.claim}"</p>
                          <p className="text-[10px] text-on-surface-variant/70 mt-1">Page {claim.page} • Type: {claim.type}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase ${chipColor}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
                          {statusVal}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        {claim.verification ? (
                          <div className="flex flex-col gap-1 w-24">
                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-primary" style={{ width: `${claim.verification.confidence}%` }}></div>
                            </div>
                            <span className="text-[10px] font-bold text-on-surface-variant">{claim.verification.confidence}%</span>
                          </div>
                        ) : (
                          <span className="text-xs text-on-surface-variant/40">Pending</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="text-xs font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                          {claim.verification?.sources?.length || 0}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Evidence Drawer (side panel) */}
      {selectedClaim && (
        <EvidenceDrawer
          claim={selectedClaim}
          docId={docId}
          onClose={() => setSelectedClaim(null)}
          onUpdate={(updatedClaims) => {
            setClaims(updatedClaims);
            const updated = updatedClaims.find((c) => c.id === selectedClaim.id);
            if (updated) setSelectedClaim(updated);
          }}
        />
      )}
    </div>
  );
}
