"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser, signupUser, MOCK_USERS } from "@/lib/auth";

type Tab = "login" | "signup";

const FEATURES = [
  { icon: "🧠", title: "Private RAG Engine", desc: "Your firm's documents power every draft" },
  { icon: "⚖", title: "Attorney Style Matching", desc: "Drafts that mirror each attorney's style" },
  { icon: "🔍", title: "Semantic Smart Search", desc: "Find clauses by meaning, not keywords" },
  { icon: "🛡", title: "Risk Analysis", desc: "Flag high-risk clauses before signing" },
  { icon: "📊", title: "Counterparty Intel", desc: "Know their playbook before the negotiation" },
  { icon: "🔒", title: "Firm IP Protected", desc: "All data stays within your secure instance" },
];

const ROLES = [
  "Managing Partner",
  "Senior Attorney",
  "Associate Attorney",
  "Paralegal",
  "Legal Operations",
  "General Counsel",
];

export default function LoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("Associate Attorney");
  const [firm, setFirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    setError("");
    setTimeout(() => {
      const user = loginUser(email, password);
      if (user) {
        router.push("/");
      } else {
        setError("Invalid email or password. Try: sarah@hargrove.com / demo123");
        setLoading(false);
      }
    }, 900);
  };

  const handleSignup = () => {
    if (!name || !email || !password) { setError("Please fill in all required fields."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    setError("");
    setTimeout(() => {
      signupUser(name, email, password, role, firm);
      router.push("/onboarding");
    }, 1000);
  };

  const fillDemo = () => {
    setEmail("sarah@hargrove.com");
    setPassword("demo123");
    setError("");
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    border: "1.5px solid #e2e8f0",
    borderRadius: 12,
    fontSize: 14,
    color: "#0f172a",
    background: "#f8fafc",
    outline: "none",
    fontFamily: "inherit",
    transition: "all 0.15s",
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>

      {/* ── LEFT PANEL ── */}
      <div style={{
        width: "45%",
        minWidth: 420,
        background: "linear-gradient(145deg, #0c0c20 0%, #12123a 40%, #1a0a2e 100%)",
        display: "flex",
        flexDirection: "column",
        padding: "48px 56px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Background orbs */}
        <div style={{
          position: "absolute", top: -80, right: -80,
          width: 320, height: 320, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: -60, left: -40,
          width: 280, height: 280, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 60, position: "relative" }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, boxShadow: "0 0 24px rgba(99,102,241,0.45)",
          }}>⚖</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#fff", letterSpacing: "-0.5px" }}>LexDraft AI</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 500, letterSpacing: "1px", textTransform: "uppercase" }}>Attorney Intelligence</div>
          </div>
        </div>

        {/* Hero text */}
        <div style={{ position: "relative", marginBottom: 48 }}>
          <h1 style={{
            fontSize: 36, fontWeight: 900, color: "#fff",
            letterSpacing: "-1px", lineHeight: 1.15, marginBottom: 16,
          }}>
            Draft smarter.<br />
            <span style={{ background: "linear-gradient(90deg, #818cf8, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Grounded in your firm.
            </span>
          </h1>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.65, maxWidth: 360 }}>
            Private AI drafting powered by Hargrove & Mercer&apos;s own agreements. Every clause, every style — from your knowledge base.
          </p>
        </div>

        {/* Feature list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative" }}>
          {FEATURES.map((f, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 14,
              padding: "12px 16px",
              background: "rgba(255,255,255,0.04)",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.07)",
              transition: "all 0.2s",
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "rgba(99,102,241,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 17, flexShrink: 0,
                border: "1px solid rgba(99,102,241,0.2)",
              }}>{f.icon}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0", marginBottom: 2 }}>{f.title}</div>
                <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.38)" }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom tag */}
        <div style={{
          marginTop: "auto", paddingTop: 32,
          display: "flex", alignItems: "center", gap: 8,
          borderTop: "1px solid rgba(255,255,255,0.07)",
          position: "relative",
        }}>
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#10b981", boxShadow: "0 0 8px rgba(16,185,129,0.6)",
          }} />
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>
            Secure · Private · Firm-Owned Intelligence
          </span>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 56px",
        background: "#fff",
        overflowY: "auto",
      }}>
        <div style={{ width: "100%", maxWidth: 420 }}>

          {/* Tab switcher */}
          <div style={{
            display: "flex",
            background: "#f1f5f9",
            borderRadius: 14,
            padding: 4,
            marginBottom: 32,
          }}>
            {(["login", "signup"] as Tab[]).map(t => (
              <button
                key={t}
                onClick={() => { setTab(t); setError(""); }}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  background: tab === t ? "#fff" : "transparent",
                  color: tab === t ? "#0f172a" : "#64748b",
                  boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
                  fontFamily: "inherit",
                }}
              >
                {t === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          {/* Title */}
          <div style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px", marginBottom: 6 }}>
              {tab === "login" ? "Welcome back" : "Join your firm"}
            </h2>
            <p style={{ fontSize: 14, color: "#64748b" }}>
              {tab === "login"
                ? "Sign in to access your private legal intelligence platform."
                : "Create your account to start drafting with AI."}
            </p>
          </div>

          {/* FORM */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {tab === "signup" && (
              <>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>
                    Full Name <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Sarah Mitchell"
                    style={inputStyle}
                    onFocus={e => { e.currentTarget.style.borderColor = "#6366f1"; e.currentTarget.style.background = "#fff"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.background = "#f8fafc"; }}
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Role</label>
                    <select
                      value={role}
                      onChange={e => setRole(e.target.value)}
                      style={{ ...inputStyle, cursor: "pointer" }}
                    >
                      {ROLES.map(r => <option key={r}>{r}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Firm Name</label>
                    <input
                      value={firm}
                      onChange={e => setFirm(e.target.value)}
                      placeholder="Your Law Firm"
                      style={inputStyle}
                      onFocus={e => { e.currentTarget.style.borderColor = "#6366f1"; e.currentTarget.style.background = "#fff"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.background = "#f8fafc"; }}
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>
                Email Address <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder={tab === "login" ? "sarah@hargrove.com" : "you@yourfirm.com"}
                style={inputStyle}
                onFocus={e => { e.currentTarget.style.borderColor = "#6366f1"; e.currentTarget.style.background = "#fff"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.background = "#f8fafc"; }}
                onKeyDown={e => { if (e.key === "Enter" && tab === "login") handleLogin(); }}
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>
                Password <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder={tab === "login" ? "Enter your password" : "Min. 6 characters"}
                  style={{ ...inputStyle, paddingRight: 48 }}
                  onFocus={e => { e.currentTarget.style.borderColor = "#6366f1"; e.currentTarget.style.background = "#fff"; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.background = "#f8fafc"; }}
                  onKeyDown={e => { if (e.key === "Enter" && tab === "login") handleLogin(); }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer",
                    fontSize: 16, color: "#94a3b8",
                  }}
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
            </div>

            {error && (
              <div style={{
                padding: "12px 16px",
                background: "#fef2f2",
                border: "1px solid #fecaca",
                borderRadius: 10,
                fontSize: 13,
                color: "#dc2626",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}>
                <span>⚠</span> {error}
              </div>
            )}

            <button
              onClick={tab === "login" ? handleLogin : handleSignup}
              disabled={loading}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 700,
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
                background: loading
                  ? "#e2e8f0"
                  : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: loading ? "#94a3b8" : "#fff",
                boxShadow: loading ? "none" : "0 4px 16px rgba(99,102,241,0.35)",
                transition: "all 0.2s",
                fontFamily: "inherit",
                marginTop: 4,
              }}
            >
              {loading
                ? (tab === "login" ? "Signing in…" : "Creating account…")
                : (tab === "login" ? "Sign In →" : "Create Account →")}
            </button>

            {tab === "login" && (
              <div style={{
                padding: "14px 16px",
                background: "linear-gradient(135deg, #eef2ff, #f5f3ff)",
                borderRadius: 12,
                border: "1px solid #c7d2fe",
              }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#4f46e5", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Demo Credentials
                </div>
                {MOCK_USERS.map(u => (
                  <div key={u.id} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "4px 0",
                    borderBottom: "1px solid rgba(99,102,241,0.1)",
                    fontSize: 12,
                  }}>
                    <div>
                      <span style={{ fontWeight: 600, color: "#1e1b4b" }}>{u.name}</span>
                      <span style={{ color: "#6366f1", marginLeft: 6 }}>{u.email}</span>
                    </div>
                    <code style={{ color: "#7c3aed", fontSize: 11, fontWeight: 600 }}>{u.password}</code>
                  </div>
                ))}
                <button
                  onClick={fillDemo}
                  style={{
                    marginTop: 10, fontSize: 12, fontWeight: 600,
                    color: "#6366f1", background: "none", border: "none",
                    cursor: "pointer", padding: 0, fontFamily: "inherit",
                    textDecoration: "underline",
                  }}
                >
                  Auto-fill Sarah Mitchell's credentials →
                </button>
              </div>
            )}
          </div>

          {/* Footer link */}
          <p style={{ textAlign: "center", fontSize: 13, color: "#94a3b8", marginTop: 24 }}>
            {tab === "login" ? "New to LexDraft? " : "Already have an account? "}
            <button
              onClick={() => { setTab(tab === "login" ? "signup" : "login"); setError(""); }}
              style={{
                color: "#6366f1", fontWeight: 600, background: "none",
                border: "none", cursor: "pointer", fontFamily: "inherit",
                fontSize: 13,
              }}
            >
              {tab === "login" ? "Create account" : "Sign in"}
            </button>
          </p>

          <p style={{ textAlign: "center", fontSize: 12, color: "#cbd5e1", marginTop: 20 }}>
            <a href="/readme" style={{ color: "#a5b4fc", textDecoration: "none" }}>
              📋 View product overview & features
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
