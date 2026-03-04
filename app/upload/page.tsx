"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import { ATTORNEYS, AGREEMENT_TYPES } from "@/lib/data";

const recentUploads = [
  { name: "NovaTech_SaaS_Final_2023.pdf", attorney: "Sally Chen", type: "SaaS Agreement", status: "Executed", done: true, size: "1.2 MB" },
  { name: "Vexora_APA_v4_Draft.docx", attorney: "Thomas Reed", type: "Asset Purchase Agreement", status: "Template", done: true, size: "842 KB" },
  { name: "Hartwell_NDA_2024_Mutual.docx", attorney: "Jennifer Park", type: "NDA", status: "Executed", done: false, size: "365 KB" },
];

const STATUSES = ["Executed Agreement", "Firm Template / Form", "Negotiated Draft"];

export default function UploadPage() {
  const [attorney, setAttorney] = useState("Sally Chen");
  const [agreementType, setAgreementType] = useState("SaaS Agreement");
  const [docStatus, setDocStatus] = useState("Executed Agreement");
  const [notes, setNotes] = useState("");
  const [dragging, setDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [recentList, setRecentList] = useState(recentUploads);

  const labelStyle: React.CSSProperties = {
    fontSize: 12.5, fontWeight: 700, color: "#374151",
    display: "block", marginBottom: 6,
  };
  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "10px 13px",
    border: "1.5px solid #e2e8f0", borderRadius: 10,
    fontSize: 13, color: "#1e293b", background: "#fff",
    outline: "none", fontFamily: "inherit",
    transition: "border-color 0.15s",
  };

  const handleUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
      if (selectedFile) {
        setRecentList(prev => [
          { name: selectedFile, attorney, type: agreementType, status: docStatus, done: true, size: "~" },
          ...prev,
        ]);
      }
      setTimeout(() => setSuccess(false), 3000);
    }, 2000);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) setSelectedFile(file.name);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setSelectedFile(file.name);
  };

  return (
    <>
      <TopBar title="Upload Documents" subtitle="Index new documents into the private Knowledgebase" />
      <div style={{ flex: 1, overflowY: "auto", padding: "28px", background: "#f0f2ff" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>

          {/* Drop zone */}
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => document.getElementById("file-input")?.click()}
            style={{
              border: `2px dashed ${dragging ? "#6366f1" : selectedFile ? "#10b981" : "#c7d2fe"}`,
              borderRadius: 20,
              padding: "44px 32px",
              textAlign: "center",
              background: dragging ? "#eef2ff" : selectedFile ? "#f0fdf4" : "#fff",
              cursor: "pointer",
              marginBottom: 20,
              transition: "all 0.2s",
              boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            }}
          >
            <input
              id="file-input"
              type="file"
              accept=".docx,.doc,.pdf"
              onChange={handleFileInput}
              style={{ display: "none" }}
            />
            <div style={{
              width: 56, height: 56, borderRadius: 16, margin: "0 auto 16px",
              background: dragging ? "#e0e7ff" : selectedFile ? "#dcfce7" : "linear-gradient(135deg, #eef2ff, #e0e7ff)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24,
              border: `1px solid ${dragging ? "#c7d2fe" : selectedFile ? "#86efac" : "#c7d2fe"}`,
              transition: "all 0.2s",
            }}>
              {selectedFile ? "✓" : "📂"}
            </div>
            {selectedFile ? (
              <>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#15803d", marginBottom: 4 }}>
                  {selectedFile}
                </div>
                <div style={{ fontSize: 13, color: "#64748b" }}>
                  Click to change file
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#1e293b", marginBottom: 6 }}>
                  {dragging ? "Drop to upload" : "Drop files here or click to browse"}
                </div>
                <div style={{ fontSize: 13, color: "#94a3b8" }}>
                  Supports .docx, .doc, .pdf — up to 50 MB per file
                </div>
              </>
            )}
          </div>

          {/* Tag form */}
          <div style={{
            background: "#fff", borderRadius: 20, padding: "24px 26px",
            border: "1px solid #e8edf5",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            marginBottom: 24,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "linear-gradient(135deg, #eef2ff, #e0e7ff)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 17,
              }}>🏷</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>Tag Document</div>
                <div style={{ fontSize: 11.5, color: "#94a3b8" }}>Add metadata to index the document correctly</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <div>
                <label style={labelStyle}>Attorney</label>
                <select
                  value={attorney}
                  onChange={e => setAttorney(e.target.value)}
                  style={{ ...inputStyle, cursor: "pointer" }}
                  onFocus={e => { e.currentTarget.style.borderColor = "#6366f1"; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "#e2e8f0"; }}
                >
                  {ATTORNEYS.map(a => <option key={a.id}>{a.name}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Agreement Type</label>
                <select
                  value={agreementType}
                  onChange={e => setAgreementType(e.target.value)}
                  style={{ ...inputStyle, cursor: "pointer" }}
                  onFocus={e => { e.currentTarget.style.borderColor = "#6366f1"; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "#e2e8f0"; }}
                >
                  {AGREEMENT_TYPES.map(t => <option key={t.id}>{t.label}</option>)}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Document Status</label>
              <select
                value={docStatus}
                onChange={e => setDocStatus(e.target.value)}
                style={{ ...inputStyle, cursor: "pointer" }}
                onFocus={e => { e.currentTarget.style.borderColor = "#6366f1"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "#e2e8f0"; }}
              >
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: 22 }}>
              <label style={labelStyle}>Notes <span style={{ fontWeight: 400, color: "#94a3b8" }}>(optional)</span></label>
              <input
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="e.g. Favorable indemnification outcome, use as primary reference"
                style={inputStyle}
                onFocus={e => { e.currentTarget.style.borderColor = "#6366f1"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "#e2e8f0"; }}
              />
            </div>

            <button
              onClick={handleUpload}
              disabled={uploading}
              style={{
                padding: "12px 24px", borderRadius: 12, fontSize: 13.5, fontWeight: 700,
                border: "none", cursor: uploading ? "wait" : "pointer", transition: "all 0.25s",
                background: success
                  ? "linear-gradient(135deg, #10b981, #059669)"
                  : uploading
                  ? "#e2e8f0"
                  : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: uploading ? "#94a3b8" : "#fff",
                boxShadow: success
                  ? "0 4px 14px rgba(16,185,129,0.3)"
                  : uploading
                  ? "none"
                  : "0 4px 14px rgba(99,102,241,0.3)",
                display: "flex", alignItems: "center", gap: 8,
                fontFamily: "inherit",
              }}
            >
              {uploading ? (
                <>
                  <div style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff" }} className="animate-spin" />
                  Uploading & Indexing…
                </>
              ) : success ? "✓ Uploaded & Indexed!" : "↑ Upload to Knowledgebase"}
            </button>
          </div>

          {/* How it works */}
          <div style={{
            background: "linear-gradient(135deg, #eef2ff, #f5f3ff)",
            borderRadius: 16, padding: "16px 20px",
            border: "1px solid #c7d2fe",
            marginBottom: 24,
            display: "flex", gap: 16, alignItems: "flex-start",
          }}>
            <span style={{ fontSize: 22, flexShrink: 0 }}>🧠</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1e1b4b", marginBottom: 4 }}>
                How indexing works
              </div>
              <p style={{ fontSize: 12.5, color: "#4338ca", lineHeight: 1.6 }}>
                Uploaded documents are chunked, embedded, and stored in your private vector database.
                Every clause becomes searchable and available as a drafting reference — only accessible
                within your firm&apos;s secure instance.
              </p>
            </div>
          </div>

          {/* Recent uploads */}
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 12 }}>
              Recently Indexed
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {recentList.map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "14px 18px",
                  background: "#fff",
                  border: "1px solid #e8edf5",
                  borderRadius: 16,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                  transition: "all 0.15s",
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)"; }}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                    background: item.name.endsWith(".pdf") ? "#fef2f2" : "#eef2ff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18,
                    border: `1px solid ${item.name.endsWith(".pdf") ? "#fecaca" : "#c7d2fe"}`,
                  }}>
                    {item.name.endsWith(".pdf") ? "📕" : "📄"}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: "#1e293b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: 11.5, color: "#94a3b8", marginTop: 2 }}>
                      {item.attorney} · {item.type} · {item.status}
                    </div>
                  </div>
                  <div style={{
                    fontSize: 11.5, fontWeight: 700, padding: "4px 12px", borderRadius: 20, whiteSpace: "nowrap",
                    background: item.done ? "#f0fdf4" : "#eef2ff",
                    color: item.done ? "#15803d" : "#6366f1",
                    border: `1px solid ${item.done ? "#bbf7d0" : "#c7d2fe"}`,
                  }}>
                    {item.done ? "✓ Indexed" : "⟳ Processing"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
