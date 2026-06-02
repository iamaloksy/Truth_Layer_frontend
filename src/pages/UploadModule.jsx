import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function UploadModule() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [docId, setDocId] = useState("");
  const [statusInfo, setStatusInfo] = useState({
    status: "",
    progress: 0,
    claims_count: 0,
    verified_count: 0,
    inaccurate_count: 0,
    false_count: 0
  });

  const fileInputRef = useRef(null);
  const pollTimerRef = useRef(null);

  // Poll status when docId is set
  useEffect(() => {
    if (docId) {
      pollTimerRef.current = setInterval(async () => {
        try {
          const res = await api.get(`/upload-pdf/status/${docId}`);
          setStatusInfo({
            status: res.data.status,
            progress: Math.round(res.data.progress),
            claims_count: res.data.claims_count,
            verified_count: res.data.verified_count,
            inaccurate_count: res.data.inaccurate_count,
            false_count: res.data.false_count
          });

          if (res.data.status === "completed" || res.data.status === "failed") {
            clearInterval(pollTimerRef.current);
            if (res.data.status === "completed") {
              // Dispatch an in-app event for other UI parts (Header) to show a notification.
              try {
                const notifDetail = {
                  document_id: docId,
                  filename: file?.name || res.data.document?.filename || "Document",
                  verified_count: res.data.verified_count || 0,
                  inaccurate_count: res.data.inaccurate_count || 0
                };
                window.dispatchEvent(new CustomEvent("verificationComplete", { detail: notifDetail }));
              } catch (e) {
                // ignore notification errors
              }

              setTimeout(() => {
                navigate(`/app/results/${docId}`);
              }, 1500);
            }
          }
        } catch (err) {
          console.error("Error polling document status", err);
          clearInterval(pollTimerRef.current);
        }
      }, 1500);
    }

    return () => {
      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
    };
  }, [docId, navigate]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    if (!selectedFile.name.endsWith(".pdf")) {
      alert("Please upload a PDF file only.");
      return;
    }
    if (selectedFile.size > 50 * 1024 * 1024) {
      alert("File size exceeds 50MB limit.");
      return;
    }
    setFile(selectedFile);
    triggerUpload(selectedFile);
  };

  const formatUploadError = (error) => {
    const detail = error?.response?.data?.detail;

    if (typeof detail === "string") {
      return detail;
    }

    if (Array.isArray(detail)) {
      return detail
        .map((item) => {
          if (typeof item === "string") {
            return item;
          }

          if (item && typeof item === "object") {
            const location = Array.isArray(item.loc) ? item.loc.join(".") : "request";
            const message = item.msg || "Unknown validation error";
            return `${location}: ${message}`;
          }

          return String(item);
        })
        .join("\n");
    }

    if (detail && typeof detail === "object") {
      return detail.message || JSON.stringify(detail);
    }

    if (error?.response?.data?.message) {
      return error.response.data.message;
    }

    return error?.message || "Failed to upload file.";
  };

  const triggerUpload = async (selectedFile) => {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const res = await api.post("/upload-pdf", formData, {
      });
      setDocId(res.data.document.id);
      setStatusInfo({
        status: res.data.document.status,
        progress: Math.round(res.data.document.progress),
        claims_count: 0,
        verified_count: 0,
        inaccurate_count: 0,
        false_count: 0
      });
    } catch (err) {
      console.error("Upload failed", err?.response?.data || err);
      alert(formatUploadError(err));
      setUploading(false);
      setFile(null);
    }
  };

  return (
    <div className="space-y-8 max-w-[1400px] mx-auto">
      {/* Page Header */}
      <section className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold text-primary tracking-tight">Source Verification</h2>
        <p className="text-sm text-on-surface-variant max-w-2xl">
          Upload your documents for multi-layered AI cross-referencing. We extract claims and verify them against global truth databases in seconds.
        </p>
      </section>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Upload Zone */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => !uploading && fileInputRef.current.click()}
            className={`glass-card rounded-xl p-8 flex flex-col items-center justify-center min-h-[400px] border-dashed border-2 transition-all group cursor-pointer bg-white ${
              isDragOver 
                ? "border-primary-orange bg-orange-500/5 active-dropzone" 
                : "border-primary/20 hover:border-primary-orange"
            }`}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept=".pdf"
              onChange={handleFileChange}
              disabled={uploading}
            />
            
            <div className="w-20 h-20 rounded-xl bg-primary/5 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-[48px]">upload_file</span>
            </div>
            
            <h3 className="text-xl font-bold text-on-surface mb-1 text-center">
              {file ? file.name : "Drag and drop your PDF here"}
            </h3>
            <p className="text-sm text-on-surface-variant text-center max-w-md mb-8">
              Support for academic papers, corporate reports, and news articles up to 50MB.
            </p>
            
            {!uploading && (
              <button className="px-6 py-2.5 bg-slate-100 border border-outline-variant hover:border-primary transition-colors rounded-lg font-semibold text-sm shadow-sm">
                Browse Files
              </button>
            )}

            {/* Sub-instructions */}
            <div className="mt-12 grid grid-cols-3 gap-6 w-full max-w-xl">
              <div className="flex flex-col items-center text-center">
                <span className="material-symbols-outlined text-highlight-pink text-[20px] mb-1">security</span>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Encrypted</p>
              </div>
              <div className="flex flex-col items-center text-center border-x border-outline-variant/20">
                <span className="material-symbols-outlined text-highlight-pink text-[20px] mb-1">bolt</span>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Real-time</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <span className="material-symbols-outlined text-highlight-pink text-[20px] mb-1">fact_check</span>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">99.2% Accuracy</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar / Processing Panel */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Processing Card */}
          {uploading && (
            <div className="glass-card rounded-xl p-6 overflow-hidden relative border border-primary/10 bg-white">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-highlight-pink/5 opacity-50"></div>
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      <span className="material-symbols-outlined text-[24px]">picture_as_pdf</span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm text-on-surface truncate w-40">{file?.name}</h4>
                      <p className="text-[10px] text-on-surface-variant font-bold">
                        {file ? (file.size / (1024 * 1024)).toFixed(1) : 0} MB
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-end text-sm">
                    <p className="font-bold text-primary flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                      {statusInfo.status === "pending" && "Initializing..."}
                      {statusInfo.status === "extracting_claims" && "Extracting Claims..."}
                      {statusInfo.status === "verifying_claims" && "Verifying Claims..."}
                      {statusInfo.status === "completed" && "Analysis Complete!"}
                      {statusInfo.status === "failed" && "Failed"}
                    </p>
                    <span className="font-bold text-on-surface-variant">{statusInfo.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-highlight-pink rounded-full transition-all duration-500 ease-out shadow-[0_0_8px_rgba(249,115,22,0.2)]" 
                      style={{ width: `${statusInfo.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 space-y-2 text-sm">
                  <div className="flex items-center justify-between text-on-surface-variant">
                    <span>Potential Claims Extracted</span>
                    <span className="font-bold text-on-surface">{statusInfo.claims_count}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-xs mt-2">
                    <div className="flex flex-col items-center">
                      <span className="text-on-surface-variant">Verified</span>
                      <span className="font-bold text-on-surface">{statusInfo.verified_count}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-on-surface-variant">Inaccurate</span>
                      <span className="font-bold text-on-surface">{statusInfo.inaccurate_count}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-on-surface-variant">False</span>
                      <span className="font-bold text-on-surface">{statusInfo.false_count}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Configuration Card */}
          <div className="glass-card rounded-xl p-6 bg-white shadow-sm">
            <h4 className="font-bold text-sm text-on-surface mb-4">Analysis Depth</h4>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-outline-variant/30 cursor-pointer hover:border-primary transition-all group">
                <div className="flex flex-col">
                  <span className="font-bold text-sm text-on-surface">Standard Scan</span>
                  <span className="text-[10px] text-on-surface-variant font-bold">Global News &amp; PR</span>
                </div>
                <input 
                  defaultChecked
                  className="form-radio text-primary bg-white border-outline-variant focus:ring-primary h-4 w-4" 
                  name="depth" 
                  type="radio"
                />
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-outline-variant/30 cursor-pointer hover:border-primary transition-all group">
                <div className="flex flex-col">
                  <span className="font-bold text-sm text-on-surface">Deep Forensic</span>
                  <span className="text-[10px] text-on-surface-variant font-bold font-mono">Scientific &amp; Legal</span>
                </div>
                <input 
                  className="form-radio text-primary bg-white border-outline-variant focus:ring-primary h-4 w-4" 
                  name="depth" 
                  type="radio"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
