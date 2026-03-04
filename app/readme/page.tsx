"use client";

import Link from "next/link";

const FEATURES = [
  {
    icon: "🧠",
    color: "#6366f1",
    title: "Private RAG Engine",
    desc: "Every draft is grounded in your firm's own documents — not generic LLM knowledge. Upload past agreements; the AI learns your clauses, style, and precedents.",
    tags: ["Vector Search", "Firm-Private", "Semantic Retrieval"],
  },
  {
    icon: "✍",
    color: "#8b5cf6",
    title: "AI Draft Generation",
    desc: "Generate contract sections, clauses, and full agreements in seconds. Filter by attorney and agreement type to match specific drafting styles.",
    tags: ["GPT-4 Powered", "Style Matching", "Quick Prompts"],
  },
  {
    icon: "🔍",
    color: "#0ea5e9",
    title: "NLP Smart Search",
    desc: "Find documents by meaning, not keywords. Describe what you remember — 'the SaaS deal with vendor liability for data breaches' — and get ranked matches.",
    tags: ["Semantic Search", "Relevance Scoring", "Clause Matching"],
  },
  {
    icon: "⚖",
    color: "#f59e0b",
    title: "Clause Risk Analyzer",
    desc: "Automatically scan every section of any agreement for risk. Get findings labeled High / Medium / OK with actionable recommendations.",
    tags: ["Risk Scoring", "Auto-Analysis", "Section-by-Section"],
  },
  {
    icon: "⇔",
    color: "#10b981",
    title: "Document Comparison",
    desc: "Compare any two agreements clause by clause. Spot differences, missing sections, and risk deltas at a glance with color-coded visual diff.",
    tags: ["Side-by-Side Diff", "Risk Delta", "Clause Matching"],
  },
  {
    icon: "🎯",
    color: "#ef4444",
    title: "Counterparty Intelligence",
    desc: "Build a profile on any counterparty. See their negotiation patterns, which terms they push back on, which they accept, and win/loss history.",
    tags: ["Negotiation Patterns", "Deal History", "Strategic Tips"],
  },
  {
    icon: "📋",
    color: "#06b6d4",
    title: "Plain-Language Deal Brief",
    desc: "Generate a client-ready summary of any complex agreement in plain English. Perfect for client communication and internal deal memos.",
    tags: ["Plain English", "Client-Ready", "Executive Summary"],
  },
  {
    icon: "📚",
    color: "#84cc16",
    title: "Document Library",
    desc: "Browse, filter, and search all indexed documents. Filter by attorney, agreement type, date, and status. Export and manage your knowledgebase.",
    tags: ["Full-Text Filter", "Attorney Tags", "Export Ready"],
  },
  {
    icon: "📜",
    color: "#f97316",
    title: "Draft History & Audit Log",
    desc: "Full audit trail of every AI-generated draft. Know who generated what, when, with which source documents — critical for compliance.",
    tags: ["Audit Trail", "Version History", "Compliance"],
  },
];

const USE_CASES = [
  {
    title: "New Matter Kickoff",
    icon: "🚀",
    steps: [
      "Attorney selects agreement type and practice area",
      "AI drafts standard sections from firm's best precedents",
      "Attorney reviews, edits, and saves to the knowledgebase",
      "Draft is ready in 20 minutes instead of 3 hours",
    ],
    outcome: "75% faster first-draft turnaround",
    color: "#6366f1",
  },
  {
    title: "Negotiation Prep",
    icon: "🎯",
    steps: [
      "Load counterparty profile in the Intelligence hub",
      "See which clauses they historically push back on",
      "Use Smart Search to find your most favorable precedents",
      "Enter negotiations with full strategic context",
    ],
    outcome: "3x better negotiation outcomes",
    color: "#10b981",
  },
  {
    title: "Due Diligence Review",
    icon: "🔎",
    steps: [
      "Upload the target company's agreements",
      "Run Clause Risk Analyzer on all documents at once",
      "Compare key agreements against your standard templates",
      "Generate plain-language summary for the deal team",
    ],
    outcome: "60% reduction in review time",
    color: "#f59e0b",
  },
];

const METRICS = [
  { label: "Faster First Draft", value: "75%", icon: "⚡", color: "#6366f1", detail: "From ~3 hours to under 45 minutes" },
  { label: "Documents Indexed", value: "247+", icon: "📄", color: "#8b5cf6", detail: "Across all practice areas" },
  { label: "Risk Flags Caught", value: "4.2×", icon: "🛡", color: "#ef4444", detail: "More issues found vs manual review" },
  { label: "Attorney Hours Saved", value: "~12h/wk", icon: "⏱", color: "#10b981", detail: "Per attorney, per week" },
  { label: "Negotiation Win Rate", value: "+38%", icon: "🏆", color: "#f59e0b", detail: "With counterparty intelligence" },
  { label: "Client Satisfaction", value: "4.9/5", icon: "⭐", color: "#0ea5e9", detail: "Based on deal brief quality" },
];

const TECH_STACK = [
  { name: "Next.js 15", role: "App framework", icon: "▲" },
  { name: "TypeScript", role: "Type safety", icon: "TS" },
  { name: "Private Vector DB", role: "Semantic retrieval", icon: "🗃" },
  { name: "GPT-4 / Claude", role: "Draft generation", icon: "🤖" },
  { name: "Private Cloud", role: "Firm-owned infra", icon: "🔒" },
  { name: "SOC 2 Ready", role: "Compliance", icon: "✅" },
];

export default function ReadmePage() {
  return (
    <div style={{
      height: "100vh",
      overflowY: "auto",
      background: "#f8fafc",
      fontFamily: "'Inter', -apple-system, sans-serif",
    }}>
      {/* NAV */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(255,255,255,0.9)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid #e2e8f0",
        padding: "0 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 60,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18,
          }}>⚖</div>
          <span style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>LexDraft AI</span>
          <span style={{
            fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
            background: "#eef2ff", color: "#4f46e5",
            textTransform: "uppercase", letterSpacing: "0.5px",
          }}>Product Overview</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <Link href="/login" style={{
            padding: "8px 20px", borderRadius: 10,
            fontSize: 13, fontWeight: 600, color: "#fff",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            textDecoration: "none",
            boxShadow: "0 2px 10px rgba(99,102,241,0.3)",
          }}>Sign In →</Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        background: "linear-gradient(145deg, #0c0c20 0%, #12123a 50%, #1a0a2e 100%)",
        padding: "80px 40px 100px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -100, left: "50%", transform: "translateX(-50%)",
          width: 600, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "6px 16px", borderRadius: 20,
          background: "rgba(99,102,241,0.15)",
          border: "1px solid rgba(99,102,241,0.3)",
          marginBottom: 28,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981" }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.7)", letterSpacing: "0.5px" }}>
            Private AI · Hargrove & Mercer LLP
          </span>
        </div>

        <h1 style={{
          fontSize: 56, fontWeight: 900, color: "#fff",
          letterSpacing: "-2px", lineHeight: 1.1,
          marginBottom: 20, maxWidth: 700, margin: "0 auto 20px",
        }}>
          The AI That Knows<br />
          <span style={{ background: "linear-gradient(90deg, #818cf8, #c084fc, #fb7185)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Your Firm&apos;s Law
          </span>
        </h1>

        <p style={{
          fontSize: 18, color: "rgba(255,255,255,0.55)", lineHeight: 1.7,
          maxWidth: 580, margin: "0 auto 40px",
        }}>
          LexDraft AI is a private RAG-powered legal drafting platform built on your firm&apos;s
          own agreements. Draft faster, negotiate smarter, and never leave your knowledge behind.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/login" style={{
            padding: "14px 32px", borderRadius: 12,
            fontSize: 15, fontWeight: 700, color: "#fff",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            textDecoration: "none",
            boxShadow: "0 4px 24px rgba(99,102,241,0.45)",
          }}>
            Start Demo →
          </Link>
          <a href="#features" style={{
            padding: "14px 32px", borderRadius: 12,
            fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(255,255,255,0.15)",
            textDecoration: "none", background: "rgba(255,255,255,0.05)",
          }}>
            View Features
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", gap: 40, justifyContent: "center", flexWrap: "wrap",
          marginTop: 60, paddingTop: 40,
          borderTop: "1px solid rgba(255,255,255,0.07)",
        }}>
          {[["247+", "Docs Indexed"], ["9", "Agreement Types"], ["6", "Attorneys Profiled"], ["10", "AI Features"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: "#818cf8", letterSpacing: "-1px" }}>{v}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4, fontWeight: 500 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* METRICS */}
      <section style={{ padding: "72px 40px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px", marginBottom: 12 }}>
              Measured Impact
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", maxWidth: 480, margin: "0 auto" }}>
              Real results from deploying LexDraft at mid-size law firms like Hargrove & Mercer.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {METRICS.map((m, i) => (
              <div key={i} style={{
                padding: "28px 24px",
                background: "#f8fafc",
                borderRadius: 20,
                border: "1px solid #e2e8f0",
                transition: "all 0.2s",
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: `${m.color}18`,
                  border: `1px solid ${m.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, marginBottom: 16,
                }}>{m.icon}</div>
                <div style={{ fontSize: 36, fontWeight: 900, color: m.color, letterSpacing: "-1px", marginBottom: 4 }}>
                  {m.value}
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>{m.label}</div>
                <div style={{ fontSize: 12.5, color: "#94a3b8" }}>{m.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: "72px 40px", background: "#f8fafc" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{
              display: "inline-flex", padding: "4px 14px", borderRadius: 20,
              background: "#eef2ff", color: "#4f46e5",
              fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px",
              marginBottom: 16,
            }}>Full Feature Set</div>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px", marginBottom: 12 }}>
              Everything your firm needs
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", maxWidth: 500, margin: "0 auto" }}>
              9 AI-powered features built specifically for law firms. All powered by your own document library.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{
                padding: "24px",
                background: "#fff",
                borderRadius: 20,
                border: "1px solid #e8eaf0",
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                transition: "all 0.2s",
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: `${f.color}14`,
                  border: `1px solid ${f.color}25`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, marginBottom: 14,
                }}>{f.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.65, marginBottom: 14 }}>{f.desc}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {f.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: 10.5, fontWeight: 600, padding: "3px 9px", borderRadius: 6,
                      background: `${f.color}10`, color: f.color,
                      border: `1px solid ${f.color}20`,
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section style={{ padding: "72px 40px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{
              display: "inline-flex", padding: "4px 14px", borderRadius: 20,
              background: "#f0fdf4", color: "#15803d",
              fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px",
              marginBottom: 16,
            }}>Real Workflows</div>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px", marginBottom: 12 }}>
              How attorneys use LexDraft
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {USE_CASES.map((uc, i) => (
              <div key={i} style={{
                background: "#f8fafc",
                borderRadius: 20,
                border: "1px solid #e2e8f0",
                padding: "28px 24px",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 3,
                  background: `linear-gradient(90deg, ${uc.color}, ${uc.color}80)`,
                }} />
                <div style={{ fontSize: 32, marginBottom: 14 }}>{uc.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: "#0f172a", marginBottom: 18 }}>{uc.title}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                  {uc.steps.map((step, j) => (
                    <div key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <div style={{
                        width: 20, height: 20, borderRadius: "50%",
                        background: `${uc.color}15`,
                        border: `1px solid ${uc.color}30`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 10, fontWeight: 700, color: uc.color,
                        flexShrink: 0, marginTop: 1,
                      }}>{j + 1}</div>
                      <span style={{ fontSize: 13, color: "#475569", lineHeight: 1.5 }}>{step}</span>
                    </div>
                  ))}
                </div>
                <div style={{
                  padding: "10px 14px", borderRadius: 10,
                  background: `${uc.color}10`,
                  border: `1px solid ${uc.color}25`,
                  fontSize: 13, fontWeight: 700, color: uc.color,
                }}>
                  📈 {uc.outcome}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS TABLE */}
      <section style={{ padding: "72px 40px", background: "#f8fafc" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px", marginBottom: 12 }}>
              LexDraft vs. Status Quo
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", maxWidth: 500, margin: "0 auto" }}>
              See how LexDraft transforms traditional legal workflows.
            </p>
          </div>
          <div style={{
            background: "#fff",
            borderRadius: 20,
            border: "1px solid #e2e8f0",
            overflow: "hidden",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "linear-gradient(135deg, #0c0c20, #12123a)" }}>
                  <th style={{ padding: "16px 20px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.7px" }}>Task</th>
                  <th style={{ padding: "16px 20px", textAlign: "center", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.7px" }}>Without LexDraft</th>
                  <th style={{ padding: "16px 20px", textAlign: "center", fontSize: 12, fontWeight: 700, color: "#818cf8", textTransform: "uppercase", letterSpacing: "0.7px" }}>With LexDraft</th>
                  <th style={{ padding: "16px 20px", textAlign: "center", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.7px" }}>Improvement</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Draft first agreement", "2–4 hours", "15–20 min", "75% faster"],
                  ["Find a precedent clause", "30–60 min", "< 2 min", "95% faster"],
                  ["Risk review of agreement", "3–5 hours", "Instant scan", "Auto-detected"],
                  ["Compare two agreements", "60–90 min", "Side-by-side in seconds", "98% faster"],
                  ["Prepare for negotiation", "2–3 hours", "20 min with counterparty profile", "80% faster"],
                  ["Client deal brief", "45–90 min", "Generated in 30 sec", "99% faster"],
                  ["Attorney onboarding (new matter style)", "Days", "Immediate style match", "Style cloned"],
                ].map(([task, before, after, improvement], i) => (
                  <tr key={i} style={{
                    borderBottom: "1px solid #f1f5f9",
                    background: i % 2 === 0 ? "#fff" : "#fafbff",
                  }}>
                    <td style={{ padding: "14px 20px", fontSize: 13.5, fontWeight: 600, color: "#0f172a" }}>{task}</td>
                    <td style={{ padding: "14px 20px", textAlign: "center", fontSize: 13, color: "#94a3b8" }}>{before}</td>
                    <td style={{ padding: "14px 20px", textAlign: "center", fontSize: 13, fontWeight: 600, color: "#4f46e5" }}>{after}</td>
                    <td style={{ padding: "14px 20px", textAlign: "center" }}>
                      <span style={{
                        fontSize: 11.5, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
                        background: "#f0fdf4", color: "#15803d", border: "1px solid #bbf7d0",
                      }}>{improvement}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section style={{ padding: "72px 40px", background: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px", marginBottom: 12 }}>
              Built for Enterprise Legal
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", maxWidth: 480, margin: "0 auto" }}>
              LexDraft is a private deployment — your data never leaves your infrastructure.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {TECH_STACK.map((t, i) => (
              <div key={i} style={{
                padding: "20px 22px",
                background: "#f8fafc",
                borderRadius: 16,
                border: "1px solid #e2e8f0",
                display: "flex", alignItems: "center", gap: 14,
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: "linear-gradient(135deg, #eef2ff, #e0e7ff)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, fontWeight: 800, color: "#4f46e5", flexShrink: 0,
                }}>{t.icon}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8" }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: 28, padding: "20px 24px",
            background: "linear-gradient(135deg, #eef2ff, #f5f3ff)",
            borderRadius: 16,
            border: "1px solid #c7d2fe",
            display: "flex", alignItems: "center", gap: 16,
          }}>
            <span style={{ fontSize: 28 }}>🔒</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#1e1b4b", marginBottom: 4 }}>
                Your data never leaves your firm
              </div>
              <p style={{ fontSize: 13, color: "#4f46e5", lineHeight: 1.6 }}>
                LexDraft is deployed as a private instance within your firm&apos;s cloud environment.
                All documents, drafts, and search queries stay on-premise. No data is sent to third-party AI providers without your control.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "80px 40px",
        background: "linear-gradient(145deg, #0c0c20 0%, #12123a 100%)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative" }}>
          <h2 style={{ fontSize: 40, fontWeight: 900, color: "#fff", letterSpacing: "-1px", marginBottom: 16 }}>
            Ready to draft smarter?
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginBottom: 36, maxWidth: 480, margin: "0 auto 36px" }}>
            Experience the full LexDraft AI platform. Demo pre-loaded with Hargrove & Mercer LLP&apos;s 247 documents.
          </p>
          <Link href="/login" style={{
            display: "inline-block",
            padding: "16px 40px", borderRadius: 14,
            fontSize: 16, fontWeight: 700, color: "#fff",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            textDecoration: "none",
            boxShadow: "0 4px 28px rgba(99,102,241,0.5)",
          }}>
            Launch Demo →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "24px 40px",
        background: "#0c0c20",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
          }}>⚖</div>
          <span style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.4)" }}>LexDraft AI</span>
        </div>
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.2)" }}>
          Private deployment · Hargrove & Mercer LLP · 2025
        </span>
        <Link href="/login" style={{ fontSize: 12, color: "#818cf8", textDecoration: "none", fontWeight: 600 }}>
          Sign In →
        </Link>
      </footer>
    </div>
  );
}
