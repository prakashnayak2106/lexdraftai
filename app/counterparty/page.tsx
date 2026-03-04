"use client";

import { useState } from "react";
import Link from "next/link";
import TopBar from "@/components/TopBar";
import { COUNTERPARTIES, DOCUMENTS, type CounterpartyProfile } from "@/lib/data";

const attColors: Record<string, { bg: string; text: string }> = {
  "Sally Chen":     { bg: "#eef2ff", text: "#4f46e5" },
  "Thomas Reed":    { bg: "#f1f5f9", text: "#475569" },
  "Jennifer Park":  { bg: "#fffbeb", text: "#d97706" },
  "Michael Torres": { bg: "#f0fdf4", text: "#15803d" },
  "Rachel Kim":     { bg: "#eff6ff", text: "#2563eb" },
};

const outcomeStyle = {
  Favorable:   { color: "#15803d", bg: "#f0fdf4" },
  Neutral:     { color: "#475569", bg: "#f1f5f9" },
  Unfavorable: { color: "#dc2626", bg: "#fef2f2" },
};

const freqStyle = {
  Always:    { color: "#dc2626", bg: "#fef2f2" },
  Usually:   { color: "#d97706", bg: "#fffbeb" },
  Sometimes: { color: "#2563eb", bg: "#eff6ff" },
};

function initials(name: string) {
  return name.split(" ").map(n => n[0]).join("").slice(0, 2);
}

function industryColor(industry: string): string {
  const map: Record<string, string> = {
    "Cloud Infrastructure": "#6366f1",
    "Enterprise Software":  "#475569",
    "AI / Machine Learning": "#8b5cf6",
    "AI Software":          "#8b5cf6",
    "Industrial Technology": "#d97706",
  };
  return map[industry] ?? "#64748b";
}

export default function CounterpartyPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<CounterpartyProfile>(COUNTERPARTIES[0]);
  const [activeTab, setActiveTab] = useState<"pushback" | "accepted" | "tips">("pushback");

  const filtered = COUNTERPARTIES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.industry.toLowerCase().includes(search.toLowerCase())
  );

  const dealDocs = selected.deals
    .map(d => ({ ...d, doc: DOCUMENTS.find(doc => doc.id === d.docId) }))
    .filter(d => d.doc != null);

  const icol = industryColor(selected.industry);
  const atc = attColors[selected.primaryAttorney] ?? { bg: "#f1f5f9", text: "#475569" };

  return (
    <>
      <TopBar
        title="Counterparty Intelligence"
        subtitle="Firm's negotiation history and profile for every counterparty"
      />

      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

        {/* ── LEFT: Counterparty list ── */}
        <aside style={{
          width: 260, minWidth: 260, background: "#fff",
          borderRight: "1px solid #e8eaf0", display: "flex", flexDirection: "column",
          overflow: "hidden",
        }}>
          {/* Search */}
          <div style={{ padding: "14px 14px 10px", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#94a3b8", fontSize: 13 }}>⌕</span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search counterparties…"
                style={{
                  width: "100%", paddingLeft: 30, paddingRight: 10, paddingTop: 8, paddingBottom: 8,
                  border: "1.5px solid #e2e8f0", borderRadius: 9, fontSize: 12.5,
                  color: "#334155", background: "#f8fafc", outline: "none",
                }}
              />
            </div>
          </div>

          {/* List */}
          <div style={{ flex: 1, overflowY: "auto", padding: "8px 8px" }}>
            {filtered.length === 0 ? (
              <p style={{ fontSize: 12.5, color: "#94a3b8", textAlign: "center", padding: "24px 12px" }}>
                No counterparties found
              </p>
            ) : filtered.map(cp => {
              const isActive = cp.id === selected.id;
              const icolor = industryColor(cp.industry);
              return (
                <button
                  key={cp.id}
                  onClick={() => { setSelected(cp); setActiveTab("pushback"); }}
                  style={{
                    width: "100%", textAlign: "left", padding: "11px 12px", borderRadius: 10,
                    background: isActive ? "#eef2ff" : "transparent",
                    border: isActive ? "1.5px solid #c7d2fe" : "1.5px solid transparent",
                    cursor: "pointer", marginBottom: 3, transition: "all 0.12s",
                  }}
                >
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    {/* Avatar */}
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                      background: `${icolor}18`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 12, fontWeight: 800, color: icolor,
                      border: `1.5px solid ${icolor}30`,
                    }}>
                      {initials(cp.name)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: isActive ? "#4f46e5" : "#0f172a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {cp.name}
                      </div>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 1 }}>{cp.industry}</div>
                    </div>
                    <div style={{
                      fontSize: 10.5, fontWeight: 700, padding: "2px 7px", borderRadius: 10,
                      background: isActive ? "#6366f1" : "#f1f5f9",
                      color: isActive ? "#fff" : "#94a3b8",
                      flexShrink: 0,
                    }}>
                      {cp.totalDeals}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Footer count */}
          <div style={{ padding: "10px 14px", borderTop: "1px solid #f1f5f9", fontSize: 11, color: "#94a3b8" }}>
            {COUNTERPARTIES.length} counterparties in knowledgebase
          </div>
        </aside>

        {/* ── RIGHT: Profile detail ── */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px", background: "#f0f2ff" }}>

          {/* Profile header card */}
          <div style={{
            background: "#fff", borderRadius: 16, padding: "22px 26px",
            border: "1px solid #e8eaf0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)", marginBottom: 16,
          }}>
            <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
              {/* Big avatar */}
              <div style={{
                width: 60, height: 60, borderRadius: 14, flexShrink: 0,
                background: `${icol}18`, border: `2px solid ${icol}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, fontWeight: 800, color: icol,
              }}>
                {initials(selected.name)}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
                  <h2 style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.3px" }}>
                    {selected.name}
                  </h2>
                  <span style={{
                    fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20,
                    background: `${icol}15`, color: icol,
                  }}>
                    {selected.industry}
                  </span>
                </div>
                <p style={{ fontSize: 13, color: "#64748b", marginTop: 5, lineHeight: 1.55 }}>
                  {selected.description}
                </p>
                <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 6,
                    padding: "5px 12px", borderRadius: 20, background: "#f1f5f9", border: "1px solid #e2e8f0",
                  }}>
                    <span style={{ fontSize: 11.5, color: "#64748b" }}>Total deals</span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "#0f172a" }}>{selected.totalDeals}</span>
                  </div>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 7,
                    padding: "5px 12px", borderRadius: 20, background: atc.bg, border: `1px solid ${atc.text}20`,
                  }}>
                    <span style={{ fontSize: 11.5, color: atc.text }}>Primary attorney</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: atc.text }}>{selected.primaryAttorney}</span>
                  </div>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 6,
                    padding: "5px 12px", borderRadius: 20, background: "#fef2f2", border: "1px solid #fecaca",
                  }}>
                    <span style={{ fontSize: 11.5, color: "#dc2626" }}>Pushback clauses</span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "#dc2626" }}>{selected.pushbackClauses.length}</span>
                  </div>
                </div>
              </div>

              {/* CTA buttons */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
                <Link href="/draft" style={{
                  padding: "8px 16px", borderRadius: 9, fontSize: 12.5, fontWeight: 700,
                  background: "linear-gradient(135deg, #f59e0b, #d97706)",
                  color: "#fff", textDecoration: "none",
                  boxShadow: "0 3px 10px rgba(245,158,11,0.3)",
                  textAlign: "center",
                }}>
                  ✦ Start Draft
                </Link>
                <Link href="/brief" style={{
                  padding: "8px 16px", borderRadius: 9, fontSize: 12.5, fontWeight: 600,
                  background: "#fff", color: "#475569", border: "1.5px solid #e2e8f0",
                  textDecoration: "none", textAlign: "center",
                }}>
                  ▤ View Brief
                </Link>
              </div>
            </div>
          </div>

          {/* Main content grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 16 }}>

            {/* Left: Tabs panel */}
            <div style={{
              background: "#fff", borderRadius: 16, border: "1px solid #e8eaf0",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)", overflow: "hidden",
            }}>
              {/* Tab bar */}
              <div style={{ display: "flex", borderBottom: "1px solid #e8eaf0", background: "#f8fafc" }}>
                {([
                  { key: "pushback", label: `Pushback Clauses (${selected.pushbackClauses.length})` },
                  { key: "accepted", label: `Accepted Language (${selected.acceptedClauses.length})` },
                  { key: "tips",     label: `Negotiation Tips (${selected.negotiationTips.length})` },
                ] as const).map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    style={{
                      padding: "12px 18px", fontSize: 12.5, fontWeight: 600, border: "none",
                      background: "transparent", cursor: "pointer", whiteSpace: "nowrap",
                      color: activeTab === tab.key ? "#0f172a" : "#94a3b8",
                      borderBottom: activeTab === tab.key ? "2px solid #6366f1" : "2px solid transparent",
                      transition: "all 0.15s",
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div style={{ padding: "20px" }}>

                {/* Pushback Clauses */}
                {activeTab === "pushback" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <p style={{ fontSize: 12.5, color: "#94a3b8", lineHeight: 1.5, marginBottom: 4 }}>
                      Clauses where {selected.name} typically pushes back. Use this to prepare counter-positions before negotiations.
                    </p>
                    {selected.pushbackClauses.map((pb, i) => {
                      const fs = freqStyle[pb.frequency];
                      return (
                        <div key={i} style={{
                          borderRadius: 12, border: "1px solid #fee2e2",
                          borderLeft: "4px solid #ef4444", overflow: "hidden",
                        }}>
                          <div style={{
                            padding: "11px 16px", background: "#fef2f2",
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                            borderBottom: "1px solid #fee2e2",
                          }}>
                            <span style={{ fontSize: 13.5, fontWeight: 700, color: "#1e293b" }}>{pb.clause}</span>
                            <span style={{
                              fontSize: 10.5, fontWeight: 700, padding: "2px 10px", borderRadius: 20,
                              background: fs.bg, color: fs.color,
                            }}>
                              {pb.frequency}
                            </span>
                          </div>
                          <div style={{ padding: "12px 16px", background: "#fff" }}>
                            <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.6 }}>{pb.note}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Accepted Language */}
                {activeTab === "accepted" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <p style={{ fontSize: 12.5, color: "#94a3b8", lineHeight: 1.5, marginBottom: 4 }}>
                      Language {selected.name} has agreed to in prior deals. Use these as anchors — cite the precedent when they push back.
                    </p>
                    {selected.acceptedClauses.map((ac, i) => {
                      const srcDoc = DOCUMENTS.find(d => d.id === ac.docId);
                      return (
                        <div key={i} style={{
                          borderRadius: 12, border: "1px solid #bbf7d0",
                          borderLeft: "4px solid #10b981", overflow: "hidden",
                        }}>
                          <div style={{
                            padding: "11px 16px", background: "#f0fdf4",
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                            borderBottom: "1px solid #bbf7d0",
                          }}>
                            <span style={{ fontSize: 13.5, fontWeight: 700, color: "#1e293b" }}>{ac.clause}</span>
                            {srcDoc && (
                              <span style={{ fontSize: 11, color: "#64748b", fontWeight: 500 }}>
                                {srcDoc.name.replace(".docx", "").replace(".pdf", "")} · {ac.date}
                              </span>
                            )}
                          </div>
                          <div style={{ padding: "12px 16px", background: "#fff" }}>
                            <p style={{
                              fontSize: 12.5, color: "#475569", lineHeight: 1.65,
                              fontFamily: "'Georgia','Times New Roman',serif", fontStyle: "italic",
                            }}>
                              &ldquo;{ac.language}&rdquo;
                            </p>
                          </div>
                        </div>
                      );
                    })}

                    {/* Never accepted */}
                    {selected.neverAccepted.length > 0 && (
                      <div style={{
                        marginTop: 8, borderRadius: 12, padding: "14px 16px",
                        background: "#0d1117", border: "1px solid rgba(255,255,255,0.06)",
                      }}>
                        <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: "#ef4444", marginBottom: 10 }}>
                          Never accepted
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          {selected.neverAccepted.map((item, i) => (
                            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                              <span style={{ color: "#ef4444", fontSize: 14, flexShrink: 0, marginTop: 1 }}>✕</span>
                              <span style={{ fontSize: 12.5, color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Negotiation Tips */}
                {activeTab === "tips" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{
                      padding: "12px 14px", borderRadius: 10,
                      background: "#fffbeb", border: "1px solid #fde68a",
                      display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 4,
                    }}>
                      <span style={{ fontSize: 16, flexShrink: 0 }}>⚡</span>
                      <p style={{ fontSize: 12.5, color: "#92400e", lineHeight: 1.5 }}>
                        These tips are drawn from {selected.totalDeals} deals with {selected.name}. Consult <strong>{selected.primaryAttorney}</strong> for additional context before negotiating.
                      </p>
                    </div>
                    {selected.negotiationTips.map((tip, i) => (
                      <div key={i} style={{
                        padding: "13px 16px", borderRadius: 10,
                        background: "#f8fafc", border: "1px solid #e8eaf0",
                        display: "flex", gap: 12, alignItems: "flex-start",
                      }}>
                        <div style={{
                          width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                          background: "#eef2ff", color: "#6366f1",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 11, fontWeight: 800,
                        }}>
                          {i + 1}
                        </div>
                        <p style={{ fontSize: 13, color: "#334155", lineHeight: 1.65 }}>{tip}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Deal history */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

              {/* Deal history card */}
              <div style={{
                background: "#fff", borderRadius: 16, border: "1px solid #e8eaf0",
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)", overflow: "hidden",
              }}>
                <div style={{ padding: "14px 18px", borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>Deal History</div>
                  <div style={{ fontSize: 11.5, color: "#94a3b8", marginTop: 2 }}>
                    {selected.totalDeals} agreement{selected.totalDeals !== 1 ? "s" : ""} with {selected.name}
                  </div>
                </div>
                <div style={{ padding: "12px" }}>
                  {selected.deals.map((deal, i) => {
                    const os = outcomeStyle[deal.outcome];
                    const atcDeal = attColors[deal.attorney] ?? { bg: "#f1f5f9", text: "#475569" };
                    const hasDoc = deal.docId > 0;
                    return (
                      <div key={i} style={{
                        padding: "11px 12px", borderRadius: 10, marginBottom: 6,
                        background: "#f8fafc", border: "1px solid #f1f5f9",
                      }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>
                              {deal.type}
                            </div>
                            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                              <span style={{
                                fontSize: 10.5, fontWeight: 600, padding: "1px 7px", borderRadius: 10,
                                background: atcDeal.bg, color: atcDeal.text,
                              }}>{deal.attorney}</span>
                              <span style={{ fontSize: 10.5, color: "#94a3b8", alignSelf: "center" }}>
                                {deal.date}
                              </span>
                            </div>
                          </div>
                          <span style={{
                            fontSize: 10.5, fontWeight: 700, padding: "2px 8px", borderRadius: 10,
                            background: os.bg, color: os.color, flexShrink: 0, marginLeft: 8,
                          }}>
                            {deal.outcome}
                          </span>
                        </div>
                        {hasDoc && (
                          <div style={{ marginTop: 8, display: "flex", gap: 6 }}>
                            <Link href="/brief" style={{
                              fontSize: 10.5, fontWeight: 600, color: "#6366f1",
                              textDecoration: "none", padding: "2px 8px", borderRadius: 6,
                              background: "#eef2ff",
                            }}>
                              Brief →
                            </Link>
                            <Link href="/analyze" style={{
                              fontSize: 10.5, fontWeight: 600, color: "#d97706",
                              textDecoration: "none", padding: "2px 8px", borderRadius: 6,
                              background: "#fffbeb",
                            }}>
                              Analyze →
                            </Link>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick stats */}
              <div style={{
                background: "#fff", borderRadius: 16, border: "1px solid #e8eaf0",
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)", padding: "16px 18px",
              }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#0f172a", marginBottom: 12 }}>
                  Negotiation Profile
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                  {[
                    { label: "Hard pushback clauses", value: selected.pushbackClauses.filter(p => p.frequency === "Always").length, color: "#dc2626" },
                    { label: "Established precedents", value: selected.acceptedClauses.length, color: "#15803d" },
                    { label: "Hard no positions",      value: selected.neverAccepted.length, color: "#0f172a" },
                    { label: "Favorable outcomes",    value: selected.deals.filter(d => d.outcome === "Favorable").length, color: "#6366f1" },
                  ].map(s => (
                    <div key={s.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 12.5, color: "#64748b" }}>{s.label}</span>
                      <span style={{ fontSize: 14, fontWeight: 800, color: s.color }}>{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
