"use client";

import TopBar from "@/components/TopBar";
import { ATTORNEYS, RECENT_ACTIVITY, ATTORNEY_CLAUSE_INSIGHTS } from "@/lib/data";
import Link from "next/link";

const STATS = [
  { label: "Total Documents", value: "247", delta: "+18 this month", icon: "📄", color: "#6366f1", bg: "linear-gradient(135deg, #eef2ff, #e0e7ff)" },
  { label: "Active Attorneys", value: "6", delta: "All contributing", icon: "⚖", color: "#8b5cf6", bg: "linear-gradient(135deg, #f5f3ff, #ede9fe)" },
  { label: "Agreement Types", value: "9", delta: "Across practice areas", icon: "📑", color: "#0ea5e9", bg: "linear-gradient(135deg, #f0f9ff, #e0f2fe)" },
  { label: "AI Drafts Generated", value: "84", delta: "+12 this week", icon: "✨", color: "#10b981", bg: "linear-gradient(135deg, #f0fdf4, #dcfce7)" },
];

const QUICK_ACTIONS = [
  { href: "/draft", label: "New Draft", desc: "Generate a clause with AI", icon: "✦", color: "#6366f1", gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)" },
  { href: "/upload", label: "Upload Docs", desc: "Add to your knowledgebase", icon: "↑", color: "#0ea5e9", gradient: "linear-gradient(135deg, #0ea5e9, #0284c7)" },
  { href: "/search", label: "Smart Search", desc: "Find by meaning", icon: "⌕", color: "#10b981", gradient: "linear-gradient(135deg, #10b981, #059669)" },
  { href: "/analyze", label: "Risk Analyze", desc: "Scan for risk flags", icon: "◈", color: "#f59e0b", gradient: "linear-gradient(135deg, #f59e0b, #d97706)" },
];

const dotColors: Record<string, string> = {
  gold: "#f59e0b",
  blue: "#6366f1",
  default: "#94a3b8",
};

const avatarColors = [
  "linear-gradient(135deg, #6366f1, #8b5cf6)",
  "linear-gradient(135deg, #0ea5e9, #0284c7)",
  "linear-gradient(135deg, #f59e0b, #d97706)",
  "linear-gradient(135deg, #10b981, #059669)",
  "linear-gradient(135deg, #ef4444, #dc2626)",
  "linear-gradient(135deg, #8b5cf6, #7c3aed)",
];

export default function Dashboard() {
  return (
    <>
      <TopBar
        title="Dashboard"
        subtitle="Hargrove & Mercer LLP — Private AI Intelligence"
      />
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px", background: "#f0f2ff" }}>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 20 }}>
          {STATS.map(s => (
            <div key={s.label} style={{
              background: "#fff",
              borderRadius: 20,
              padding: "20px 22px",
              border: "1px solid #e8edf5",
              boxShadow: "0 1px 4px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)",
              display: "flex",
              alignItems: "flex-start",
              gap: 14,
            }}>
              <div style={{
                width: 46, height: 46, borderRadius: 14, flexShrink: 0,
                background: s.bg,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22,
              }}>{s.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 4 }}>
                  {s.label}
                </div>
                <div style={{ fontSize: 30, fontWeight: 900, color: "#0f172a", letterSpacing: "-1px", lineHeight: 1 }}>
                  {s.value}
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: s.delta.startsWith("+") ? "#10b981" : "#94a3b8", marginTop: 4 }}>
                  {s.delta.startsWith("+") ? "▲" : "◉"} {s.delta}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
          {QUICK_ACTIONS.map(a => (
            <Link key={a.href} href={a.href} style={{
              textDecoration: "none",
              padding: "16px 18px",
              borderRadius: 16,
              background: "#fff",
              border: "1px solid #e8edf5",
              boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              display: "flex",
              alignItems: "center",
              gap: 12,
              transition: "all 0.15s",
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px rgba(0,0,0,0.09)`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)";
              }}
            >
              <div style={{
                width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                background: a.gradient,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, color: "#fff",
                boxShadow: `0 4px 12px ${a.color}35`,
              }}>{a.icon}</div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "#0f172a" }}>{a.label}</div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{a.desc}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* Main content grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16, marginBottom: 16 }}>

          {/* Recent Activity */}
          <div style={{
            background: "#fff",
            borderRadius: 20,
            padding: "22px 24px",
            border: "1px solid #e8edf5",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Recent Activity</div>
                <div style={{ fontSize: 11.5, color: "#94a3b8", marginTop: 2 }}>Latest actions across the firm</div>
              </div>
              <Link href="/history" style={{
                fontSize: 12, fontWeight: 600, color: "#6366f1", textDecoration: "none",
                padding: "5px 12px", borderRadius: 8, background: "#eef2ff",
                border: "1px solid #c7d2fe",
              }}>
                View all →
              </Link>
            </div>
            <div>
              {RECENT_ACTIVITY.map((item, i) => (
                <div key={item.id} style={{
                  display: "flex", gap: 14, alignItems: "flex-start",
                  padding: "12px 0",
                  borderBottom: i < RECENT_ACTIVITY.length - 1 ? "1px solid #f8fafc" : "none",
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                    background: dotColors[item.dot] ? `${dotColors[item.dot]}14` : "#f8fafc",
                    border: `1px solid ${dotColors[item.dot] ? `${dotColors[item.dot]}25` : "#e2e8f0"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 14,
                  }}>
                    {item.dot === "gold" ? "✦" : item.dot === "blue" ? "📄" : "◉"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, color: "#334155", lineHeight: 1.55, fontWeight: 500 }}>{item.text}</p>
                    <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 3 }}>{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Attorneys */}
          <div style={{
            background: "#fff",
            borderRadius: 20,
            padding: "22px 24px",
            border: "1px solid #e8edf5",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Attorneys</div>
                <div style={{ fontSize: 11.5, color: "#94a3b8", marginTop: 2 }}>Knowledge contributors</div>
              </div>
              <Link href="/draft" style={{
                fontSize: 12, fontWeight: 600, color: "#6366f1", textDecoration: "none",
                padding: "5px 12px", borderRadius: 8, background: "#eef2ff",
                border: "1px solid #c7d2fe",
              }}>
                Draft →
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {ATTORNEYS.map((a, idx) => (
                <div key={a.id} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "10px 12px", borderRadius: 14,
                  background: "#f8fafc",
                  border: "1px solid #f0f4ff",
                  transition: "all 0.15s",
                  cursor: "pointer",
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#eef2ff"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#f8fafc"; }}
                >
                  <div style={{
                    width: 36, height: 36, borderRadius: 12, flexShrink: 0,
                    background: avatarColors[idx % avatarColors.length],
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 800, color: "#fff",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                  }}>
                    {a.initials}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{a.name}</div>
                    <div style={{
                      fontSize: 10.5, color: "#94a3b8", marginTop: 1,
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    }}>
                      {a.specialties.slice(0, 2).join(" · ")}
                    </div>
                  </div>
                  <div style={{
                    fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
                    background: "#eef2ff", color: "#6366f1",
                  }}>
                    {a.docs}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attorney Clause Insights */}
        <div style={{
          background: "#fff",
          borderRadius: 20,
          padding: "22px 24px",
          border: "1px solid #e8edf5",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Attorney Clause Insights</div>
              <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>
                Most drafted clause types per attorney — based on all historical drafts
              </div>
            </div>
            <Link href="/analyze" style={{
              fontSize: 12, fontWeight: 600, color: "#6366f1", textDecoration: "none",
              padding: "6px 14px", borderRadius: 9, border: "1.5px solid #c7d2fe", background: "#eef2ff",
            }}>
              ◈ Risk Analyzer →
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 14 }}>
            {ATTORNEY_CLAUSE_INSIGHTS.map((attorney, idx) => {
              const entries = Object.entries(attorney.sections);
              const maxVal = Math.max(...entries.map(([, v]) => v));
              const color = avatarColors[idx % avatarColors.length];
              const solidColor = ["#6366f1", "#0ea5e9", "#f59e0b", "#10b981", "#ef4444"][idx % 5];
              return (
                <div key={attorney.id} style={{
                  background: "#f8fafc",
                  borderRadius: 16,
                  padding: "16px",
                  border: "1px solid #f0f4ff",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                      background: color,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: 800, color: "#fff",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                    }}>
                      {attorney.name.split(" ").map((n: string) => n[0]).join("")}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 700, color: "#0f172a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {attorney.name.split(" ")[0]}
                      </div>
                      <div style={{ fontSize: 10, color: "#94a3b8" }}>
                        {attorney.name.split(" ")[1]}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {entries.map(([clause, count]: [string, unknown]) => {
                      const countNum = count as number;
                      return (
                        <div key={clause}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                            <span style={{
                              fontSize: 10, color: "#64748b", fontWeight: 500,
                              overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "75%",
                            }}>
                              {clause}
                            </span>
                            <span style={{ fontSize: 10, fontWeight: 700, color: solidColor, flexShrink: 0 }}>
                              {countNum}
                            </span>
                          </div>
                          <div style={{ height: 4, background: "#e8edf5", borderRadius: 10, overflow: "hidden" }}>
                            <div style={{
                              height: "100%", borderRadius: 10,
                              background: solidColor,
                              width: `${(countNum / maxVal) * 100}%`,
                              opacity: 0.7,
                              transition: "width 0.6s ease",
                            }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{
                    marginTop: 12, paddingTop: 10,
                    borderTop: "1px solid #e8edf5",
                    fontSize: 10, color: "#94a3b8", textAlign: "center",
                  }}>
                    <span style={{ fontWeight: 800, color: solidColor }}>
                      {entries.reduce((sum: number, [, v]: [string, unknown]) => sum + (v as number), 0)}
                    </span> total clause drafts
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </>
  );
}
