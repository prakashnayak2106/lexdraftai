"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import { DOCUMENTS, NLP_EXAMPLE_QUERIES, NLP_RESULT_SETS, getNlpResultCategory, type NlpResult } from "@/lib/data";

const attColors: Record<string, { bg: string; text: string }> = {
  "Sally Chen":     { bg: "#eef2ff", text: "#4f46e5" },
  "Thomas Reed":    { bg: "#f1f5f9", text: "#475569" },
  "Jennifer Park":  { bg: "#fffbeb", text: "#d97706" },
  "Michael Torres": { bg: "#f0fdf4", text: "#15803d" },
  "Rachel Kim":     { bg: "#eff6ff", text: "#2563eb" },
};

function relevanceColor(score: number) {
  if (score >= 90) return { bg: "#f0fdf4", text: "#15803d", border: "#bbf7d0" };
  if (score >= 75) return { bg: "#eef2ff", text: "#4f46e5", border: "#c7d2fe" };
  return { bg: "#fffbeb", text: "#d97706", border: "#fde68a" };
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<NlpResult[] | null>(null);

  const runSearch = (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    setResults(null);
    setSubmitted(q);
    setTimeout(() => {
      const category = getNlpResultCategory(q);
      setResults(NLP_RESULT_SETS[category] ?? NLP_RESULT_SETS["default"]);
      setLoading(false);
    }, 1400 + Math.random() * 500);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") runSearch(query);
  };

  const isEmpty = !loading && !results;

  return (
    <>
      <TopBar
        title="Smart Search"
        subtitle="Describe what you remember — find documents by meaning, not keywords"
      />

      <div style={{ flex: 1, overflowY: "auto", padding: "32px 28px", background: "#f0f2ff" }}>

        {/* Search bar */}
        <div style={{
          maxWidth: 760,
          margin: isEmpty ? "80px auto 0" : "0 auto 28px",
          transition: "margin 0.4s",
        }}>
          {isEmpty && (
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{
                width: 56, height: 56, borderRadius: 16, margin: "0 auto 16px",
                background: "linear-gradient(135deg, #eef2ff, #e0e7ff)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 24,
              }}>⌕</div>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", marginBottom: 8, letterSpacing: "-0.3px" }}>
                Find documents by description
              </h2>
              <p style={{ fontSize: 13.5, color: "#64748b", lineHeight: 1.6, maxWidth: 480, margin: "0 auto" }}>
                Don&apos;t remember the company name or exact details? Describe what you recall —
                we&apos;ll match it semantically across the firm&apos;s entire knowledgebase.
              </p>
            </div>
          )}

          <div style={{ position: "relative" }}>
            <span style={{
              position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)",
              color: "#94a3b8", fontSize: 18, pointerEvents: "none",
            }}>⌕</span>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={handleKey}
              placeholder="e.g. the SaaS deal where the vendor had full liability for data breaches…"
              style={{
                width: "100%", paddingLeft: 48, paddingRight: 120, paddingTop: 14, paddingBottom: 14,
                border: "1.5px solid #e2e8f0", borderRadius: 14, fontSize: 14,
                color: "#1e293b", background: "#fff", outline: "none",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                fontFamily: "inherit",
                transition: "border-color 0.15s, box-shadow 0.15s",
              }}
              onFocus={e => {
                e.currentTarget.style.borderColor = "#6366f1";
                e.currentTarget.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.1), 0 2px 12px rgba(0,0,0,0.06)";
              }}
              onBlur={e => {
                e.currentTarget.style.borderColor = "#e2e8f0";
                e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)";
              }}
            />
            <button
              onClick={() => runSearch(query)}
              disabled={!query.trim() || loading}
              style={{
                position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)",
                padding: "8px 18px", borderRadius: 10, fontSize: 13, fontWeight: 700,
                border: "none", cursor: query.trim() && !loading ? "pointer" : "not-allowed",
                background: query.trim() && !loading
                  ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                  : "#e2e8f0",
                color: query.trim() && !loading ? "#fff" : "#94a3b8",
                transition: "all 0.2s",
                boxShadow: query.trim() && !loading ? "0 3px 10px rgba(99,102,241,0.35)" : "none",
              }}
            >
              {loading ? "Searching…" : "Search"}
            </button>
          </div>

          {/* Example queries */}
          {isEmpty && (
            <div style={{ marginTop: 20 }}>
              <p style={{ fontSize: 11.5, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 10, textAlign: "center" }}>
                Try an example
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                {NLP_EXAMPLE_QUERIES.map(q => (
                  <button
                    key={q}
                    onClick={() => { setQuery(q); runSearch(q); }}
                    style={{
                      padding: "7px 14px", borderRadius: 20, fontSize: 12.5, fontWeight: 500,
                      border: "1.5px solid #e2e8f0", background: "#fff", color: "#475569",
                      cursor: "pointer", transition: "all 0.15s",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = "#6366f1";
                      e.currentTarget.style.color = "#4f46e5";
                      e.currentTarget.style.background = "#eef2ff";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = "#e2e8f0";
                      e.currentTarget.style.color = "#475569";
                      e.currentTarget.style.background = "#fff";
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Loading state */}
        {loading && (
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            <div style={{
              background: "#fff", borderRadius: 16, padding: "28px 28px",
              border: "1px solid #e8eaf0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
              display: "flex", alignItems: "center", gap: 14, marginBottom: 12,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                border: "3px solid #e2e8f0", borderTopColor: "#6366f1",
                animation: "spin 0.8s linear infinite",
              }} />
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: "#1e293b" }}>
                  Analyzing semantic meaning…
                </p>
                <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>
                  Matching your description against 247 documents in the knowledgebase
                </p>
              </div>
            </div>
            {[1, 2, 3].map(i => (
              <div key={i} style={{
                background: "#fff", borderRadius: 16, padding: "22px 24px",
                border: "1px solid #e8eaf0", marginBottom: 10, opacity: 1 - (i - 1) * 0.2,
              }}>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: "#f1f5f9" }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ height: 14, background: "#f1f5f9", borderRadius: 6, width: "60%", marginBottom: 10 }} />
                    <div style={{ height: 11, background: "#f1f5f9", borderRadius: 6, width: "40%", marginBottom: 14 }} />
                    <div style={{ height: 10, background: "#f1f5f9", borderRadius: 6, width: "90%", marginBottom: 6 }} />
                    <div style={{ height: 10, background: "#f1f5f9", borderRadius: 6, width: "70%" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Results */}
        {results && !loading && (
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            {/* Result meta */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>
                  {results.length} documents matched
                </span>
                <span style={{ fontSize: 13, color: "#94a3b8", marginLeft: 8 }}>
                  for &ldquo;{submitted}&rdquo;
                </span>
              </div>
              <button
                onClick={() => { setResults(null); setSubmitted(""); setQuery(""); }}
                style={{
                  fontSize: 12.5, fontWeight: 600, color: "#6366f1",
                  background: "none", border: "none", cursor: "pointer",
                }}
              >
                ← New search
              </button>
            </div>

            {/* Result cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {results.map((result, idx) => {
                const doc = DOCUMENTS.find(d => d.id === result.docId);
                if (!doc) return null;
                const rel = relevanceColor(result.relevance);
                const atc = attColors[doc.attorney] || { bg: "#f1f5f9", text: "#475569" };
                return (
                  <div
                    key={idx}
                    style={{
                      background: "#fff", borderRadius: 16, padding: "20px 24px",
                      border: "1px solid #e8eaf0", boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                      transition: "box-shadow 0.15s, transform 0.15s",
                      cursor: "pointer",
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.09)";
                      (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)";
                      (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0 }}>
                        <span style={{ fontSize: 20, flexShrink: 0 }}>{doc.format === "PDF" ? "📕" : "📄"}</span>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {doc.name}
                          </div>
                          <div style={{ fontSize: 11.5, color: "#94a3b8", marginTop: 2 }}>
                            Matched section: <span style={{ color: "#475569", fontWeight: 600 }}>{result.matchedSection}</span>
                          </div>
                        </div>
                      </div>
                      <div style={{
                        flexShrink: 0, marginLeft: 16,
                        padding: "5px 13px", borderRadius: 20, fontSize: 13, fontWeight: 800,
                        background: rel.bg, color: rel.text, border: `1px solid ${rel.border}`,
                      }}>
                        {result.relevance}% match
                      </div>
                    </div>

                    {/* Badges */}
                    <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 14 }}>
                      <span style={{
                        fontSize: 11.5, fontWeight: 600, padding: "3px 10px", borderRadius: 20,
                        background: atc.bg, color: atc.text,
                      }}>{doc.attorney}</span>
                      <span style={{
                        fontSize: 11.5, fontWeight: 600, padding: "3px 10px", borderRadius: 20,
                        background: "#f1f5f9", color: "#475569",
                      }}>{doc.type}</span>
                      <span style={{
                        fontSize: 11.5, fontWeight: 600, padding: "3px 10px", borderRadius: 20,
                        background: "#f8fafc", color: "#94a3b8", border: "1px solid #e2e8f0",
                      }}>{doc.date}</span>
                    </div>

                    {/* Match reasons */}
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                      <span style={{ fontSize: 10.5, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.6px", alignSelf: "center" }}>
                        Why matched:
                      </span>
                      {result.matchReasons.map(r => (
                        <span key={r} style={{
                          fontSize: 11, fontWeight: 600, padding: "2px 9px", borderRadius: 5,
                          background: "#fffbeb", color: "#d97706", border: "1px solid #fde68a",
                        }}>{r}</span>
                      ))}
                    </div>

                    {/* Excerpt */}
                    <div style={{
                      background: "#f8fafc", borderRadius: 10, padding: "12px 14px",
                      borderLeft: "3px solid #6366f1",
                    }}>
                      <p style={{
                        fontSize: 12.5, color: "#475569", lineHeight: 1.65,
                        fontFamily: "'Georgia', 'Times New Roman', serif",
                        fontStyle: "italic",
                      }}>
                        &ldquo;{result.excerpt}&rdquo;
                      </p>
                    </div>

                    {/* Actions */}
                    <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                      <button style={{
                        padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600,
                        background: "#0d1117", color: "#fff", border: "none", cursor: "pointer",
                      }}>
                        View Document
                      </button>
                      <button style={{
                        padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600,
                        background: "#fff", color: "#475569", border: "1.5px solid #e2e8f0",
                        cursor: "pointer",
                      }}>
                        Use in Draft
                      </button>
                      <button style={{
                        padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600,
                        background: "#fff", color: "#6366f1", border: "1.5px solid #c7d2fe",
                        cursor: "pointer",
                      }}>
                        Compare →
                      </button>
                    </div>
                  </div>
                );
              })}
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
