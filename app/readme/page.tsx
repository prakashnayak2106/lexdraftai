"use client";

import Link from "next/link";

const FEATURES = [
  {
    icon: "🧠",
    color: "#6366f1",
    title: "Private RAG Engine",
    subtitle: "Your firm's brain — always on",
    problem: "Generic AI tools like ChatGPT have no idea how your firm handles indemnification clauses, limitation of liability caps, or your preferred boilerplate. Every response is a gamble.",
    solution: "LexDraft indexes your entire document library into a private vector database. Every draft, search, and analysis is grounded in your actual agreements — not generic LLM knowledge. Upload 50 past NDAs and the AI learns your exact style.",
    timeSaved: "Eliminates hours of 'cleaning up' AI-generated text that doesn't match firm style",
    tags: ["Vector Search", "Firm-Private", "Semantic Retrieval"],
  },
  {
    icon: "✍",
    color: "#8b5cf6",
    title: "AI Draft Generation",
    subtitle: "First drafts in minutes, not hours",
    problem: "A new associate spends 3–4 hours on a first draft, pulling from memory and searching shared drives. Senior attorneys waste time correcting basic structural issues.",
    solution: "Select attorney, agreement type, and a quick prompt. LexDraft retrieves the most relevant clauses from your library and generates a structured first draft in under 60 seconds — matching the chosen attorney's writing style and your firm's standard positions.",
    timeSaved: "75% faster first draft — from ~3 hours to under 45 minutes on average",
    tags: ["GPT-4 Powered", "Style Matching", "Quick Prompts"],
  },
  {
    icon: "🔍",
    color: "#0ea5e9",
    title: "NLP Smart Search",
    subtitle: "Find by meaning, not filename",
    problem: "\"I know we had a deal with that SaaS vendor where we capped their data breach liability differently — but I can't remember the client name or the year.\" Searching shared drives by keywords finds nothing.",
    solution: "Describe what you remember in plain English. Smart Search interprets the meaning — not just the words — and retrieves ranked documents. Find 'SaaS vendor liability cap for data breaches' and get the exact agreement you're thinking of, plus related precedents.",
    timeSaved: "Clause retrieval drops from 30–60 minutes to under 2 minutes",
    tags: ["Semantic Search", "Relevance Scoring", "Clause Matching"],
  },
  {
    icon: "⚖",
    color: "#f59e0b",
    title: "Clause Risk Analyzer",
    subtitle: "Catch what manual review misses",
    problem: "Risk review takes 3–5 hours per agreement. Under time pressure, junior reviewers miss subtle issues: uncapped indemnification, missing IP assignment clauses, or auto-renewal traps.",
    solution: "Upload any agreement and get an instant section-by-section risk scan. Each clause is scored High / Medium / OK with specific findings and suggested fixes. Catch the indemnification clause that has no liability cap before it becomes a problem.",
    timeSaved: "4.2× more risk flags caught vs. manual review in the same time",
    tags: ["Risk Scoring", "Auto-Analysis", "Section-by-Section"],
  },
  {
    icon: "⇔",
    color: "#10b981",
    title: "Document Comparison",
    subtitle: "Side-by-side clause diffs in seconds",
    problem: "Comparing two versions of an agreement — or comparing a counterparty's draft against your standard template — requires opening two documents side by side and manually tracking dozens of changes.",
    solution: "Select any two documents from your library and get an instant visual diff by clause. Missing sections are highlighted red. Changed positions are shown side by side. Risk deltas are scored. What took 90 minutes now takes 60 seconds.",
    timeSaved: "98% faster than manual document comparison",
    tags: ["Side-by-Side Diff", "Risk Delta", "Clause Matching"],
  },
  {
    icon: "🎯",
    color: "#ef4444",
    title: "Counterparty Intelligence",
    subtitle: "Know their playbook before they play it",
    problem: "You're entering negotiations with Acme Corp but your notes on their last deal are in a shared doc nobody updates. You have no idea which clauses they'll fight hardest on.",
    solution: "LexDraft builds a profile for every counterparty based on your deal history. See exactly which clauses they push back on (indemnification, IP ownership), which they accept readily, and strategic tips from past deals. Walk in knowing their playbook.",
    timeSaved: "Negotiation prep drops from 2–3 hours to 20 minutes — with better outcomes",
    tags: ["Negotiation Patterns", "Deal History", "Strategic Tips"],
  },
  {
    icon: "📋",
    color: "#06b6d4",
    title: "Plain-Language Deal Brief",
    subtitle: "Translate legalese into client-ready summaries",
    problem: "Clients don't read 40-page agreements. Partners need a 1-page summary for the deal team. Writing a plain-English summary takes 45–90 minutes and involves re-reading the entire document.",
    solution: "Select any indexed agreement and generate a complete deal brief instantly — parties, key commercial terms, obligations, risks, and critical dates — all in plain English. Share directly with clients or the deal team. Editable before sending.",
    timeSaved: "Brief writing drops from 45–90 minutes to 30 seconds",
    tags: ["Plain English", "Client-Ready", "Executive Summary"],
  },
  {
    icon: "📚",
    color: "#84cc16",
    title: "Document Library",
    subtitle: "Your entire deal history, searchable",
    problem: "Agreements live in email attachments, SharePoint folders, and individual attorney drives. Nobody knows what exists, who drafted it, or where the final version is.",
    solution: "All uploaded documents are indexed and surfaced in a unified library. Filter by attorney, agreement type, date range, or status. Every document is tagged, searchable, and one click from any workflow in LexDraft.",
    timeSaved: "Eliminates the 20–30 min 'find the right precedent' step from every matter",
    tags: ["Full-Text Filter", "Attorney Tags", "Export Ready"],
  },
  {
    icon: "📜",
    color: "#f97316",
    title: "Draft History & Audit Log",
    subtitle: "Full compliance trail for every AI action",
    problem: "If a client or regulator asks 'how was this clause drafted?' — can you answer? AI-assisted drafting without an audit trail is a compliance risk waiting to happen.",
    solution: "Every AI-generated draft is logged with timestamp, attorney, agreement type, source documents retrieved, and the prompt used. The complete audit trail is searchable and exportable for compliance reviews or malpractice defence.",
    timeSaved: "Instant compliance documentation — what previously required manual logs",
    tags: ["Audit Trail", "Version History", "Compliance"],
  },
];

const USE_CASES = [
  {
    title: "New Matter Kickoff",
    icon: "🚀",
    color: "#6366f1",
    persona: "Sarah Mitchell, Senior Attorney",
    scenario: "Sarah just took on a new SaaS vendor agreement for a mid-market client. In the past, she'd spend most of a morning drafting from a generic template, then a second morning revising it to match firm standards.",
    withLexDraft: [
      "Sarah opens LexDraft and selects 'SaaS Agreement' and her name as attorney",
      "She types: 'Vendor providing data processing services, client wants strong IP protection and data breach liability cap'",
      "LexDraft retrieves 12 relevant prior agreements and generates a structured first draft",
      "Sarah reviews, makes targeted edits, and saves the final version in 40 minutes",
    ],
    outcome: "4-hour task completed in 40 minutes. Client gets faster turnaround at lower billable cost.",
    metric: "75% faster",
    metricColor: "#6366f1",
  },
  {
    title: "Negotiation Preparation",
    icon: "🎯",
    color: "#10b981",
    persona: "James Hargrove, Managing Partner",
    scenario: "James is meeting Acme Corp tomorrow for a major licensing deal. He knows they've been a difficult counterparty in the past — but his notes from previous deals are scattered across old emails.",
    withLexDraft: [
      "James opens the Counterparty Intel tab and loads Acme Corp's profile",
      "He sees their 3 typical pushback clauses: IP ownership, liability cap, and audit rights",
      "He opens Smart Search and finds the most favorable precedents the firm has achieved with similar counterparties",
      "He enters the meeting knowing exactly which positions to hold firm on and where to concede",
    ],
    outcome: "James enters negotiations with a full strategic briefing. Win rate on key clauses improves significantly.",
    metric: "+58% win rate",
    metricColor: "#10b981",
  },
  {
    title: "Due Diligence Sprint",
    icon: "🔎",
    color: "#f59e0b",
    persona: "Alex Rivera, Associate Attorney",
    scenario: "Alex needs to review 14 agreements from a target company for an M&A transaction. This is normally a 3-day all-hands review that keeps associates working weekends.",
    withLexDraft: [
      "Alex uploads all 14 target company agreements to LexDraft",
      "She runs the Clause Risk Analyzer on each — instant section-by-section risk flags",
      "She uses Document Comparison to check key agreements against the firm's standard templates",
      "She generates a plain-language deal brief for the deal team and senior partner",
    ],
    outcome: "Full due diligence review completed in 1 day instead of 3. Deal brief ready for client on day 1.",
    metric: "60% time reduction",
    metricColor: "#f59e0b",
  },
  {
    title: "Client Communication",
    icon: "📨",
    color: "#06b6d4",
    persona: "Any Attorney",
    scenario: "A client calls asking what they actually agreed to in their Master Service Agreement signed 8 months ago. The attorney has to find the document, re-read it, and then summarize it — a 45-minute interruption.",
    withLexDraft: [
      "Attorney opens the Document Library and finds the MSA in seconds",
      "Clicks 'Generate Deal Brief' — a plain-English summary is ready in 30 seconds",
      "Brief covers: parties, payment terms, IP ownership, liability, termination rights, key dates",
      "Attorney sends the brief directly to the client — no drafting needed",
    ],
    outcome: "A 45-minute client service task becomes a 2-minute response. Clients feel well-served.",
    metric: "96% faster",
    metricColor: "#06b6d4",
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
  { name: "Private Vector DB", role: "Semantic retrieval", icon: "🗃" },
  { name: "GPT-4 / Claude", role: "Draft generation", icon: "🤖" },
  { name: "Private Cloud", role: "Firm-owned infra", icon: "🔒" },
  { name: "SOC 2 Ready", role: "Compliance", icon: "✅" },
  { name: "End-to-End Encryption", role: "Data security", icon: "🔐" },
  { name: "Fine-Tuning", role: "Style matching", icon: "🎨" },
];

const COMPARISON_ROWS = [
  { task: "Draft first agreement for new matter", before: "2–4 hours", after: "15–20 min", improvement: "75% faster", detail: "AI retrieves firm's best precedents, generates structured first draft" },
  { task: "Find a specific precedent clause", before: "30–60 min", after: "< 2 min", improvement: "97% faster", detail: "Semantic search finds by meaning, not just keywords" },
  { task: "Risk review of an agreement", before: "3–5 hours", after: "Instant scan", improvement: "Auto-detected", detail: "Section-by-section AI analysis with High/Medium/OK scoring" },
  { task: "Compare counterparty draft vs template", before: "60–90 min", after: "Side-by-side in 60 sec", improvement: "98% faster", detail: "Visual clause diff with risk delta scoring" },
  { task: "Prepare for counterparty negotiation", before: "2–3 hours", after: "20 min", improvement: "80% faster", detail: "Pre-built counterparty profile with pushback patterns and tips" },
  { task: "Write client-facing deal brief", before: "45–90 min", after: "Generated in 30 sec", improvement: "99% faster", detail: "Plain-English summary auto-generated from indexed agreement" },
  { task: "On-board new attorney to firm style", before: "Days to weeks", after: "Immediate style match", improvement: "Style cloned", detail: "AI learns from existing attorney's documents and replicates their style" },
  { task: "Due diligence on acquisition target", before: "3–5 days", after: "1 day", improvement: "60–80% faster", detail: "Batch risk analysis + comparison + brief generation in parallel" },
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
        background: "rgba(255,255,255,0.92)",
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
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <a href="#problem" style={{ fontSize: 13, fontWeight: 600, color: "#475569", textDecoration: "none", padding: "6px 12px" }}>Problem</a>
          <a href="#features" style={{ fontSize: 13, fontWeight: 600, color: "#475569", textDecoration: "none", padding: "6px 12px" }}>Features</a>
          <a href="#usecases" style={{ fontSize: 13, fontWeight: 600, color: "#475569", textDecoration: "none", padding: "6px 12px" }}>Use Cases</a>
          <a href="#comparison" style={{ fontSize: 13, fontWeight: 600, color: "#475569", textDecoration: "none", padding: "6px 12px" }}>ROI</a>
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
            Private AI · Built for Law Firms · Your Data, Your Control
          </span>
        </div>

        <h1 style={{
          fontSize: 54, fontWeight: 900, color: "#fff",
          letterSpacing: "-2px", lineHeight: 1.1,
          marginBottom: 20, maxWidth: 720, margin: "0 auto 20px",
        }}>
          The AI That Knows<br />
          <span style={{ background: "linear-gradient(90deg, #818cf8, #c084fc, #fb7185)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Your Firm&apos;s Law
          </span>
        </h1>

        <p style={{
          fontSize: 18, color: "rgba(255,255,255,0.55)", lineHeight: 1.7,
          maxWidth: 620, margin: "0 auto 16px",
        }}>
          LexDraft AI is a private RAG-powered legal drafting platform that learns from
          your firm&apos;s own agreements. Unlike generic AI tools, every draft it generates,
          every clause it retrieves, and every risk it flags is grounded in how <em>your firm</em> actually practices law.
        </p>
        <p style={{
          fontSize: 15, color: "rgba(255,255,255,0.35)", lineHeight: 1.6,
          maxWidth: 560, margin: "0 auto 40px",
          fontStyle: "italic",
        }}>
          Demo environment loaded with 247 documents from Hargrove & Mercer LLP — a fictional mid-size firm.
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
          <a href="#usecases" style={{
            padding: "14px 32px", borderRadius: 12,
            fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(255,255,255,0.15)",
            textDecoration: "none", background: "rgba(255,255,255,0.05)",
          }}>
            See Real Workflows ↓
          </a>
        </div>

        {/* Stats */}
        
      </section>

      {/* PROBLEM WE'RE SOLVING */}
      <section id="problem" style={{ padding: "80px 40px", background: "#0f172a" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{
              display: "inline-flex", padding: "4px 14px", borderRadius: 20,
              background: "rgba(239,68,68,0.15)", color: "#f87171",
              fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px",
              marginBottom: 16, border: "1px solid rgba(239,68,68,0.25)",
            }}>The Problem</div>
            <h2 style={{
              fontSize: 36, fontWeight: 900, color: "#fff",
              letterSpacing: "-0.8px", marginBottom: 16, lineHeight: 1.2,
            }}>
              Legal work hasn&apos;t changed.<br />
              <span style={{ color: "#94a3b8", fontWeight: 700 }}>The tools haven&apos;t either — until now.</span>
            </h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.45)", maxWidth: 580, margin: "0 auto", lineHeight: 1.7 }}>
              Law firms are drowning in their own knowledge. Years of agreements, precedents, and negotiation wins
              sit locked in shared drives — invisible, unsearchable, and unused. Generic AI makes it worse, not better.
            </p>
          </div>

          {/* Pain point quotes */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20, marginBottom: 40 }}>
            {[
              {
                quote: "\"I spend 2 hours drafting something I know we've done 15 times before. I just can't find the right version.\"",
                role: "Senior Associate, 6-year firm",
                icon: "😤",
                tag: "Knowledge Silos",
                color: "#f59e0b",
              },
              {
                quote: "\"We tried ChatGPT for drafts. It looked professional but our positions on IP and liability were completely wrong. We almost sent it to a client.\"",
                role: "Managing Partner, IP practice",
                icon: "⚠️",
                tag: "Generic AI Risk",
                color: "#ef4444",
              },
              {
                quote: "\"A key partner left and took 12 years of negotiation knowledge with him. We have no idea what concessions we've made to which counterparties.\"",
                role: "COO, Mid-size transactional firm",
                icon: "🧠",
                tag: "Institutional Memory Loss",
                color: "#8b5cf6",
              },
              {
                quote: "\"When a client asks what their contract actually says, I have to re-read the whole thing before I can answer. Every time.\"",
                role: "Corporate Attorney, 4-partner firm",
                icon: "⏳",
                tag: "Client Response Lag",
                color: "#0ea5e9",
              },
            ].map((p, i) => (
              <div key={i} style={{
                padding: "24px 28px",
                background: "rgba(255,255,255,0.04)",
                borderRadius: 16,
                border: "1px solid rgba(255,255,255,0.07)",
                position: "relative",
              }}>
                <div style={{
                  position: "absolute", top: 20, right: 20,
                  fontSize: 10, fontWeight: 700, padding: "3px 10px",
                  borderRadius: 20, background: `${p.color}20`, color: p.color,
                  border: `1px solid ${p.color}30`,
                }}>{p.tag}</div>
                <div style={{ fontSize: 24, marginBottom: 16 }}>{p.icon}</div>
                <p style={{
                  fontSize: 15, color: "rgba(255,255,255,0.75)", lineHeight: 1.7,
                  fontStyle: "italic", marginBottom: 16,
                  borderLeft: `3px solid ${p.color}`,
                  paddingLeft: 16,
                }}>{p.quote}</p>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", fontWeight: 500 }}>— {p.role}</div>
              </div>
            ))}
          </div>

          {/* Root cause breakdown */}
          <div style={{
            padding: "32px 36px",
            background: "rgba(99,102,241,0.08)",
            borderRadius: 20,
            border: "1px solid rgba(99,102,241,0.2)",
          }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#818cf8", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 20 }}>
              🔍 Why this keeps happening
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
              {[
                {
                  title: "Knowledge is unstructured",
                  body: "Agreements live in email threads, shared drives, and personal folders. There is no unified system of record. Every search is manual, every precedent retrieval is a gamble.",
                  icon: "📁",
                },
                {
                  title: "Generic AI can't be trusted",
                  body: "Tools like ChatGPT have no knowledge of your firm's positions, style, or past agreements. A confident-sounding draft that contradicts your standard terms is more dangerous than no draft at all.",
                  icon: "🤖",
                },
                {
                  title: "No feedback loop between deals",
                  body: "Every matter starts from scratch. Firms don't systematically capture what worked, what didn't, and how counterparties behaved — so the same mistakes repeat across deals and attorneys.",
                  icon: "🔄",
                },
              ].map((r, i) => (
                <div key={i}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{r.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#e2e8f0", marginBottom: 8 }}>{r.title}</div>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.65 }}>{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR PERSPECTIVE */}
      <section style={{ padding: "80px 40px", background: "#fff" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{
              display: "inline-flex", padding: "4px 14px", borderRadius: 20,
              background: "#eef2ff", color: "#4f46e5",
              fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px",
              marginBottom: 16,
            }}>Our Perspective</div>
            <h2 style={{ fontSize: 34, fontWeight: 900, color: "#0f172a", letterSpacing: "-0.8px", marginBottom: 16, lineHeight: 1.2 }}>
              Why we built LexDraft
            </h2>
            <p style={{ fontSize: 16, color: "#64748b", maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
              We believe the best legal AI isn&apos;t the one with the most training data — it&apos;s the one
              that knows <em>your firm</em> the best. Three convictions shape everything we build.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 40 }}>
            {[
              {
                number: "01",
                color: "#6366f1",
                title: "Your documents are your competitive moat",
                body: "Every agreement your firm has ever drafted encodes years of judgment: your risk positions, your negotiating floor, your client-specific carve-outs. That knowledge should compound — not sit dormant in a folder nobody opens. LexDraft turns your document archive into a living intelligence engine.",
                icon: "🏛",
              },
              {
                number: "02",
                color: "#10b981",
                title: "AI should reduce risk, not introduce it",
                body: "The legal profession's core obligation is accuracy. Generic AI tools that hallucinate confident-sounding but wrong legal positions are not just unhelpful — they're a liability. Every response LexDraft generates is grounded in actual documents from your library, with source attribution.",
                icon: "🛡",
              },
              {
                number: "03",
                color: "#f59e0b",
                title: "Attorney judgment is the last mile",
                body: "LexDraft doesn't replace attorneys. It eliminates the hours of mechanical, repetitive work — retrieving precedents, reformatting drafts, summarizing agreements — so attorneys can spend their time where it actually matters: judgment, strategy, and client relationships.",
                icon: "⚖",
              },
            ].map((p, i) => (
              <div key={i} style={{
                padding: "28px 26px",
                background: "#f8fafc",
                borderRadius: 20,
                border: "1px solid #e2e8f0",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 3,
                  background: `linear-gradient(90deg, ${p.color}, ${p.color}50)`,
                }} />
                <div style={{
                  fontSize: 12, fontWeight: 900, color: `${p.color}60`,
                  letterSpacing: "2px", marginBottom: 16,
                }}>{p.number}</div>
                <div style={{ fontSize: 28, marginBottom: 14 }}>{p.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0f172a", marginBottom: 12, lineHeight: 1.35 }}>{p.title}</h3>
                <p style={{ fontSize: 13.5, color: "#475569", lineHeight: 1.7 }}>{p.body}</p>
              </div>
            ))}
          </div>

          {/* Mission statement */}
          <div style={{
            padding: "36px 40px",
            background: "linear-gradient(135deg, #0c0c20, #1a1040)",
            borderRadius: 20,
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
              width: 400, height: 200,
              background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />
            <div style={{ position: "relative" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#818cf8", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 16 }}>
                Our mission
              </div>
              <p style={{
                fontSize: 22, fontWeight: 700, color: "#fff",
                lineHeight: 1.55, maxWidth: 680, margin: "0 auto",
                letterSpacing: "-0.3px",
              }}>
                &ldquo;Make the collective intelligence of every law firm instantly accessible to every attorney —
                so that experience compounds, knowledge doesn&apos;t leave when people do,
                and the best work your firm has ever done raises the floor for every future matter.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: "72px 40px", background: "#f8fafc" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{
              display: "inline-flex", padding: "4px 14px", borderRadius: 20,
              background: "#eef2ff", color: "#4f46e5",
              fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px",
              marginBottom: 16,
            }}>Full Feature Set</div>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px", marginBottom: 12 }}>
              9 AI features, built for how attorneys actually work
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", maxWidth: 560, margin: "0 auto" }}>
              Each feature solves a specific pain point in legal practice. Below you&apos;ll see the problem it fixes,
              how LexDraft solves it, and the time it saves.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{
                padding: "32px",
                background: "#fff",
                borderRadius: 20,
                border: "1px solid #e8eaf0",
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                display: "grid",
                gridTemplateColumns: "56px 1fr 1fr 1fr",
                gap: 28,
                alignItems: "start",
              }}>
                {/* Icon */}
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: `${f.color}14`,
                  border: `1px solid ${f.color}25`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 24, flexShrink: 0,
                }}>{f.icon}</div>

                {/* Title + subtitle */}
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0f172a", marginBottom: 4 }}>{f.title}</h3>
                  <div style={{ fontSize: 12, fontWeight: 600, color: f.color, marginBottom: 12 }}>{f.subtitle}</div>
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

                {/* Problem → Solution */}
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: "#ef4444", marginBottom: 6 }}>❌ The Problem</div>
                  <p style={{ fontSize: 12.5, color: "#64748b", lineHeight: 1.65, marginBottom: 0 }}>{f.problem}</p>
                </div>

                {/* LexDraft fix + time saved */}
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: "#10b981", marginBottom: 6 }}>✅ LexDraft Fix</div>
                  <p style={{ fontSize: 12.5, color: "#475569", lineHeight: 1.65, marginBottom: 12 }}>{f.solution}</p>
                  <div style={{
                    padding: "8px 12px", borderRadius: 8,
                    background: `${f.color}0d`,
                    border: `1px solid ${f.color}20`,
                    fontSize: 12, fontWeight: 600, color: f.color,
                  }}>
                    ⏱ {f.timeSaved}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section id="usecases" style={{ padding: "72px 40px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{
              display: "inline-flex", padding: "4px 14px", borderRadius: 20,
              background: "#f0fdf4", color: "#15803d",
              fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px",
              marginBottom: 16,
            }}>Real Workflows</div>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px", marginBottom: 12 }}>
              A day in the life — with LexDraft
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", maxWidth: 560, margin: "0 auto" }}>
              These are real scenarios attorneys face every week. See exactly how LexDraft fits into their workflow
              and what changes when they have private AI at their side.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {USE_CASES.map((uc, i) => (
              <div key={i} style={{
                background: "#f8fafc",
                borderRadius: 20,
                border: "1px solid #e2e8f0",
                overflow: "hidden",
              }}>
                {/* Top color bar */}
                <div style={{
                  height: 3, background: `linear-gradient(90deg, ${uc.color}, ${uc.color}60)`,
                }} />
                <div style={{ padding: "28px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                  {/* Left: scenario */}
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                      <div style={{ fontSize: 30 }}>{uc.icon}</div>
                      <div>
                        <h3 style={{ fontSize: 17, fontWeight: 800, color: "#0f172a", marginBottom: 2 }}>{uc.title}</h3>
                        <div style={{ fontSize: 11.5, color: uc.color, fontWeight: 600 }}>👤 {uc.persona}</div>
                      </div>
                    </div>
                    <div style={{
                      padding: "14px 16px", borderRadius: 12,
                      background: "rgba(0,0,0,0.03)",
                      border: "1px solid rgba(0,0,0,0.06)",
                      marginBottom: 16,
                    }}>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.7px", color: "#94a3b8", marginBottom: 8 }}>The Situation</div>
                      <p style={{ fontSize: 13.5, color: "#475569", lineHeight: 1.65 }}>{uc.scenario}</p>
                    </div>
                    <div style={{
                      padding: "12px 16px", borderRadius: 10,
                      background: `${uc.color}10`,
                      border: `1px solid ${uc.color}25`,
                    }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: uc.color, marginBottom: 4 }}>📈 Outcome</div>
                      <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.5 }}>{uc.outcome}</p>
                    </div>
                  </div>
                  {/* Right: workflow */}
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.7px", color: "#94a3b8", marginBottom: 16 }}>How It Works with LexDraft</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {uc.withLexDraft.map((step, j) => (
                        <div key={j} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                          <div style={{
                            width: 24, height: 24, borderRadius: "50%",
                            background: `${uc.color}15`,
                            border: `1.5px solid ${uc.color}40`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 11, fontWeight: 800, color: uc.color,
                            flexShrink: 0, marginTop: 1,
                          }}>{j + 1}</div>
                          <span style={{ fontSize: 13.5, color: "#374151", lineHeight: 1.55 }}>{step}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{
                      marginTop: 20, padding: "12px 16px", borderRadius: 10,
                      background: "linear-gradient(135deg, #0c0c20, #1a1a40)",
                      display: "flex", alignItems: "center", gap: 14,
                    }}>
                      <div style={{ fontSize: 28, fontWeight: 900, color: uc.color }}>{uc.metric}</div>
                      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.4 }}>
                        improvement over traditional approach
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section id="comparison" style={{ padding: "72px 40px", background: "#f8fafc" }}>
        <div style={{ maxWidth: 1050, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{
              display: "inline-flex", padding: "4px 14px", borderRadius: 20,
              background: "#fefce8", color: "#b45309",
              fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px",
              marginBottom: 16,
            }}>ROI Breakdown</div>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px", marginBottom: 12 }}>
              LexDraft vs. The Old Way
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", maxWidth: 540, margin: "0 auto" }}>
              Task-by-task time savings. These are conservative estimates based on real attorney workflow studies.
              For a 5-attorney team billing at $400/hour, the annual ROI typically exceeds $800K in recovered time.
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
                  <th style={{ padding: "16px 20px", textAlign: "left", fontSize: 11.5, fontWeight: 700, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.7px", width: "30%" }}>Task</th>
                  <th style={{ padding: "16px 20px", textAlign: "center", fontSize: 11.5, fontWeight: 700, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.7px", width: "17%" }}>Without LexDraft</th>
                  <th style={{ padding: "16px 20px", textAlign: "center", fontSize: 11.5, fontWeight: 700, color: "#818cf8", textTransform: "uppercase", letterSpacing: "0.7px", width: "20%" }}>With LexDraft</th>
                  <th style={{ padding: "16px 20px", textAlign: "center", fontSize: 11.5, fontWeight: 700, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.7px", width: "13%" }}>Time Saved</th>
                  <th style={{ padding: "16px 20px", textAlign: "left", fontSize: 11.5, fontWeight: 700, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.7px", width: "20%" }}>How</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, i) => (
                  <tr key={i} style={{
                    borderBottom: "1px solid #f1f5f9",
                    background: i % 2 === 0 ? "#fff" : "#fafbff",
                  }}>
                    <td style={{ padding: "14px 20px", fontSize: 13.5, fontWeight: 600, color: "#0f172a" }}>{row.task}</td>
                    <td style={{ padding: "14px 20px", textAlign: "center", fontSize: 13, color: "#94a3b8" }}>{row.before}</td>
                    <td style={{ padding: "14px 20px", textAlign: "center", fontSize: 13, fontWeight: 600, color: "#4f46e5" }}>{row.after}</td>
                    <td style={{ padding: "14px 20px", textAlign: "center" }}>
                      <span style={{
                        fontSize: 11.5, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
                        background: "#f0fdf4", color: "#15803d", border: "1px solid #bbf7d0",
                      }}>{row.improvement}</span>
                    </td>
                    <td style={{ padding: "14px 20px", fontSize: 12, color: "#64748b", lineHeight: 1.4 }}>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* ROI callout */}
          <div style={{
            marginTop: 24, padding: "20px 28px",
            background: "linear-gradient(135deg, #eef2ff, #f5f3ff)",
            borderRadius: 16, border: "1px solid #c7d2fe",
            display: "flex", alignItems: "center", gap: 20,
          }}>
            <div style={{ fontSize: 40 }}>💰</div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#1e1b4b", marginBottom: 4 }}>
                Estimated Annual ROI for a 5-attorney team
              </div>
              <p style={{ fontSize: 13.5, color: "#4338ca", lineHeight: 1.6, maxWidth: 700 }}>
                At ~12 hours saved per attorney per week × 50 weeks × $400/hr billing rate: that&apos;s{" "}
                <strong>$1.2M in recovered billable capacity per year</strong>. Even at 50% utilization of saved time,
                LexDraft delivers an 8–15× return on its deployment cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section style={{ padding: "72px 40px", background: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px", marginBottom: 12 }}>
              Built for Enterprise Legal Security
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", maxWidth: 540, margin: "0 auto" }}>
              LexDraft is a private deployment. Your documents, queries, and drafts never pass through
              a shared cloud or third-party AI service without your explicit control.
              No vendor lock-in. No training on your data.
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
            marginTop: 24, padding: "20px 24px",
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
                LexDraft is deployed as a private instance within your firm&apos;s cloud or on-premise infrastructure.
                All documents, drafts, and search queries stay under your control.
                You choose whether AI calls are routed through your firm-licensed models or a self-hosted LLM.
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
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginBottom: 36, maxWidth: 520, margin: "0 auto 36px" }}>
            The demo is pre-loaded with 247 documents from Hargrove & Mercer LLP.
            Try every feature — draft, search, analyze, compare, brief, and counterparty intel — all in one session.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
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
            <a href="#features" style={{
              display: "inline-block",
              padding: "16px 32px", borderRadius: 14,
              fontSize: 16, fontWeight: 600, color: "rgba(255,255,255,0.6)",
              border: "1px solid rgba(255,255,255,0.15)",
              textDecoration: "none", background: "rgba(255,255,255,0.04)",
            }}>
              Review Features ↑
            </a>
          </div>
          <div style={{ marginTop: 28, fontSize: 12, color: "rgba(255,255,255,0.2)" }}>
            Demo login: demo@lexdraft.ai · password: lexdraft
          </div>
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
          Private RAG deployment · Hargrove & Mercer LLP · Demo 2025
        </span>
        <Link href="/login" style={{ fontSize: 12, color: "#818cf8", textDecoration: "none", fontWeight: 600 }}>
          Sign In →
        </Link>
      </footer>
    </div>
  );
}
