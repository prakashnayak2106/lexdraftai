"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { getUser } from "@/lib/auth";

type Step = 0 | 1 | 2 | 3;

const PRACTICE_AREAS = [
  { label: "Corporate / M&A", icon: "🏢" },
  { label: "SaaS & Technology", icon: "💻" },
  { label: "Real Estate", icon: "🏠" },
  { label: "Employment Law", icon: "👔" },
  { label: "IP & Licensing", icon: "💡" },
  { label: "Privacy & Data", icon: "🔒" },
  { label: "Litigation Support", icon: "⚖" },
  { label: "Finance & Banking", icon: "🏦" },
];

type UploadedFile = {
  name: string;
  size: string;
  type: string;
  progress: number;
  status: "uploading" | "indexing" | "done" | "error";
};

function guessType(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("nda") || n.includes("confidential")) return "NDA";
  if (n.includes("saas") || n.includes("software") || n.includes("service")) return "SaaS Agreement";
  if (n.includes("apa") || n.includes("purchase") || n.includes("asset")) return "Asset Purchase";
  if (n.includes("employ") || n.includes("offer")) return "Employment Agreement";
  if (n.includes("license") || n.includes("ip")) return "License Agreement";
  if (n.includes("privacy") || n.includes("gdpr")) return "Privacy Policy";
  return "Legal Agreement";
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function OnboardingPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>(0);
  const [userName, setUserName] = useState("there");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragging, setDragging] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const user = getUser();
    if (!user) { router.push("/login"); return; }
    setUserName(user.name.split(" ")[0]);
    if (!user.isNew) router.push("/");
  }, [router]);

  const toggleArea = (label: string) =>
    setSelectedAreas(prev =>
      prev.includes(label) ? prev.filter(a => a !== label) : [...prev, label]
    );

  const processFiles = (rawFiles: File[]) => {
    const newEntries: UploadedFile[] = rawFiles.map(f => ({
      name: f.name,
      size: formatBytes(f.size || Math.random() * 500000 + 50000),
      type: guessType(f.name),
      progress: 0,
      status: "uploading",
    }));

    setFiles(prev => [...prev, ...newEntries]);

    // Animate each file sequentially
    newEntries.forEach((_, idx) => {
      const globalIdx = files.length + idx;
      const delay = idx * 800;

      // Progress animation: uploading
      setTimeout(() => {
        let p = 0;
        const uploadInterval = setInterval(() => {
          p += Math.random() * 18 + 8;
          if (p >= 100) {
            p = 100;
            clearInterval(uploadInterval);
            // Switch to indexing
            setFiles(prev => prev.map((f, i) =>
              i === globalIdx ? { ...f, progress: 100, status: "indexing" } : f
            ));
            // Finish indexing after 1s
            setTimeout(() => {
              setFiles(prev => prev.map((f, i) =>
                i === globalIdx ? { ...f, status: "done" } : f
              ));
            }, 1000 + Math.random() * 500);
          } else {
            setFiles(prev => prev.map((f, i) =>
              i === globalIdx ? { ...f, progress: p } : f
            ));
          }
        }, 120);
      }, delay);
    });
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files || []);
    if (picked.length) processFiles(picked);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = Array.from(e.dataTransfer.files);
    if (dropped.length) processFiles(dropped);
  };

  const handleFinish = () => {
    setDone(true);
    setTimeout(() => router.push("/"), 1500);
  };

  const doneCount = files.filter(f => f.status === "done").length;
  const allDone = files.length > 0 && files.every(f => f.status === "done");

  const STEPS = ["Welcome", "Upload Documents", "Practice Areas", "You're Ready!"];

  return (
    <div style={{
      height: "100vh", overflowY: "auto",
      background: "linear-gradient(145deg, #0c0c20 0%, #12123a 50%, #0f0f1f 100%)",
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: "40px 24px", position: "relative",
    }}>
      {/* Orbs */}
      <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -80, left: -80, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, boxShadow: "0 0 20px rgba(99,102,241,0.4)" }}>⚖</div>
        <span style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>LexDraft AI</span>
      </div>

      {/* Progress stepper */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 36, width: "100%", maxWidth: 560 }}>
        {STEPS.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : "none" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, flexShrink: 0 }}>
              <div style={{
                width: 30, height: 30, borderRadius: "50%",
                background: i < step ? "#10b981" : i === step ? "#6366f1" : "rgba(255,255,255,0.08)",
                border: i === step ? "2px solid #818cf8" : "2px solid transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700, color: "#fff", transition: "all 0.3s",
                boxShadow: i === step ? "0 0 14px rgba(99,102,241,0.55)" : "none",
              }}>
                {i < step ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: 9.5, fontWeight: 600, color: i <= step ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.22)", whiteSpace: "nowrap" }}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{ flex: 1, height: 1, background: i < step ? "#10b981" : "rgba(255,255,255,0.08)", margin: "0 6px", marginBottom: 20, transition: "background 0.3s" }} />
            )}
          </div>
        ))}
      </div>

      {/* Card */}
      <div style={{
        width: "100%", maxWidth: step === 1 ? 580 : 520,
        background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)",
        borderRadius: 24, border: "1px solid rgba(255,255,255,0.1)",
        padding: "36px 40px", boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
        transition: "max-width 0.3s",
      }} className="animate-fadeIn">

        {/* ── STEP 0: Welcome ── */}
        {step === 0 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 52, marginBottom: 16 }} className="animate-float">👋</div>
            <h2 style={{ fontSize: 26, fontWeight: 900, color: "#fff", letterSpacing: "-0.5px", marginBottom: 10 }}>
              Welcome, {userName}!
            </h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: 28, maxWidth: 380, margin: "0 auto 28px" }}>
              You&apos;re a few steps away from having your own private AI that drafts legal agreements in your firm&apos;s exact style — grounded in your own documents.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28, textAlign: "left" }}>
              {[
                { icon: "📁", title: "Upload past agreements", sub: "Your documents become the AI's knowledge base — 2 min setup" },
                { icon: "🎯", title: "Select practice areas", sub: "Personalize the experience to your specialties" },
                { icon: "✨", title: "Start drafting instantly", sub: "Generate clause-level AI drafts grounded in your firm's style" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "13px 16px", background: "rgba(99,102,241,0.08)", borderRadius: 12, border: "1px solid rgba(99,102,241,0.15)" }}>
                  <span style={{ fontSize: 22, marginTop: 1 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: "rgba(255,255,255,0.85)", marginBottom: 2 }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.38)" }}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => setStep(1)} style={{ width: "100%", padding: "14px", borderRadius: 12, fontSize: 15, fontWeight: 700, border: "none", cursor: "pointer", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff", boxShadow: "0 4px 20px rgba(99,102,241,0.4)", fontFamily: "inherit" }}>
              Let&apos;s Set Up Your Platform →
            </button>
          </div>
        )}

        {/* ── STEP 1: Upload ── */}
        {step === 1 && (
          <div>
            <div style={{ marginBottom: 22 }}>
              <h2 style={{ fontSize: 21, fontWeight: 800, color: "#fff", marginBottom: 6 }}>Upload Your Documents</h2>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.65 }}>
                Add your firm&apos;s past agreements — NDAs, SaaS contracts, employment letters, anything. The AI reads them privately and uses them as the source for every future draft.
              </p>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: `2px dashed ${dragging ? "#6366f1" : "rgba(255,255,255,0.15)"}`,
                borderRadius: 16, padding: "28px 24px", textAlign: "center",
                background: dragging ? "rgba(99,102,241,0.1)" : "rgba(255,255,255,0.02)",
                cursor: "pointer", marginBottom: 14, transition: "all 0.2s",
              }}
            >
              <input ref={fileInputRef} type="file" multiple accept=".docx,.doc,.pdf" onChange={handleFilePick} style={{ display: "none" }} />
              <div style={{ fontSize: 32, marginBottom: 10 }}>📂</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.8)", marginBottom: 4 }}>
                {dragging ? "Drop to add files" : "Click to browse or drag & drop"}
              </div>
              <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.28)" }}>
                .docx · .doc · .pdf — up to 50 MB each · multiple files OK
              </div>
            </div>

            {/* File list */}
            {files.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16, maxHeight: 240, overflowY: "auto" }}>
                {files.map((f, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: "12px 14px", border: `1px solid ${f.status === "done" ? "rgba(16,185,129,0.25)" : f.status === "error" ? "rgba(239,68,68,0.25)" : "rgba(255,255,255,0.08)"}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: f.status !== "done" ? 8 : 0 }}>
                      <span style={{ fontSize: 18, flexShrink: 0 }}>{f.name.endsWith(".pdf") ? "📕" : "📄"}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 600, color: "rgba(255,255,255,0.85)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</div>
                        <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.3)" }}>{f.type} · {f.size}</div>
                      </div>
                      <div style={{
                        fontSize: 10.5, fontWeight: 700, padding: "3px 9px", borderRadius: 20, flexShrink: 0,
                        background: f.status === "done" ? "rgba(16,185,129,0.15)" : f.status === "indexing" ? "rgba(99,102,241,0.15)" : "rgba(245,158,11,0.15)",
                        color: f.status === "done" ? "#34d399" : f.status === "indexing" ? "#a5b4fc" : "#fbbf24",
                        border: `1px solid ${f.status === "done" ? "rgba(52,211,153,0.3)" : f.status === "indexing" ? "rgba(165,180,252,0.3)" : "rgba(251,191,36,0.3)"}`,
                      }}>
                        {f.status === "done" ? "✓ Indexed" : f.status === "indexing" ? "⟳ Indexing…" : `${Math.round(f.progress)}%`}
                      </div>
                    </div>
                    {f.status !== "done" && (
                      <div style={{ height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 10, overflow: "hidden" }}>
                        <div style={{
                          height: "100%", borderRadius: 10,
                          background: f.status === "indexing" ? "linear-gradient(90deg, #6366f1, #8b5cf6)" : "linear-gradient(90deg, #f59e0b, #f97316)",
                          width: `${f.status === "indexing" ? 100 : f.progress}%`,
                          transition: "width 0.15s ease",
                        }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Status summary */}
            {files.length > 0 && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, padding: "10px 14px", background: "rgba(99,102,241,0.07)", borderRadius: 10, border: "1px solid rgba(99,102,241,0.15)" }}>
                <span style={{ fontSize: 14 }}>{allDone ? "✅" : "⏳"}</span>
                <span style={{ fontSize: 12.5, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>
                  {allDone
                    ? `${doneCount} document${doneCount > 1 ? "s" : ""} indexed and ready for AI drafting`
                    : `Processing ${files.length - doneCount} of ${files.length} documents…`}
                </span>
                <button onClick={() => fileInputRef.current?.click()} style={{ marginLeft: "auto", fontSize: 11.5, fontWeight: 600, color: "#818cf8", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>
                  + Add more
                </button>
              </div>
            )}

            <button onClick={() => setStep(2)} style={{
              width: "100%", padding: "13px", borderRadius: 12, fontSize: 14, fontWeight: 700,
              border: "none", cursor: "pointer",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff", fontFamily: "inherit", boxShadow: "0 4px 16px rgba(99,102,241,0.35)",
            }}>
              {files.length > 0 ? `Continue with ${doneCount} document${doneCount !== 1 ? "s" : ""} →` : "Continue with sample documents →"}
            </button>
            <button onClick={() => setStep(2)} style={{ width: "100%", marginTop: 8, padding: "9px", background: "none", border: "none", cursor: "pointer", fontSize: 12.5, color: "rgba(255,255,255,0.25)", fontFamily: "inherit" }}>
              Skip — I&apos;ll upload later
            </button>
          </div>
        )}

        {/* ── STEP 2: Practice Areas ── */}
        {step === 2 && (
          <div>
            <div style={{ marginBottom: 22 }}>
              <h2 style={{ fontSize: 21, fontWeight: 800, color: "#fff", marginBottom: 6 }}>Your Practice Areas</h2>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.65 }}>
                Select the areas you work in most. LexDraft will prioritize relevant document types and clause suggestions for you.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 24 }}>
              {PRACTICE_AREAS.map(({ label, icon }) => {
                const sel = selectedAreas.includes(label);
                return (
                  <button key={label} onClick={() => toggleArea(label)} style={{
                    padding: "11px 13px", borderRadius: 12, cursor: "pointer", transition: "all 0.15s",
                    border: `1.5px solid ${sel ? "#6366f1" : "rgba(255,255,255,0.09)"}`,
                    background: sel ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.03)",
                    color: sel ? "#a5b4fc" : "rgba(255,255,255,0.5)",
                    fontSize: 12.5, fontWeight: sel ? 600 : 500, textAlign: "left", fontFamily: "inherit",
                    display: "flex", alignItems: "center", gap: 8,
                  }}>
                    <span style={{ fontSize: 16 }}>{icon}</span>
                    <span>{label}</span>
                    {sel && <span style={{ marginLeft: "auto", fontSize: 11, color: "#818cf8" }}>✓</span>}
                  </button>
                );
              })}
            </div>
            <button onClick={() => setStep(3)} style={{
              width: "100%", padding: "13px", borderRadius: 12, fontSize: 14, fontWeight: 700,
              border: "none", cursor: "pointer", background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff", fontFamily: "inherit", boxShadow: "0 4px 16px rgba(99,102,241,0.35)",
            }}>
              {selectedAreas.length > 0 ? `Save ${selectedAreas.length} area${selectedAreas.length > 1 ? "s" : ""} & Continue →` : "Skip →"}
            </button>
          </div>
        )}

        {/* ── STEP 3: Done ── */}
        {step === 3 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 68, height: 68, borderRadius: "50%", background: "linear-gradient(135deg, #10b981, #059669)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, margin: "0 auto 18px", boxShadow: "0 0 28px rgba(16,185,129,0.45)" }} className="animate-glow">✓</div>
            <h2 style={{ fontSize: 24, fontWeight: 900, color: "#fff", letterSpacing: "-0.4px", marginBottom: 8 }}>
              You&apos;re all set, {userName}!
            </h2>
            <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, marginBottom: 24, maxWidth: 360, margin: "0 auto 24px" }}>
              {doneCount > 0
                ? `${doneCount} document${doneCount > 1 ? "s" : ""} indexed. Your AI is ready to draft in your firm's style.`
                : "Your platform is ready. Add documents from the library to start AI drafting in your firm's exact style."}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24, textAlign: "left" }}>
              {[
                { icon: "✦", title: "New Draft", desc: "Generate a clause with AI right now", href: "/draft" },
                { icon: "⌕", title: "Smart Search", desc: "Search your documents by meaning", href: "/search" },
                { icon: "◈", title: "Risk Analyzer", desc: "Scan any agreement for risk flags", href: "/analyze" },
                { icon: "◎", title: "Counterparty Intel", desc: "Know their playbook before you negotiate", href: "/counterparty" },
              ].map((item, i) => (
                <div key={i} style={{ padding: "13px 14px", background: "rgba(99,102,241,0.08)", borderRadius: 12, border: "1px solid rgba(99,102,241,0.15)" }}>
                  <div style={{ fontSize: 18, color: "#818cf8", marginBottom: 6 }}>{item.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.85)", marginBottom: 2 }}>{item.title}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.32)", lineHeight: 1.4 }}>{item.desc}</div>
                </div>
              ))}
            </div>
            <button onClick={handleFinish} disabled={done} style={{
              width: "100%", padding: "14px", borderRadius: 12, fontSize: 15, fontWeight: 700,
              border: "none", cursor: done ? "wait" : "pointer",
              background: done ? "rgba(16,185,129,0.5)" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff", fontFamily: "inherit", boxShadow: "0 4px 20px rgba(99,102,241,0.4)", transition: "all 0.3s",
            }}>
              {done ? "Opening Dashboard…" : "Go to Dashboard →"}
            </button>
          </div>
        )}
      </div>

      <p style={{ marginTop: 24, fontSize: 11.5, color: "rgba(255,255,255,0.18)" }}>
        <a href="/readme" style={{ color: "rgba(165,180,252,0.4)", textDecoration: "none" }}>View product overview</a>
        {" · "}
        <a href="/login" style={{ color: "rgba(165,180,252,0.4)", textDecoration: "none" }}>Sign out</a>
      </p>
    </div>
  );
}
