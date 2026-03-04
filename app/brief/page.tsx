"use client";

import { useState } from "react";
import Link from "next/link";
import TopBar from "@/components/TopBar";
import {
  DOCUMENTS, DEAL_BRIEFS, getDealBriefFallback,
  DOCUMENT_COUNTERPARTY, type DealBrief, type BriefRiskFlag,
} from "@/lib/data";

const attColors: Record<string, { bg: string; text: string }> = {
  "Sally Chen":     { bg: "#eef2ff", text: "#4f46e5" },
  "Thomas Reed":    { bg: "#f1f5f9", text: "#475569" },
  "Jennifer Park":  { bg: "#fffbeb", text: "#d97706" },
  "Michael Torres": { bg: "#f0fdf4", text: "#15803d" },
  "Rachel Kim":     { bg: "#eff6ff", text: "#2563eb" },
};

const riskStyle: Record<BriefRiskFlag["level"], { color: string; bg: string; border: string; icon: string }> = {
  high:   { color: "#dc2626", bg: "#fef2f2", border: "#fecaca", icon: "⚠" },
  medium: { color: "#d97706", bg: "#fffbeb", border: "#fde68a", icon: "◈" },
  low:    { color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe", icon: "ℹ" },
};

const partyColors: Record<string, { color: string; bg: string }> = {
  "Vendor":            { color: "#4f46e5", bg: "#eef2ff" },
  "Customer":          { color: "#d97706", bg: "#fffbeb" },
  "Both parties":      { color: "#15803d", bg: "#f0fdf4" },
  "Disclosing Party":  { color: "#4f46e5", bg: "#eef2ff" },
  "Receiving Party":   { color: "#d97706", bg: "#fffbeb" },
  "Seller":            { color: "#4f46e5", bg: "#eef2ff" },
  "Buyer":             { color: "#d97706", bg: "#fffbeb" },
  "Employer":          { color: "#4f46e5", bg: "#eef2ff" },
  "Employee":          { color: "#d97706", bg: "#fffbeb" },
};

const deadlineIcon: Record<string, string> = {
  renewal: "↻", notice: "◷", payment: "$", delivery: "→", other: "◆",
};

export default function BriefPage() {
  const [selectedDoc, setSelectedDoc] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const [brief, setBrief] = useState<DealBrief | null>(null);
  const [copied, setCopied] = useState(false);

  const doc = DOCUMENTS.find(d => d.id === Number(selectedDoc));

  const generate = () => {
    if (!selectedDoc) return;
    setLoading(true);
    setBrief(null);
    setTimeout(() => {
      const result = DEAL_BRIEFS[Number(selectedDoc)] ?? getDealBriefFallback(Number(selectedDoc));
      setBrief(result);
      setLoading(false);
    }, 1600 + Math.random() * 600);
  };

  const handleCopy = () => {
    if (!brief || !doc) return;
    const text = [
      `DEAL BRIEF — ${doc.name}`,
      `Counterparty: ${DOCUMENT_COUNTERPARTY[doc.id] ?? "—"} | Type: ${doc.type} | Attorney: ${doc.attorney}`,
      "",
      "WHAT THIS AGREEMENT DOES",
      brief.whatItDoes,
      "",
      "IF SOMETHING GOES WRONG",
      brief.ifSomethingGoesWrong,
      "",
      "RISK FLAGS",
      ...brief.riskFlags.map(f => `[${f.level.toUpperCase()}] ${f.text}`),
    ].join("\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const counterparty = doc ? (DOCUMENT_COUNTERPARTY[doc.id] ?? "—") : null;
  const atc = doc ? (attColors[doc.attorney] ?? { bg: "#f1f5f9", text: "#475569" }) : null;

  return (
    <>
      <TopBar
        title="Deal Briefing"
        subtitle="Generate a plain-English summary of any agreement — ready to share with clients"
      />

      <div style={{ flex: 1, overflowY: "auto", padding: "28px", background: "#f0f2ff" }}>

        {/* Document selector */}
        <div style={{
          background: "#fff", borderRadius: 16, padding: "22px 24px",
          border: "1px solid #e8eaf0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)", marginBottom: 20,
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#94a3b8", marginBottom: 14 }}>
            Select Document
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
            <div style={{ flex: 1 }}>
              <select
                value={selectedDoc}
                onChange={e => { setSelectedDoc(e.target.value ? Number(e.target.value) : ""); setBrief(null); }}
                style={{
                  width: "100%", padding: "11px 14px", border: "1.5px solid #e2e8f0",
                  borderRadius: 10, fontSize: 13, color: selectedDoc ? "#1e293b" : "#94a3b8",
                  background: "#fff", outline: "none", cursor: "pointer",
                }}
              >
                <option value="">Select an agreement to brief…</option>
                {DOCUMENTS.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.name} — {DOCUMENT_COUNTERPARTY[d.id] ?? ""} · {d.type}
                  </option>
                ))}
              </select>
              {doc && counterparty && atc && (
                <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 9px", borderRadius: 12, background: "#f1f5f9", color: "#475569" }}>
                    {counterparty}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 9px", borderRadius: 12, background: atc.bg, color: atc.text }}>
                    {doc.attorney}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 9px", borderRadius: 12, background: "#f8fafc", color: "#94a3b8", border: "1px solid #e2e8f0" }}>
                    {doc.type}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 9px", borderRadius: 12, background: "#f8fafc", color: "#94a3b8", border: "1px solid #e2e8f0" }}>
                    {doc.date}
                  </span>
                </div>
              )}
            </div>
            <button
              onClick={generate}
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
              {loading ? "Generating…" : "▤ Generate Brief"}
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
              border: "3px solid #e2e8f0", borderTopColor: "#6366f1",
              animation: "spin 0.8s linear infinite",
            }} />
            <p style={{ fontSize: 14, fontWeight: 600, color: "#1e293b", marginBottom: 6 }}>
              Translating legalese into plain English…
            </p>
            <p style={{ fontSize: 12.5, color: "#94a3b8", lineHeight: 1.6 }}>
              Extracting key obligations, deadlines, and risk signals — formatting for a non-lawyer audience
            </p>
          </div>
        )}

        {/* Brief output */}
        {brief && !loading && doc && (
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #e8eaf0", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", overflow: "hidden" }}>

            {/* Brief header */}
            <div style={{
              padding: "22px 28px", borderBottom: "1px solid #e8eaf0",
              background: "linear-gradient(135deg, #0d1117, #1e293b)",
              display: "flex", justifyContent: "space-between", alignItems: "flex-start",
            }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.2px", color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>
                  Deal Brief — Confidential
                </div>
                <div style={{ fontSize: 17, fontWeight: 800, color: "#fff", marginBottom: 8, letterSpacing: "-0.2px" }}>
                  {doc.name}
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {[
                    { label: DOCUMENT_COUNTERPARTY[doc.id] ?? "—" },
                    { label: doc.type },
                    { label: doc.attorney },
                    { label: doc.date },
                  ].map(b => (
                    <span key={b.label} style={{
                      fontSize: 11.5, fontWeight: 600, padding: "3px 10px", borderRadius: 20,
                      background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}>{b.label}</span>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                <button
                  onClick={handleCopy}
                  style={{
                    padding: "8px 16px", borderRadius: 9, fontSize: 12, fontWeight: 600,
                    background: copied ? "rgba(16,185,129,0.2)" : "rgba(255,255,255,0.1)",
                    color: copied ? "#6ee7b7" : "rgba(255,255,255,0.7)",
                    border: `1px solid ${copied ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.15)"}`,
                    cursor: "pointer", transition: "all 0.2s",
                  }}
                >
                  {copied ? "✓ Copied" : "Copy Brief"}
                </button>
                <button style={{
                  padding: "8px 16px", borderRadius: 9, fontSize: 12, fontWeight: 600,
                  background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(255,255,255,0.15)", cursor: "pointer",
                }}>
                  Export PDF
                </button>
              </div>
            </div>

            <div style={{ padding: "28px" }}>

              {/* What it does */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#94a3b8", marginBottom: 10 }}>
                  What this agreement does
                </div>
                <div style={{
                  background: "#eef2ff", borderRadius: 12, padding: "16px 18px",
                  borderLeft: "4px solid #6366f1",
                }}>
                  <p style={{ fontSize: 14, lineHeight: 1.75, color: "#1e293b" }}>
                    {brief.whatItDoes}
                  </p>
                </div>
              </div>

              {/* Obligations + Deadlines grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 20, marginBottom: 24 }}>

                {/* Key Obligations */}
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#94a3b8", marginBottom: 10 }}>
                    Key obligations
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {brief.keyObligations.map((ob, i) => {
                      const pc = partyColors[ob.party] ?? { color: "#475569", bg: "#f1f5f9" };
                      return (
                        <div key={i} style={{
                          padding: "12px 14px", borderRadius: 10,
                          border: "1px solid #f1f5f9", background: "#fafbfc",
                          display: "flex", gap: 10, alignItems: "flex-start",
                        }}>
                          <span style={{
                            fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 8,
                            background: pc.bg, color: pc.color,
                            whiteSpace: "nowrap", flexShrink: 0, marginTop: 1,
                          }}>
                            {ob.party}
                          </span>
                          <div style={{ flex: 1 }}>
                            <p style={{ fontSize: 13, color: "#334155", lineHeight: 1.55 }}>{ob.obligation}</p>
                            {ob.deadline && (
                              <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 3, fontWeight: 600 }}>
                                ◷ {ob.deadline}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Deadlines */}
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#94a3b8", marginBottom: 10 }}>
                    Important dates & deadlines
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {brief.deadlines.map((dl, i) => (
                      <div key={i} style={{
                        padding: "12px 14px", borderRadius: 10,
                        border: "1px solid #f1f5f9", background: "#fafbfc",
                        display: "flex", gap: 12, alignItems: "flex-start",
                      }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                          background: "#eef2ff",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 14, color: "#6366f1",
                        }}>
                          {deadlineIcon[dl.type] ?? "◆"}
                        </div>
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 700, color: "#1e293b", marginBottom: 2 }}>
                            {dl.label}
                          </div>
                          <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.5 }}>
                            {dl.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* If something goes wrong */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#94a3b8", marginBottom: 10 }}>
                  If something goes wrong
                </div>
                <div style={{
                  background: "#f8fafc", borderRadius: 12, padding: "16px 18px",
                  border: "1px solid #e8eaf0",
                  display: "flex", gap: 14, alignItems: "flex-start",
                }}>
                  <span style={{ fontSize: 22, flexShrink: 0, marginTop: 2 }}>⚖</span>
                  <p style={{ fontSize: 13.5, color: "#334155", lineHeight: 1.75 }}>
                    {brief.ifSomethingGoesWrong}
                  </p>
                </div>
              </div>

              {/* Risk flags */}
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#94a3b8", marginBottom: 10 }}>
                  Risk flags for attorney review
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {brief.riskFlags.map((flag, i) => {
                    const rs = riskStyle[flag.level];
                    return (
                      <div key={i} style={{
                        padding: "13px 16px", borderRadius: 10,
                        background: rs.bg, border: `1px solid ${rs.border}`,
                        borderLeft: `4px solid ${rs.color}`,
                        display: "flex", gap: 12, alignItems: "flex-start",
                      }}>
                        <span style={{ fontSize: 16, color: rs.color, flexShrink: 0, marginTop: 1 }}>
                          {rs.icon}
                        </span>
                        <div style={{ flex: 1 }}>
                          <span style={{
                            fontSize: 10, fontWeight: 700, textTransform: "uppercase",
                            letterSpacing: "0.6px", color: rs.color, marginRight: 8,
                          }}>
                            {flag.level}
                          </span>
                          <span style={{ fontSize: 13, color: "#334155", lineHeight: 1.6 }}>
                            {flag.text}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer actions */}
              <div style={{
                marginTop: 24, paddingTop: 18, borderTop: "1px solid #f1f5f9",
                display: "flex", gap: 8,
              }}>
                <Link href="/analyze" style={{
                  padding: "8px 16px", borderRadius: 8, fontSize: 12.5, fontWeight: 600,
                  background: "#0d1117", color: "#fff", textDecoration: "none",
                }}>
                  ◈ Full Risk Analysis
                </Link>
                <Link href="/compare" style={{
                  padding: "8px 16px", borderRadius: 8, fontSize: 12.5, fontWeight: 600,
                  background: "#fff", color: "#475569", border: "1.5px solid #e2e8f0",
                  textDecoration: "none",
                }}>
                  ⇔ Compare with another doc
                </Link>
                <Link href={`/counterparty`} style={{
                  padding: "8px 16px", borderRadius: 8, fontSize: 12.5, fontWeight: 600,
                  background: "#fff", color: "#6366f1", border: "1.5px solid #c7d2fe",
                  textDecoration: "none",
                }}>
                  ◎ Counterparty Profile
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!brief && !loading && (
          <div style={{
            background: "#fff", borderRadius: 16, padding: "60px 28px",
            border: "1px solid #e8eaf0", textAlign: "center",
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: 16, margin: "0 auto 16px",
              background: "linear-gradient(135deg, #eef2ff, #e0e7ff)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26,
            }}>▤</div>
            <p style={{ fontSize: 15, fontWeight: 600, color: "#475569", marginBottom: 8 }}>
              Select a document to generate a brief
            </p>
            <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.65, maxWidth: 420, margin: "0 auto" }}>
              We&apos;ll translate the legalese into a plain-English summary your client can actually read —
              covering obligations, key dates, and what happens if things go wrong.
            </p>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
              {["Plain-English output", "Client-ready format", "Risk flags highlighted", "Exportable brief"].map(l => (
                <div key={l} style={{
                  fontSize: 11.5, fontWeight: 600, padding: "5px 12px", borderRadius: 20,
                  background: "#f8fafc", border: "1px solid #e2e8f0", color: "#64748b",
                }}>✓ {l}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </>
  );
}
