"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import { DOCUMENTS, RISK_ANALYSES, type RiskLevel, type RiskFinding } from "@/lib/data";

const riskMeta: Record<RiskLevel, { label: string; color: string; bg: string; border: string; icon: string }> = {
  high:   { label: "High Risk",   color: "#dc2626", bg: "#fef2f2", border: "#fecaca", icon: "⚠" },
  medium: { label: "Medium Risk", color: "#d97706", bg: "#fffbeb", border: "#fde68a", icon: "◈" },
  ok:     { label: "OK",          color: "#15803d", bg: "#f0fdf4", border: "#bbf7d0", icon: "✓" },
};

const attColors: Record<string, { bg: string; text: string }> = {
  "Sally Chen":     { bg: "#eef2ff", text: "#4f46e5" },
  "Thomas Reed":    { bg: "#f1f5f9", text: "#475569" },
  "Jennifer Park":  { bg: "#fffbeb", text: "#d97706" },
  "Michael Torres": { bg: "#f0fdf4", text: "#15803d" },
  "Rachel Kim":     { bg: "#eff6ff", text: "#2563eb" },
};

function overallScore(findings: RiskFinding[]): { score: number; label: string; color: string } {
  const highCount = findings.filter(f => f.risk === "high").length;
  const medCount = findings.filter(f => f.risk === "medium").length;
  const score = Math.max(0, 100 - highCount * 22 - medCount * 8);
  if (score >= 85) return { score, label: "Low Risk", color: "#15803d" };
  if (score >= 65) return { score, label: "Moderate Risk", color: "#d97706" };
  return { score, label: "High Risk", color: "#dc2626" };
}

export default function AnalyzePage() {
  const [selectedDoc, setSelectedDoc] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const [findings, setFindings] = useState<RiskFinding[] | null>(null);
  const [analyzedDoc, setAnalyzedDoc] = useState<number | null>(null);

  const doc = DOCUMENTS.find(d => d.id === Number(selectedDoc));

  const runAnalysis = () => {
    if (!selectedDoc) return;
    setLoading(true);
    setFindings(null);
    setAnalyzedDoc(null);
    setTimeout(() => {
      const result = RISK_ANALYSES[Number(selectedDoc)];
      if (result) {
        setFindings(result);
      } else {
        // Generic fallback
        setFindings([
          { section: "Indemnification", risk: "medium", finding: "Indemnification scope appears limited to third-party IP claims only. Broader breach scenarios may not be covered.", recommendation: "Consider expanding indemnification to cover material breach obligations." },
          { section: "Limitation of Liability", risk: "ok", finding: "Standard fee-based cap in place. Consequential damages exclusion is mutual.", recommendation: "No action needed." },
          { section: "Confidentiality", risk: "medium", finding: "Confidentiality survival period not explicitly defined. May default to statutory limits.", recommendation: "Specify an explicit survival period of at least 3 years post-termination." },
          { section: "Governing Law", risk: "ok", finding: "Governing law clause is clear and enforceable. Dispute resolution mechanism specified.", recommendation: "No action needed." },
        ]);
      }
      setAnalyzedDoc(Number(selectedDoc));
      setLoading(false);
    }, 1800 + Math.random() * 600);
  };

  const docObj = DOCUMENTS.find(d => d.id === analyzedDoc);
  const overview = findings ? overallScore(findings) : null;
  const highCount = findings?.filter(f => f.risk === "high").length ?? 0;
  const medCount = findings?.filter(f => f.risk === "medium").length ?? 0;
  const okCount = findings?.filter(f => f.risk === "ok").length ?? 0;

  return (
    <>
      <TopBar
        title="Clause Risk Analyzer"
        subtitle="Select a document to get an AI risk assessment of every clause"
      />

      <div style={{ flex: 1, overflowY: "auto", padding: "28px", background: "#f0f2ff" }}>

        {/* Document picker */}
        <div style={{
          background: "#fff", borderRadius: 16, padding: "22px 24px",
          border: "1px solid #e8eaf0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)", marginBottom: 20,
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#94a3b8", marginBottom: 16 }}>
            Select Document to Analyze
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
            <div style={{ flex: 1 }}>
              <select
                value={selectedDoc}
                onChange={e => { setSelectedDoc(e.target.value ? Number(e.target.value) : ""); setFindings(null); }}
                style={{
                  width: "100%", padding: "11px 14px", border: "1.5px solid #e2e8f0",
                  borderRadius: 10, fontSize: 13, color: selectedDoc ? "#1e293b" : "#94a3b8",
                  background: "#fff", outline: "none", cursor: "pointer",
                }}
              >
                <option value="">Select a document from the library…</option>
                {DOCUMENTS.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.name} — {d.attorney} · {d.type}
                  </option>
                ))}
              </select>
              {doc && (
                <div style={{ marginTop: 8, display: "flex", gap: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 12, background: attColors[doc.attorney]?.bg, color: attColors[doc.attorney]?.text }}>
                    {doc.attorney}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 12, background: "#f1f5f9", color: "#475569" }}>
                    {doc.type}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 12, background: "#f8fafc", color: "#94a3b8", border: "1px solid #e2e8f0" }}>
                    {doc.date}
                  </span>
                </div>
              )}
            </div>
            <button
              onClick={runAnalysis}
              disabled={!selectedDoc || loading}
              style={{
                padding: "11px 24px", borderRadius: 10, fontSize: 13.5, fontWeight: 700,
                border: "none", cursor: selectedDoc && !loading ? "pointer" : "not-allowed",
                background: selectedDoc && !loading
                  ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                  : "#e2e8f0",
                color: selectedDoc && !loading ? "#fff" : "#94a3b8",
                boxShadow: selectedDoc && !loading ? "0 4px 14px rgba(99,102,241,0.35)" : "none",
                transition: "all 0.2s", whiteSpace: "nowrap",
              }}
            >
              {loading ? "Analyzing…" : "◈ Analyze Clauses"}
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div style={{
            background: "#fff", borderRadius: 16, padding: "40px 28px",
            border: "1px solid #e8eaf0", textAlign: "center",
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: "50%", margin: "0 auto 18px",
              border: "3px solid #e2e8f0", borderTopColor: "#f59e0b",
              animation: "spin 0.8s linear infinite",
            }} />
            <p style={{ fontSize: 14, fontWeight: 600, color: "#1e293b", marginBottom: 6 }}>
              Analyzing clause risk…
            </p>
            <p style={{ fontSize: 12.5, color: "#94a3b8", lineHeight: 1.6 }}>
              Reviewing indemnification, liability, termination, and confidentiality provisions
              against firm standards and common negotiation patterns.
            </p>
          </div>
        )}

        {/* Results */}
        {findings && !loading && overview && docObj && (
          <>
            {/* Overview */}
            <div style={{
              background: "#fff", borderRadius: 16, padding: "24px 26px",
              border: "1px solid #e8eaf0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
              marginBottom: 16, display: "flex", gap: 24, alignItems: "center",
            }}>
              {/* Score ring */}
              <div style={{ flexShrink: 0, position: "relative", width: 90, height: 90 }}>
                <svg width="90" height="90" viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r="38" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                  <circle
                    cx="45" cy="45" r="38" fill="none"
                    stroke={overview.color} strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 38 * overview.score / 100} ${2 * Math.PI * 38}`}
                    strokeLinecap="round"
                    transform="rotate(-90 45 45)"
                  />
                </svg>
                <div style={{
                  position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ fontSize: 18, fontWeight: 800, color: overview.color, lineHeight: 1 }}>
                    {overview.score}
                  </span>
                  <span style={{ fontSize: 9, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    /100
                  </span>
                </div>
              </div>

              {/* Text summary */}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: "#94a3b8", marginBottom: 4 }}>
                  Risk Assessment
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: overview.color, marginBottom: 8, letterSpacing: "-0.3px" }}>
                  {overview.label}
                </div>
                <div style={{ fontSize: 12.5, color: "#64748b", lineHeight: 1.5 }}>
                  {docObj.name} — {docObj.type}
                </div>
                <div style={{ fontSize: 11.5, color: "#94a3b8", marginTop: 4 }}>
                  Analyzed {findings.length} sections · {docObj.attorney} · {docObj.date}
                </div>
              </div>

              {/* Risk counts */}
              <div style={{ display: "flex", gap: 12, flexShrink: 0 }}>
                {[
                  { title: "High",   count: highCount, meta: riskMeta.high },
                  { title: "Medium", count: medCount,  meta: riskMeta.medium },
                  { title: "OK",     count: okCount,   meta: riskMeta.ok },
                ].map(r => (
                  <div key={r.title} style={{
                    textAlign: "center", padding: "12px 16px", borderRadius: 12,
                    background: r.meta.bg, border: `1px solid ${r.meta.border}`,
                    minWidth: 64,
                  }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: r.meta.color }}>{r.count}</div>
                    <div style={{ fontSize: 10.5, fontWeight: 700, color: r.meta.color, opacity: 0.8, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      {r.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Finding cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {findings.map((finding, i) => {
                const meta = riskMeta[finding.risk];
                return (
                  <div
                    key={i}
                    style={{
                      background: "#fff", borderRadius: 16,
                      border: `1px solid ${finding.risk === "ok" ? "#e8eaf0" : meta.border}`,
                      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                      borderLeft: `4px solid ${meta.color}`,
                      overflow: "hidden",
                    }}
                  >
                    {/* Card header */}
                    <div style={{
                      padding: "14px 20px",
                      display: "flex", alignItems: "center", gap: 12,
                      background: finding.risk === "ok" ? "#fff" : meta.bg,
                      borderBottom: `1px solid ${finding.risk === "ok" ? "#f1f5f9" : meta.border}`,
                    }}>
                      <span style={{
                        width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                        background: meta.color, color: "#fff",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 13, fontWeight: 700,
                      }}>
                        {meta.icon}
                      </span>
                      <div style={{ flex: 1 }}>
                        <span style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>
                          {finding.section}
                        </span>
                      </div>
                      <span style={{
                        fontSize: 11, fontWeight: 700, padding: "3px 12px", borderRadius: 20,
                        background: finding.risk === "ok" ? meta.bg : "#fff",
                        color: meta.color, border: `1px solid ${meta.border}`,
                      }}>
                        {meta.label}
                      </span>
                    </div>

                    {/* Card body */}
                    <div style={{ padding: "16px 20px" }}>
                      <div style={{ marginBottom: 14 }}>
                        <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.7px", color: "#94a3b8", marginBottom: 6 }}>
                          Finding
                        </div>
                        <p style={{ fontSize: 13.5, color: "#334155", lineHeight: 1.65 }}>
                          {finding.finding}
                        </p>
                      </div>
                      <div style={{
                        padding: "12px 14px", borderRadius: 10,
                        background: "#f8fafc", border: "1px solid #e8eaf0",
                        display: "flex", gap: 10, alignItems: "flex-start",
                      }}>
                        <span style={{ color: "#6366f1", fontSize: 16, flexShrink: 0, marginTop: 1 }}>→</span>
                        <div>
                          <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.7px", color: "#6366f1", marginBottom: 4 }}>
                            Recommendation
                          </div>
                          <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.6 }}>
                            {finding.recommendation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Export actions */}
            <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
              <button style={{
                padding: "9px 18px", borderRadius: 9, fontSize: 13, fontWeight: 600,
                background: "#0d1117", color: "#fff", border: "none", cursor: "pointer",
              }}>
                Export Risk Report
              </button>
              <button style={{
                padding: "9px 18px", borderRadius: 9, fontSize: 13, fontWeight: 600,
                background: "#fff", color: "#475569", border: "1.5px solid #e2e8f0", cursor: "pointer",
              }}>
                Draft fixes with AI
              </button>
            </div>
          </>
        )}

        {/* Empty state */}
        {!findings && !loading && (
          <div style={{
            background: "#fff", borderRadius: 16, padding: "60px 28px",
            border: "1px solid #e8eaf0", textAlign: "center",
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: 16, margin: "0 auto 16px",
              background: "linear-gradient(135deg, #fffbeb, #fef9ee)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26,
              border: "1px solid #fde68a",
            }}>◈</div>
            <p style={{ fontSize: 15, fontWeight: 600, color: "#475569", marginBottom: 8 }}>
              Select a document to analyze
            </p>
            <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6, maxWidth: 380, margin: "0 auto" }}>
              We&apos;ll scan every clause for risk signals — one-sided obligations,
              missing protections, short survival periods, and gaps against firm standards.
            </p>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 20 }}>
              {["High-risk clause detection", "Firm standard comparison", "Actionable recommendations"].map(l => (
                <div key={l} style={{
                  fontSize: 11.5, fontWeight: 600, padding: "5px 12px", borderRadius: 20,
                  background: "#f8fafc", border: "1px solid #e2e8f0", color: "#64748b",
                }}>✓ {l}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </>
  );
}
