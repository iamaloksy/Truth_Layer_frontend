import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../services/api";

/**
 * EvidenceDrawer — slide-out panel that shows full claim evidence detail.
 *
 * Props:
 *   claim        — the claim object (id, claim, type, page, verification)
 *   onClose      — callback to close the drawer
 *   onUpdate     — callback(updatedClaims) when claim is re-verified
 *   docId        — parent document ID, used to re-fetch claims list
 */
export default function EvidenceDrawer({ claim, onClose, onUpdate, docId }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editClaimText, setEditClaimText] = useState(claim.claim);
  const [saving, setSaving] = useState(false);

  if (!claim) return null;

  const ver = claim.verification;
  const status = ver?.status || "UNVERIFIED";
  const explanation = typeof ver?.explanation === "string" && ver.explanation.trim()
    ? ver.explanation.trim()
    : "No explanation available.";

  const statusConfig = {
    VERIFIED: {
      bg: "bg-emerald-50",
      border: "border-emerald-100",
      text: "text-emerald-800",
      dot: "bg-emerald-500",
      label: "Verified",
    },
    INACCURATE: {
      bg: "bg-amber-50",
      border: "border-amber-100",
      text: "text-amber-800",
      dot: "bg-amber-500",
      label: "Inaccurate",
    },
    FALSE: {
      bg: "bg-red-50",
      border: "border-red-100",
      text: "text-red-800",
      dot: "bg-red-500 animate-pulse",
      label: "False",
    },
    UNVERIFIED: {
      bg: "bg-slate-50",
      border: "border-slate-200",
      text: "text-slate-600",
      dot: "bg-slate-400",
      label: "Unverified",
    },
  };

  const cfg = statusConfig[status] || statusConfig.UNVERIFIED;

  const handleCorrectSubmit = async (e) => {
    e.preventDefault();
    if (!editClaimText.trim()) return;
    setSaving(true);
    try {
      await api.put(`/verify/${claim.id}/correct`, { claim_text: editClaimText });
      if (docId && onUpdate) {
        const claimsRes = await api.get(`/claims?document_id=${docId}`);
        onUpdate(claimsRes.data);
        const updated = claimsRes.data.find((c) => c.id === claim.id);
        if (updated) {
          // Trigger a re-render of the selected claim via onUpdate
        }
      }
      setIsEditing(false);
    } catch {
      alert("Failed to update and re-verify claim.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.aside
        key="evidence-drawer"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        className="fixed right-0 top-0 h-screen w-[400px] z-50 flex flex-col bg-white border-l border-slate-200 shadow-2xl pt-20"
        aria-label="Evidence detail panel"
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h2 className="text-xs font-bold text-primary uppercase tracking-widest">Evidence Detail</h2>
            <p className="text-xs text-on-surface-variant">Source Verification Info</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close evidence panel"
            className="p-1.5 hover:bg-slate-100 rounded-full transition-colors text-on-surface-variant active:scale-90"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Original Claim */}
          <section>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-2">Original Claim</p>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-sm leading-relaxed italic text-on-surface">
              "{claim.claim}"
            </div>
            <p className="text-[10px] text-on-surface-variant/60 mt-1.5 pl-1">
              Page {claim.page} · Type: <span className="font-semibold">{claim.type}</span>
            </p>
          </section>

          {/* Status + Confidence */}
          <div className="grid grid-cols-2 gap-3">
            <div className={`p-4 rounded-xl border ${cfg.bg} ${cfg.border} ${cfg.text}`}>
              <p className="text-[9px] font-bold uppercase mb-1 opacity-60">Status</p>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${cfg.dot}`}></span>
                <p className="text-base font-bold">{cfg.label}</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-[9px] font-bold uppercase mb-1 text-on-surface-variant/60">AI Confidence</p>
              <p className="text-base font-bold text-on-surface">{ver?.confidence ?? 0}%</p>
              <div className="h-1 w-full bg-slate-200 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${ver?.confidence ?? 0}%` }} />
              </div>
            </div>
          </div>

          {/* Corrected Fact */}
          {ver && status !== "VERIFIED" && ver.correct_fact && (
            <section>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-2">Correct Fact</p>
              <div className="p-4 rounded-xl bg-orange-500/5 border border-primary/20 text-sm font-semibold text-primary leading-relaxed">
                {ver.correct_fact}
              </div>
            </section>
          )}

          {/* AI Reasoning */}
          <section>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-2">AI Reasoning</p>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-on-surface-variant leading-relaxed">
              {explanation}
            </div>
          </section>

          {/* Sources */}
          <section>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-3">
              Evidence Sources ({ver?.sources?.length ?? 0})
            </p>
            {ver?.sources?.length ? (
              <div className="space-y-3">
                {ver.sources.map((s, idx) => (
                  <a
                    key={idx}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-3 rounded-xl bg-white border border-slate-100 hover:border-primary/40 transition-all shadow-sm"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-bold text-xs text-on-surface line-clamp-1">
                        {s.title || "Web Source"}
                      </p>
                      <span className="text-[9px] font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded shrink-0">
                        {s.match_type || "Direct"}
                      </span>
                    </div>
                    {s.snippet && (
                      <p className="text-[10px] text-on-surface-variant italic mt-1.5 line-clamp-2">
                        "{s.snippet}"
                      </p>
                    )}
                    <p className="text-[9px] text-primary/60 mt-1.5 truncate">{s.url}</p>
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-xs text-on-surface-variant/50 italic">No sources were found.</p>
            )}
          </section>
        </div>

        {/* Footer action */}
        <div className="px-6 py-4 border-t border-slate-100">
          {isEditing ? (
            <form onSubmit={handleCorrectSubmit} className="space-y-2">
              <textarea
                className="w-full text-xs p-3 border border-outline-variant rounded-lg focus:outline-none focus:ring-1 focus:ring-primary bg-slate-50 resize-none"
                rows={3}
                value={editClaimText}
                onChange={(e) => setEditClaimText(e.target.value)}
                disabled={saving}
                placeholder="Enter the corrected claim text..."
              />
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => { setIsEditing(false); setEditClaimText(claim.claim); }}
                  className="px-4 py-2 border border-outline-variant rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:brightness-105 transition-all disabled:opacity-70 flex items-center gap-1"
                >
                  {saving ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[14px]">refresh</span>
                      Re-verifying...
                    </>
                  ) : (
                    "Save & Re-verify"
                  )}
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => { setEditClaimText(claim.claim); setIsEditing(true); }}
              className="w-full py-2.5 rounded-lg bg-primary text-white font-bold hover:brightness-110 transition-all flex items-center justify-center gap-2 text-sm shadow-md shadow-primary/10 active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-[16px] font-bold">edit</span>
              Correct Claim Text
            </button>
          )}
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
