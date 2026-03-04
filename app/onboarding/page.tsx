"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getUser } from "@/lib/auth";

type Step = 0 | 1 | 2 | 3;

const PRACTICE_AREAS = [
  "Corporate / M&A", "SaaS & Technology", "Real Estate",
  "Employment Law", "IP & Licensing", "Privacy & Data",
  "Litigation Support", "Finance & Banking",
];

const SAMPLE_DOCS = [
  { name: "Master_SaaS_Agreement_2023.docx", size: "142 KB", type: "SaaS Agreement", status: "done" as const },
  { name: "NDA_Template_Mutual.pdf", size: "89 KB", type: "NDA", status: "done" as const },
  { name: "APA_Hartwell_Final.docx", size: "231 KB", type: "Asset Purchase", status: "indexing" as const },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(0);
  const [userName, setUserName] = useState("there");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [uploadedDocs, setUploadedDocs] = useState<typeof SAMPLE_DOCS>([]);
  const [dragging, setDragging] = useState(false);
  const [indexing, setIndexing] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const user = getUser();
    if (!user) { router.push("/login"); return; }
    setUserName(user.name.split(" ")[0]);
    if (!user.isNew) router.push("/");
  }, [router]);

  const toggleArea = (area: string) => {
    setSelectedAreas(prev =>
      prev.includes(area) ? prev.filter(a => a !== area) : [...prev, area]
    );
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    setIndexing(true);
    setTimeout(() => {
      setUploadedDocs(SAMPLE_DOCS);
      setIndexing(false);
    }, 2000);
  };

  const handleSimulateUpload = () => {
    setIndexing(true);
    setTimeout(() => {
      setUploadedDocs(SAMPLE_DOCS);
      setIndexing(false);
    }, 2000);
  };

  const handleFinish = () => {
    setDone(true);
    setTimeout(() => router.push("/"), 1500);
  };

  const STEPS = ["Welcome", "Upload Documents", "Practice Areas", "You're Ready!"];

  return (
    <div style={{
      height: "100vh",
      overflowY: "auto",
      background: "linear-gradient(145deg, #0c0c20 0%, #12123a 50%, #0f0f1f 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 24px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background orbs */}
      <div style={{
        position: "absolute", top: -100, right: -100,
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: -80, left: -80,
        width: 400, height: 400, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 40 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 20, boxShadow: "0 0 20px rgba(99,102,241,0.4)",
        }}>⚖</div>
        <span style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>LexDraft AI</span>
      </div>

      {/* Progress steps */}
      <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 48, width: "100%", maxWidth: 520 }}>
        {STEPS.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : "none" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flexShrink: 0 }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                background: i < step ? "#10b981" : i === step ? "#6366f1" : "rgba(255,255,255,0.1)",
                border: i === step ? "2px solid #818cf8" : "2px solid transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 700, color: "#fff",
                transition: "all 0.3s",
                boxShadow: i === step ? "0 0 16px rgba(99,102,241,0.5)" : "none",
              }}>
                {i < step ? "✓" : i + 1}
              </div>
              <span style={{
                fontSize: 10, fontWeight: 600, color: i <= step ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.25)",
                whiteSpace: "nowrap", textAlign: "center",
              }}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                flex: 1, height: 1,
                background: i < step ? "#10b981" : "rgba(255,255,255,0.1)",
                margin: "0 8px", marginBottom: 22,
                transition: "background 0.3s",
              }} />
            )}
          </div>
        ))}
      </div>

      {/* Card */}
      <div style={{
        width: "100%",
        maxWidth: 520,
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(20px)",
        borderRadius: 24,
        border: "1px solid rgba(255,255,255,0.1)",
        padding: "40px 44px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
      }} className="animate-fadeIn">

        {/* STEP 0: Welcome */}
        {step === 0 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 56, marginBottom: 20 }} className="animate-float">🎉</div>
            <h2 style={{ fontSize: 28, fontWeight: 900, color: "#fff", letterSpacing: "-0.5px", marginBottom: 12 }}>
              Welcome, {userName}!
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.65, marginBottom: 32 }}>
              Let&apos;s set up your private AI drafting platform. We&apos;ll index your firm&apos;s past agreements
              so LexDraft can generate drafts in your exact style.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32, textAlign: "left" }}>
              {[
                { icon: "📁", text: "Upload your firm's past agreements (2 min)" },
                { icon: "🎯", text: "Choose your practice areas" },
                { icon: "✨", text: "Start drafting with AI immediately" },
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 16px",
                  background: "rgba(99,102,241,0.08)",
                  borderRadius: 12,
                  border: "1px solid rgba(99,102,241,0.15)",
                }}>
                  <span style={{ fontSize: 20 }}>{item.icon}</span>
                  <span style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", fontWeight: 500 }}>{item.text}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setStep(1)}
              style={{
                width: "100%", padding: "14px", borderRadius: 12,
                fontSize: 15, fontWeight: 700, border: "none", cursor: "pointer",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "#fff", boxShadow: "0 4px 20px rgba(99,102,241,0.4)",
                fontFamily: "inherit", transition: "all 0.2s",
              }}
            >
              Let&apos;s Get Started →
            </button>
          </div>
        )}

        {/* STEP 1: Upload Documents */}
        {step === 1 && (
          <div>
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-0.3px", marginBottom: 8 }}>
                Upload Previous Documents
              </h2>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>
                Upload your firm&apos;s past agreements to build your private knowledgebase. These become the AI&apos;s source of truth.
              </p>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleFileDrop}
              style={{
                border: `2px dashed ${dragging ? "#6366f1" : "rgba(255,255,255,0.15)"}`,
                borderRadius: 16,
                padding: "36px 24px",
                textAlign: "center",
                background: dragging ? "rgba(99,102,241,0.1)" : "rgba(255,255,255,0.02)",
                cursor: "pointer",
                marginBottom: 16,
                transition: "all 0.2s",
              }}
              onClick={handleSimulateUpload}
            >
              <div style={{ fontSize: 36, marginBottom: 12 }}>{indexing ? "⏳" : "📂"}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "rgba(255,255,255,0.8)", marginBottom: 6 }}>
                {indexing ? "Indexing documents…" : "Drop files here or click to browse"}
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
                {indexing ? "Analyzing clauses and building your knowledgebase" : "Supports .docx, .doc, .pdf — up to 50 MB per file"}
              </div>
            </div>

            {/* Uploaded docs */}
            {uploadedDocs.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }} className="animate-fadeIn">
                {uploadedDocs.map((doc, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "12px 14px",
                    background: "rgba(16,185,129,0.08)",
                    borderRadius: 12,
                    border: "1px solid rgba(16,185,129,0.2)",
                  }}>
                    <span style={{ fontSize: 18 }}>{doc.name.endsWith(".pdf") ? "📕" : "📄"}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.85)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {doc.name}
                      </div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>{doc.type} · {doc.size}</div>
                    </div>
                    <div style={{
                      fontSize: 11.5, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
                      background: doc.status === "done" ? "rgba(16,185,129,0.15)" : "rgba(245,158,11,0.15)",
                      color: doc.status === "done" ? "#34d399" : "#fbbf24",
                      border: `1px solid ${doc.status === "done" ? "rgba(52,211,153,0.3)" : "rgba(251,191,36,0.3)"}`,
                    }}>
                      {doc.status === "done" ? "✓ Indexed" : "⟳ Processing"}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => setStep(2)}
                style={{
                  flex: 1, padding: "13px", borderRadius: 12,
                  fontSize: 14, fontWeight: 700, border: "none", cursor: "pointer",
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "#fff", fontFamily: "inherit",
                  boxShadow: "0 4px 16px rgba(99,102,241,0.35)",
                }}
              >
                {uploadedDocs.length > 0 ? "Continue →" : "Continue with Sample Documents →"}
              </button>
            </div>
            <button
              onClick={() => setStep(2)}
              style={{
                width: "100%", marginTop: 8, padding: "10px",
                background: "none", border: "none", cursor: "pointer",
                fontSize: 13, color: "rgba(255,255,255,0.3)", fontFamily: "inherit",
              }}
            >
              Skip for now
            </button>
          </div>
        )}

        {/* STEP 2: Practice Areas */}
        {step === 2 && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-0.3px", marginBottom: 8 }}>
                Your Practice Areas
              </h2>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>
                Select your primary practice areas so we can personalize your experience.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 28 }}>
              {PRACTICE_AREAS.map(area => {
                const selected = selectedAreas.includes(area);
                return (
                  <button
                    key={area}
                    onClick={() => toggleArea(area)}
                    style={{
                      padding: "12px 14px",
                      borderRadius: 12,
                      border: `1.5px solid ${selected ? "#6366f1" : "rgba(255,255,255,0.1)"}`,
                      background: selected ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.03)",
                      color: selected ? "#818cf8" : "rgba(255,255,255,0.55)",
                      fontSize: 13, fontWeight: selected ? 600 : 500,
                      cursor: "pointer",
                      transition: "all 0.15s",
                      textAlign: "left",
                      fontFamily: "inherit",
                      display: "flex", alignItems: "center", gap: 8,
                    }}
                  >
                    <span style={{
                      width: 16, height: 16, borderRadius: 4,
                      background: selected ? "#6366f1" : "transparent",
                      border: selected ? "none" : "1.5px solid rgba(255,255,255,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 10, color: "#fff", flexShrink: 0,
                    }}>{selected && "✓"}</span>
                    {area}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setStep(3)}
              style={{
                width: "100%", padding: "13px", borderRadius: 12,
                fontSize: 14, fontWeight: 700, border: "none", cursor: "pointer",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "#fff", fontFamily: "inherit",
                boxShadow: "0 4px 16px rgba(99,102,241,0.35)",
              }}
            >
              {selectedAreas.length > 0 ? `Continue with ${selectedAreas.length} area${selectedAreas.length > 1 ? "s" : ""} →` : "Skip →"}
            </button>
          </div>
        )}

        {/* STEP 3: All done */}
        {step === 3 && (
          <div style={{ textAlign: "center" }}>
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: "linear-gradient(135deg, #10b981, #059669)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 34, margin: "0 auto 20px",
              boxShadow: "0 0 32px rgba(16,185,129,0.4)",
            }} className="animate-glow">✓</div>
            <h2 style={{ fontSize: 26, fontWeight: 900, color: "#fff", letterSpacing: "-0.5px", marginBottom: 12 }}>
              You&apos;re all set, {userName}!
            </h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, marginBottom: 32 }}>
              Your private AI legal intelligence platform is ready. Start by exploring the dashboard
              or jump straight into drafting.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 28, textAlign: "left" }}>
              {[
                { icon: "📊", title: "Dashboard", desc: "View stats & activity" },
                { icon: "✍", title: "New Draft", desc: "Generate a clause now" },
                { icon: "🔍", title: "Smart Search", desc: "Search your docs" },
                { icon: "📚", title: "Library", desc: "Browse all documents" },
              ].map((item, i) => (
                <div key={i} style={{
                  padding: "14px",
                  background: "rgba(99,102,241,0.08)",
                  borderRadius: 12,
                  border: "1px solid rgba(99,102,241,0.15)",
                }}>
                  <div style={{ fontSize: 22, marginBottom: 6 }}>{item.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.85)", marginBottom: 2 }}>{item.title}</div>
                  <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.35)" }}>{item.desc}</div>
                </div>
              ))}
            </div>

            <button
              onClick={handleFinish}
              disabled={done}
              style={{
                width: "100%", padding: "14px", borderRadius: 12,
                fontSize: 15, fontWeight: 700, border: "none", cursor: done ? "wait" : "pointer",
                background: done ? "rgba(16,185,129,0.5)" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "#fff", fontFamily: "inherit",
                boxShadow: "0 4px 20px rgba(99,102,241,0.4)",
                transition: "all 0.3s",
              }}
            >
              {done ? "Opening Dashboard…" : "Go to Dashboard →"}
            </button>
          </div>
        )}
      </div>

      {/* Bottom link */}
      <p style={{ marginTop: 32, fontSize: 12, color: "rgba(255,255,255,0.2)" }}>
        <a href="/readme" style={{ color: "rgba(165,180,252,0.5)", textDecoration: "none" }}>
          View product overview
        </a>
      </p>
    </div>
  );
}
