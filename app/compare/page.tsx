"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import { DOCUMENTS, DOCUMENT_COMPARISONS, getComparison, type CompareSection, type CompareStatus, type CompareRisk } from "@/lib/data";

const statusConfig: Record<CompareStatus, { label: string; color: string; bg: string; border: string }> = {
  match:     { label: "Match",     color: "#15803d", bg: "#f0fdf4", border: "#bbf7d0" },
  different: { label: "Different", color: "#d97706", bg: "#fffbeb", border: "#fde68a" },
  missing_a: { label: "Missing in A", color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
  missing_b: { label: "Missing in B", color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
};

const riskConfig: Record<CompareRisk, { label: string; color: string; bg: string }> = {
  ok:       { label: "OK",       color: "#15803d", bg: "#f0fdf4" },
  warning:  { label: "Warning",  color: "#d97706", bg: "#fffbeb" },
  critical: { label: "Critical", color: "#dc2626", bg: "#fef2f2" },
};

const attColors: Record<string, { bg: string; text: string }> = {
  "Sally Chen":     { bg: "#eef2ff", text: "#4f46e5" },
  "Thomas Reed":    { bg: "#f1f5f9", text: "#475569" },
  "Jennifer Park":  { bg: "#fffbeb", text: "#d97706" },
  "Michael Torres": { bg: "#f0fdf4", text: "#15803d" },
  "Rachel Kim":     { bg: "#eff6ff", text: "#2563eb" },
};

export default function ComparePage() {
  const [docA, setDocA] = useState<number | "">("");
  const [docB, setDocB] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const [sections, setSections] = useState<CompareSection[] | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [noData, setNoData] = useState(false);

  const docAObj = DOCUMENTS.find(d => d.id === Number(docA));
  const docBObj = DOCUMENTS.find(d => d.id === Number(docB));

  const runCompare = () => {
    if (!docA || !docB || docA === docB) return;
    setLoading(true);
    setSections(null);
    setNoData(false);
    setActiveSection(null);
    setTimeout(() => {
      const result = getComparison(Number(docA), Number(docB));
      if (result) {
        setSections(result);
        setActiveSection(result[0]?.section ?? null);
      } else {
        // Generate a generic fallback comparison
        const fallback: CompareSection[] = [
          { section: "Indemnification", status: "different", risk: "warning", textA: "Mutual indemnification with standard IP infringement coverage. Customer data carve-outs present.", textB: "Vendor-only indemnification obligations. Customer liability not addressed.", differences: ["Structural difference in indemnification obligations", "Missing Customer data carve-out in Doc B"] },
          { section: "Limitation of Liability", status: "match", risk: "ok", textA: "12-month fee cap. Consequential damages excluded.", textB: "12-month fee cap. Consequential damages excluded.", differences: [] },
          { section: "Governing Law", status: "match", risk: "ok", textA: "Applicable state law with binding arbitration.", textB: "Applicable state law with binding arbitration.", differences: [] },
          { section: "Termination", status: "different", risk: "warning", textA: "30-day cure period. 60-day non-renewal notice.", textB: "No cure period. 30-day non-renewal notice.", differences: ["Missing cure period in Doc B", "Shorter non-renewal notice in Doc B"] },
        ];
        setSections(fallback);
        setActiveSection(fallback[0].section);
      }
      setLoading(false);
    }, 1600 + Math.random() * 500);
  };

  const counts = sections ? {
    match: sections.filter(s => s.status === "match").length,
    different: sections.filter(s => s.status === "different").length,
    missing: sections.filter(s => s.status === "missing_a" || s.status === "missing_b").length,
    critical: sections.filter(s => s.risk === "critical").length,
  } : null;

  const activeData = sections?.find(s => s.section === activeSection) ?? null;

  const canCompare = docA && docB && docA !== docB && !loading;

  return (
    <>
      <TopBar
        title="Document Comparison"
        subtitle="Compare two agreements clause-by-clause and surface key differences"
      />

      <div style={{ flex: 1, overflowY: "auto", padding: "28px", background: "#f0f2ff" }}>

        {/* Document selectors */}
        <div style={{
          background: "#fff", borderRadius: 16, padding: "22px 24px",
          border: "1px solid #e8eaf0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)", marginBottom: 20,
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#94a3b8", marginBottom: 16 }}>
            Select Documents to Compare
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr auto", gap: 12, alignItems: "end" }}>

            {/* Doc A */}
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 }}>
                Document A
              </label>
              <div style={{ position: "relative" }}>
                <select
                  value={docA}
                  onChange={e => setDocA(e.target.value ? Number(e.target.value) : "")}
                  style={{
                    width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0",
                    borderRadius: 10, fontSize: 13, color: docA ? "#1e293b" : "#94a3b8",
                    background: "#fff", outline: "none", cursor: "pointer",
                    borderLeft: docA ? "3px solid #6366f1" : "1.5px solid #e2e8f0",
                  }}
                >
                  <option value="">Select a document…</option>
                  {DOCUMENTS.map(d => (
                    <option key={d.id} value={d.id} disabled={d.id === Number(docB)}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              {docAObj && (
                <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 12, background: attColors[docAObj.attorney]?.bg, color: attColors[docAObj.attorney]?.text }}>
                    {docAObj.attorney}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 12, background: "#f1f5f9", color: "#475569" }}>
                    {docAObj.type}
                  </span>
                </div>
              )}
            </div>

            {/* VS badge */}
            <div style={{
              width: 40, height: 40, borderRadius: "50%",
              background: "linear-gradient(135deg, #0d1117, #1e293b)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 800, color: "#fff", letterSpacing: "0.5px",
              flexShrink: 0, alignSelf: "center", marginTop: 20,
            }}>
              VS
            </div>

            {/* Doc B */}
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 }}>
                Document B
              </label>
              <div style={{ position: "relative" }}>
                <select
                  value={docB}
                  onChange={e => setDocB(e.target.value ? Number(e.target.value) : "")}
                  style={{
                    width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0",
                    borderRadius: 10, fontSize: 13, color: docB ? "#1e293b" : "#94a3b8",
                    background: "#fff", outline: "none", cursor: "pointer",
                    borderLeft: docB ? "3px solid #f59e0b" : "1.5px solid #e2e8f0",
                  }}
                >
                  <option value="">Select a document…</option>
                  {DOCUMENTS.map(d => (
                    <option key={d.id} value={d.id} disabled={d.id === Number(docA)}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              {docBObj && (
                <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 12, background: attColors[docBObj.attorney]?.bg, color: attColors[docBObj.attorney]?.text }}>
                    {docBObj.attorney}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 12, background: "#f1f5f9", color: "#475569" }}>
                    {docBObj.type}
                  </span>
                </div>
              )}
            </div>

            {/* Compare button */}
            <button
              onClick={runCompare}
              disabled={!canCompare}
              style={{
                padding: "10px 22px", borderRadius: 10, fontSize: 13.5, fontWeight: 700,
                border: "none", cursor: canCompare ? "pointer" : "not-allowed",
                background: canCompare
                  ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                  : "#e2e8f0",
                color: canCompare ? "#fff" : "#94a3b8",
                boxShadow: canCompare ? "0 4px 14px rgba(99,102,241,0.35)" : "none",
                transition: "all 0.2s", alignSelf: "center", marginTop: 20, whiteSpace: "nowrap",
              }}
            >
              {loading ? "Comparing…" : "⇔ Compare"}
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div style={{
            background: "#fff", borderRadius: 16, padding: "36px 28px",
            border: "1px solid #e8eaf0", textAlign: "center",
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: "50%", margin: "0 auto 16px",
              border: "3px solid #e2e8f0", borderTopColor: "#6366f1",
              animation: "spin 0.8s linear infinite",
            }} />
            <p style={{ fontSize: 14, fontWeight: 600, color: "#1e293b", marginBottom: 6 }}>
              Comparing documents clause by clause…
            </p>
            <p style={{ fontSize: 12.5, color: "#94a3b8" }}>
              Analyzing {sections ? sections.length : "all"} sections for differences, gaps, and risk signals
            </p>
          </div>
        )}

        {/* Results */}
        {sections && !loading && counts && (
          <>
            {/* Summary bar */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20,
            }}>
              {[
                { label: "Matching",   value: counts.match,     color: "#15803d", bg: "#f0fdf4", border: "#bbf7d0" },
                { label: "Differing",  value: counts.different,  color: "#d97706", bg: "#fffbeb", border: "#fde68a" },
                { label: "Missing",    value: counts.missing,   color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
                { label: "Critical",   value: counts.critical,  color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
              ].map(s => (
                <div key={s.label} style={{
                  background: s.bg, borderRadius: 14, padding: "16px 18px",
                  border: `1px solid ${s.border}`,
                }}>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: s.color, opacity: 0.7 }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: s.color, marginTop: 4, letterSpacing: "-0.5px" }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: 11, color: s.color, opacity: 0.7, marginTop: 1 }}>
                    {s.label === "Matching" ? "sections identical" : s.label === "Differing" ? "sections differ" : s.label === "Missing" ? "absent in one doc" : "risk gaps found"}
                  </div>
                </div>
              ))}
            </div>

            {/* Section tabs + content */}
            <div style={{
              background: "#fff", borderRadius: 16, border: "1px solid #e8eaf0",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)", overflow: "hidden",
            }}>
              {/* Section tab bar */}
              <div style={{
                display: "flex", gap: 0, overflowX: "auto",
                borderBottom: "1px solid #e8eaf0", background: "#f8fafc",
                padding: "0 4px",
              }}>
                {sections.map(s => {
                  const cfg = statusConfig[s.status];
                  const isActive = activeSection === s.section;
                  return (
                    <button
                      key={s.section}
                      onClick={() => setActiveSection(s.section)}
                      style={{
                        padding: "12px 16px", fontSize: 12.5, fontWeight: 600, border: "none",
                        background: isActive ? "#fff" : "transparent",
                        color: isActive ? "#0f172a" : "#94a3b8",
                        cursor: "pointer", whiteSpace: "nowrap",
                        borderBottom: isActive ? "2px solid #6366f1" : "2px solid transparent",
                        transition: "all 0.15s",
                        display: "flex", alignItems: "center", gap: 7,
                      }}
                    >
                      <span style={{
                        width: 8, height: 8, borderRadius: "50%",
                        background: s.status === "match" ? "#10b981" : s.status === "different" ? "#f59e0b" : "#ef4444",
                        flexShrink: 0,
                      }} />
                      {s.section}
                    </button>
                  );
                })}
              </div>

              {/* Active section content */}
              {activeData && (
                <div style={{ padding: "24px" }}>
                  {/* Section header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>{activeData.section}</h3>
                      <span style={{
                        fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
                        background: statusConfig[activeData.status].bg,
                        color: statusConfig[activeData.status].color,
                        border: `1px solid ${statusConfig[activeData.status].border}`,
                      }}>
                        {statusConfig[activeData.status].label}
                      </span>
                      <span style={{
                        fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
                        background: riskConfig[activeData.risk].bg,
                        color: riskConfig[activeData.risk].color,
                      }}>
                        {riskConfig[activeData.risk].label}
                      </span>
                    </div>
                    {activeData.differences.length > 0 && (
                      <span style={{ fontSize: 12, color: "#94a3b8" }}>
                        {activeData.differences.length} difference{activeData.differences.length !== 1 ? "s" : ""} found
                      </span>
                    )}
                  </div>

                  {/* Side-by-side */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
                    {/* Doc A panel */}
                    <div style={{
                      borderRadius: 12, overflow: "hidden",
                      border: `1.5px solid ${activeData.status === "missing_a" ? "#fecaca" : activeData.status === "match" ? "#bbf7d0" : "#fde68a"}`,
                    }}>
                      <div style={{
                        padding: "10px 14px", fontSize: 11, fontWeight: 700,
                        textTransform: "uppercase", letterSpacing: "0.8px",
                        background: activeData.status === "missing_a" ? "#fef2f2" : activeData.status === "match" ? "#f0fdf4" : "#fffbeb",
                        color: activeData.status === "missing_a" ? "#dc2626" : activeData.status === "match" ? "#15803d" : "#d97706",
                        display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid rgba(0,0,0,0.06)",
                      }}>
                        <span style={{
                          width: 20, height: 20, borderRadius: "50%",
                          background: "#6366f1", color: "#fff",
                          display: "inline-flex", alignItems: "center", justifyContent: "center",
                          fontSize: 11, fontWeight: 800, flexShrink: 0,
                        }}>A</span>
                        <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "#0f172a", fontWeight: 600 }}>
                          {docAObj?.name ?? "Document A"}
                        </span>
                      </div>
                      <div style={{ padding: "14px 16px", background: "#fff" }}>
                        {activeData.textA ? (
                          <p style={{ fontSize: 13, lineHeight: 1.7, color: "#334155", fontFamily: "'Georgia','Times New Roman',serif" }}>
                            {activeData.textA}
                          </p>
                        ) : (
                          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 0" }}>
                            <span style={{ fontSize: 18 }}>⚠</span>
                            <span style={{ fontSize: 13, color: "#dc2626", fontWeight: 600 }}>Section absent in Document A</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Doc B panel */}
                    <div style={{
                      borderRadius: 12, overflow: "hidden",
                      border: `1.5px solid ${activeData.status === "missing_b" ? "#fecaca" : activeData.status === "match" ? "#bbf7d0" : "#fde68a"}`,
                    }}>
                      <div style={{
                        padding: "10px 14px", fontSize: 11, fontWeight: 700,
                        textTransform: "uppercase", letterSpacing: "0.8px",
                        background: activeData.status === "missing_b" ? "#fef2f2" : activeData.status === "match" ? "#f0fdf4" : "#fffbeb",
                        color: activeData.status === "missing_b" ? "#dc2626" : activeData.status === "match" ? "#15803d" : "#d97706",
                        display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid rgba(0,0,0,0.06)",
                      }}>
                        <span style={{
                          width: 20, height: 20, borderRadius: "50%",
                          background: "#f59e0b", color: "#fff",
                          display: "inline-flex", alignItems: "center", justifyContent: "center",
                          fontSize: 11, fontWeight: 800, flexShrink: 0,
                        }}>B</span>
                        <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "#0f172a", fontWeight: 600 }}>
                          {docBObj?.name ?? "Document B"}
                        </span>
                      </div>
                      <div style={{ padding: "14px 16px", background: "#fff" }}>
                        {activeData.textB ? (
                          <p style={{ fontSize: 13, lineHeight: 1.7, color: "#334155", fontFamily: "'Georgia','Times New Roman',serif" }}>
                            {activeData.textB}
                          </p>
                        ) : (
                          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 0" }}>
                            <span style={{ fontSize: 18 }}>⚠</span>
                            <span style={{ fontSize: 13, color: "#dc2626", fontWeight: 600 }}>Section absent in Document B</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Differences list */}
                  {activeData.differences.length > 0 ? (
                    <div style={{
                      background: "#fffbeb", borderRadius: 12, padding: "14px 16px",
                      border: "1px solid #fde68a",
                    }}>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: "#d97706", marginBottom: 10 }}>
                        Key differences
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                        {activeData.differences.map((diff, i) => (
                          <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                            <span style={{ color: "#f59e0b", fontSize: 14, marginTop: 1, flexShrink: 0 }}>→</span>
                            <span style={{ fontSize: 13, color: "#92400e", lineHeight: 1.5 }}>{diff}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div style={{
                      background: "#f0fdf4", borderRadius: 12, padding: "14px 16px",
                      border: "1px solid #bbf7d0", display: "flex", alignItems: "center", gap: 10,
                    }}>
                      <span style={{ color: "#10b981", fontSize: 18 }}>✓</span>
                      <span style={{ fontSize: 13, color: "#15803d", fontWeight: 600 }}>
                        These sections are substantively identical across both documents.
                      </span>
                    </div>
                  )}

                  {/* Section actions */}
                  <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                    <button style={{
                      padding: "7px 15px", borderRadius: 8, fontSize: 12.5, fontWeight: 600,
                      background: "#0d1117", color: "#fff", border: "none", cursor: "pointer",
                    }}>
                      Draft improved version
                    </button>
                    <button style={{
                      padding: "7px 15px", borderRadius: 8, fontSize: 12.5, fontWeight: 600,
                      background: "#fff", color: "#475569", border: "1.5px solid #e2e8f0", cursor: "pointer",
                    }}>
                      Export comparison
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* Empty state */}
        {!sections && !loading && (
          <div style={{
            background: "#fff", borderRadius: 16, padding: "60px 28px",
            border: "1px solid #e8eaf0", textAlign: "center",
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: 16, margin: "0 auto 16px",
              background: "linear-gradient(135deg, #eef2ff, #e0e7ff)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26,
            }}>⇔</div>
            <p style={{ fontSize: 15, fontWeight: 600, color: "#475569", marginBottom: 8 }}>
              Select two documents to compare
            </p>
            <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6, maxWidth: 380, margin: "0 auto" }}>
              Pick any two agreements from the library above. We&apos;ll analyze them section by section
              and surface every difference, gap, and risk.
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </>
  );
}
