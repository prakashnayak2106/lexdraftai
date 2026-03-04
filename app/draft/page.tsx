"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import { ATTORNEYS, AGREEMENT_TYPES, QUICK_PROMPTS, MOCK_DRAFTS } from "@/lib/data";

type Output = { section: string; body: string; sourceLabel: string; docsCount: number };

export default function DraftPage() {
  const [selAttorneys, setSelAttorneys] = useState<string[]>([]);
  const [selTypes, setSelTypes] = useState<string[]>([]);
  const [prompt, setPrompt] = useState("");
  const [activeQuick, setActiveQuick] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<Output | null>(null);

  const toggle = <T,>(arr: T[], val: T): T[] =>
    arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];

  const chips = [
    ...selAttorneys.map(v => ({ v, kind: "attorney" as const })),
    ...selTypes.map(v => ({ v, kind: "type" as const })),
  ];

  const generate = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setOutput(null);
    setTimeout(() => {
      const draft = MOCK_DRAFTS[prompt] ?? MOCK_DRAFTS["Draft an Indemnification section for a SaaS Agreement"];
      setOutput({
        section: draft.section,
        body: draft.body,
        sourceLabel: [
          selAttorneys.length ? selAttorneys.join(", ") : "All Attorneys",
          selTypes.length ? selTypes.join(", ") : "All Agreement Types",
        ].join("  ·  "),
        docsCount: Math.max(3, selAttorneys.length * 3 + selTypes.length * 2 + 2),
      });
      setLoading(false);
    }, 1700 + Math.random() * 600);
  };

  return (
    <>
      <TopBar title="Draft Agreement" subtitle="Filter source documents, then describe what to draft" />

      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

        {/* ── LEFT FILTER PANEL ── */}
        <aside style={{
          width: 246, minWidth: 246,
          background: "#fff", borderRight: "1px solid #e8eaf0",
          display: "flex", flexDirection: "column", overflow: "hidden",
        }}>
          {/* Attorney filter */}
          <div style={{ padding: "18px 16px", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.2px", color: "#94a3b8", marginBottom: 12 }}>
              Filter by Attorney
            </div>
            {ATTORNEYS.map(a => {
              const on = selAttorneys.includes(a.name);
              return (
                <button key={a.id} onClick={() => setSelAttorneys(toggle(selAttorneys, a.name))} style={{
                  display: "flex", alignItems: "center", gap: 9, width: "100%",
                  padding: "7px 6px", borderRadius: 8, background: "none", border: "none",
                  cursor: "pointer", textAlign: "left", transition: "background 0.1s",
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#f8fafc"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "none"}
                >
                  <div style={{
                    width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                    border: on ? "none" : "1.5px solid #d1d5db",
                    background: on ? "#6366f1" : "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", fontSize: 10, fontWeight: 700, transition: "all 0.15s",
                  }}>{on && "✓"}</div>
                  <span style={{ fontSize: 12.5, flex: 1, color: on ? "#1e293b" : "#64748b", fontWeight: on ? 600 : 400 }}>
                    {a.name}
                  </span>
                  <span style={{ fontSize: 10.5, color: "#c4c9d4", background: "#f8fafc", padding: "1px 6px", borderRadius: 8 }}>
                    {a.docs}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Agreement type filter */}
          <div style={{ padding: "18px 16px", flex: 1, overflowY: "auto" }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.2px", color: "#94a3b8", marginBottom: 12 }}>
              Filter by Agreement Type
            </div>
            {AGREEMENT_TYPES.map(t => {
              const on = selTypes.includes(t.label);
              return (
                <button key={t.id} onClick={() => setSelTypes(toggle(selTypes, t.label))} style={{
                  display: "flex", alignItems: "center", gap: 9, width: "100%",
                  padding: "7px 6px", borderRadius: 8, background: "none", border: "none",
                  cursor: "pointer", textAlign: "left", transition: "background 0.1s",
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#f8fafc"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "none"}
                >
                  <div style={{
                    width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                    border: on ? "none" : "1.5px solid #d1d5db",
                    background: on ? "#6366f1" : "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", fontSize: 10, fontWeight: 700, transition: "all 0.15s",
                  }}>{on && "✓"}</div>
                  <span style={{ fontSize: 12.5, flex: 1, color: on ? "#1e293b" : "#64748b", fontWeight: on ? 600 : 400 }}>
                    {t.label}
                  </span>
                  <span style={{ fontSize: 10.5, color: "#c4c9d4", background: "#f8fafc", padding: "1px 6px", borderRadius: 8 }}>
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* ── RIGHT MAIN PANEL ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

          {/* Active source chips */}
          <div style={{
            minHeight: 46, padding: "8px 20px",
            borderBottom: "1px solid #e8eaf0",
            background: chips.length > 0 ? "#fffbeb" : "#f8fafc",
            display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap",
            transition: "background 0.2s",
          }}>
            {chips.length === 0 ? (
              <span style={{ fontSize: 12, color: "#94a3b8", fontStyle: "italic" }}>
                No filters applied — using all Knowledgebase documents as source
              </span>
            ) : (
              <>
                <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#d97706", marginRight: 4 }}>
                  Source:
                </span>
                {chips.map(c => (
                  <div key={c.v} style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    padding: "3px 10px 3px 10px", borderRadius: 20,
                    background: "#0d1117", color: "#fff",
                    fontSize: 11.5, fontWeight: 600,
                  }}>
                    {c.v}
                    <button onClick={() =>
                      c.kind === "attorney" ? setSelAttorneys(selAttorneys.filter(x => x !== c.v))
                        : setSelTypes(selTypes.filter(x => x !== c.v))
                    } style={{
                      background: "none", border: "none", color: "rgba(255,255,255,0.6)",
                      cursor: "pointer", fontSize: 14, lineHeight: 1, padding: 0,
                    }}>×</button>
                  </div>
                ))}
                <button onClick={() => { setSelAttorneys([]); setSelTypes([]); }} style={{
                  background: "none", border: "none", fontSize: 11.5, color: "#94a3b8",
                  cursor: "pointer", textDecoration: "underline", marginLeft: 4,
                }}>Clear all</button>
              </>
            )}
          </div>

          {/* Prompt area */}
          <div style={{
            background: "#fff", borderBottom: "1px solid #e8eaf0",
            padding: "16px 20px 14px", flexShrink: 0,
          }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#94a3b8", marginBottom: 10 }}>
              Drafting Request
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
              <textarea
                value={prompt}
                rows={2}
                onChange={e => { setPrompt(e.target.value); setActiveQuick(null); }}
                placeholder="e.g. Draft an Indemnification section for a SaaS Agreement in Sally Chen's style"
                style={{
                  flex: 1, padding: "11px 14px", border: "1.5px solid #e2e8f0",
                  borderRadius: 10, fontSize: 13.5, color: "#1e293b",
                  background: "#f8fafc", outline: "none", resize: "none",
                  fontFamily: "inherit", lineHeight: 1.55,
                  transition: "border-color 0.15s, background 0.15s",
                }}
                onFocus={e => { e.currentTarget.style.borderColor = "#6366f1"; e.currentTarget.style.background = "#fff"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.background = "#f8fafc"; }}
              />
              <button
                onClick={generate}
                disabled={!prompt.trim() || loading}
                style={{
                  padding: "11px 20px", borderRadius: 10, fontSize: 13, fontWeight: 700,
                  border: "none", cursor: prompt.trim() && !loading ? "pointer" : "not-allowed",
                  background: prompt.trim() && !loading
                    ? "linear-gradient(135deg, #f59e0b, #d97706)"
                    : "#e2e8f0",
                  color: prompt.trim() && !loading ? "#fff" : "#94a3b8",
                  height: 46, whiteSpace: "nowrap",
                  boxShadow: prompt.trim() && !loading ? "0 4px 14px rgba(245,158,11,0.3)" : "none",
                  transition: "all 0.2s",
                }}
              >
                {loading ? "Generating…" : "✦ Generate Draft"}
              </button>
            </div>

            {/* Quick prompts */}
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginTop: 10 }}>
              {QUICK_PROMPTS.map(q => (
                <button key={q.label} onClick={() => { setPrompt(q.prompt); setActiveQuick(q.label); }} style={{
                  padding: "5px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600,
                  border: `1.5px solid ${activeQuick === q.label ? "#6366f1" : "#e2e8f0"}`,
                  background: activeQuick === q.label ? "#eef2ff" : "#fff",
                  color: activeQuick === q.label ? "#4f46e5" : "#64748b",
                  cursor: "pointer", transition: "all 0.15s",
                }}>{q.label}</button>
              ))}
            </div>
          </div>

          {/* Output area */}
          <div style={{ flex: 1, overflowY: "auto", padding: "24px", background: "#f0f2ff" }}>

            {/* Loading skeleton */}
            {loading && (
              <div style={{ maxWidth: 800, margin: "0 auto" }}>
                <div style={{
                  background: "#fff", borderRadius: 16, padding: "28px 32px",
                  border: "1px solid #e8eaf0", boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                    <div style={{
                      width: 20, height: 20, borderRadius: "50%",
                      border: "2.5px solid #e2e8f0", borderTopColor: "#6366f1",
                    }} className="animate-spin" />
                    <span style={{ fontSize: 13, color: "#6366f1", fontWeight: 600 }}>
                      Analyzing source documents and generating draft in selected style…
                    </span>
                  </div>
                  {[100, 80, 92, 70, 85, 60].map((w, i) => (
                    <div key={i} style={{
                      height: 12, borderRadius: 6, background: "#f1f5f9",
                      marginBottom: 10, width: `${w}%`,
                    }} className="animate-pulse" />
                  ))}
                </div>
              </div>
            )}

            {/* Placeholder */}
            {!loading && !output && (
              <div style={{
                height: "100%", display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 16, color: "#94a3b8",
              }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 16,
                  background: "linear-gradient(135deg, #eef2ff, #e0e7ff)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 26,
                }}>✍</div>
                <div style={{ textAlign: "center", maxWidth: 340 }}>
                  <p style={{ fontSize: 15, fontWeight: 600, color: "#475569", marginBottom: 8 }}>
                    Ready to draft
                  </p>
                  <p style={{ fontSize: 13, lineHeight: 1.6, color: "#94a3b8" }}>
                    Select attorneys and agreement types on the left to filter your source documents,
                    then enter a drafting request above.
                  </p>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                  {["Private KB", "Attorney Style", "Firm IP Protected"].map(label => (
                    <div key={label} style={{
                      fontSize: 11, fontWeight: 600, padding: "5px 12px", borderRadius: 20,
                      background: "#fff", border: "1px solid #e2e8f0", color: "#64748b",
                    }}>✓ {label}</div>
                  ))}
                </div>
              </div>
            )}

            {/* Draft output */}
            {!loading && output && (
              <div style={{ maxWidth: 800, margin: "0 auto" }} className="animate-fadeIn">
                <div style={{
                  background: "#fff", borderRadius: 16, padding: "32px 36px",
                  border: "1px solid #e8eaf0", boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
                }}>

                  {/* Doc header */}
                  <div style={{
                    display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                    paddingBottom: 18, borderBottom: "2px solid #0d1117", marginBottom: 20,
                  }}>
                    <div>
                      <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#94a3b8" }}>
                        Generated Draft
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 800, color: "#0d1117", marginTop: 4, letterSpacing: "-0.3px" }}>
                        {output.section}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: "#94a3b8" }}>
                        Source Filter
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#6366f1", marginTop: 3 }}>{output.sourceLabel}</div>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{output.docsCount} docs referenced</div>
                    </div>
                  </div>

                  {/* Source chips */}
                  {chips.length > 0 && (
                    <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 20 }}>
                      {chips.map(c => (
                        <div key={c.v} style={{
                          display: "inline-flex", alignItems: "center", gap: 6,
                          padding: "4px 12px", borderRadius: 20, fontSize: 11.5, fontWeight: 600,
                          background: "#fffbeb", color: "#d97706", border: "1px solid #fde68a",
                        }}>
                          <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#f59e0b" }} />
                          {c.v}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Draft body */}
                  <div style={{
                    fontSize: 13.5, lineHeight: 1.85, color: "#1e293b",
                    whiteSpace: "pre-line", fontFamily: "'Georgia', 'Times New Roman', serif",
                  }}>
                    {output.body}
                  </div>

                  {/* Actions */}
                  <div style={{
                    display: "flex", gap: 8, marginTop: 24, paddingTop: 18,
                    borderTop: "1px solid #f1f5f9",
                  }}>
                    <button style={{
                      padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                      background: "#0d1117", color: "#fff", border: "none", cursor: "pointer",
                    }}>Copy Draft</button>
                    <button style={{
                      padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                      background: "#fff", color: "#475569", border: "1.5px solid #e2e8f0",
                      cursor: "pointer",
                    }}>Export .docx</button>
                    <button style={{
                      padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                      background: "#fff", color: "#475569", border: "1.5px solid #e2e8f0",
                      cursor: "pointer",
                    }}>Save to History</button>
                    <button onClick={generate} style={{
                      padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                      background: "#fff", color: "#475569", border: "1.5px solid #e2e8f0",
                      cursor: "pointer", marginLeft: "auto",
                    }}>↻ Regenerate</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
