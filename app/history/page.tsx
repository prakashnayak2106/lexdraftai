"use client";

import TopBar from "@/components/TopBar";
import { DRAFT_HISTORY } from "@/lib/data";
import Link from "next/link";

const attColors: Record<string, { bg: string; text: string }> = {
  "Sally Chen":     { bg: "#eef2ff", text: "#4f46e5" },
  "Thomas Reed":    { bg: "#f1f5f9", text: "#475569" },
  "Jennifer Park":  { bg: "#fffbeb", text: "#d97706" },
  "Michael Torres": { bg: "#f0fdf4", text: "#15803d" },
  "Rachel Kim":     { bg: "#eff6ff", text: "#2563eb" },
};

const summaryStats = [
  { label: "Total Drafts", value: "84", icon: "✦", color: "#6366f1", bg: "linear-gradient(135deg, #eef2ff, #e0e7ff)" },
  { label: "This Week",    value: "12", icon: "📅", color: "#10b981", bg: "linear-gradient(135deg, #f0fdf4, #dcfce7)" },
  { label: "Avg Docs Used",value: "5.2",icon: "📄", color: "#f59e0b", bg: "linear-gradient(135deg, #fffbeb, #fef9c3)" },
];

export default function HistoryPage() {
  return (
    <>
      <TopBar title="Draft History" subtitle="All previously generated contract sections and drafts" />
      <div style={{ flex: 1, overflowY: "auto", padding: "28px", background: "#f0f2ff" }}>

        {/* Summary */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 }}>
          {summaryStats.map(s => (
            <div key={s.label} style={{
              background: "#fff", borderRadius: 20, padding: "20px 22px",
              border: "1px solid #e8edf5", boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              display: "flex", alignItems: "flex-start", gap: 14,
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 14, flexShrink: 0,
                background: s.bg,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20,
              }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: "#94a3b8", marginBottom: 4 }}>
                  {s.label}
                </div>
                <div style={{ fontSize: 30, fontWeight: 900, color: "#0f172a", letterSpacing: "-0.5px" }}>
                  {s.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={{
          background: "#fff", borderRadius: 20, border: "1px solid #e8edf5",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)", overflow: "hidden",
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e8eaf0" }}>
                {["Section Drafted", "Attorney", "Source Filters", "Docs Used", "Date", ""].map(h => (
                  <th key={h} style={{
                    textAlign: "left", padding: "12px 18px",
                    fontSize: 10.5, fontWeight: 700, textTransform: "uppercase",
                    letterSpacing: "0.7px", color: "#94a3b8",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DRAFT_HISTORY.map((item, i) => (
                <tr key={item.id} style={{
                  borderBottom: i < DRAFT_HISTORY.length - 1 ? "1px solid #f1f5f9" : "none",
                  transition: "background 0.12s",
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#fafbfc"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}
                >
                  <td style={{ padding: "16px 18px" }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: "#0f172a" }}>{item.section}</div>
                    <div style={{ fontSize: 11.5, color: "#94a3b8", marginTop: 2 }}>{item.agreementType}</div>
                  </td>
                  <td style={{ padding: "16px 18px" }}>
                    <span style={{
                      fontSize: 11.5, fontWeight: 600, padding: "3px 10px", borderRadius: 20,
                      background: attColors[item.user]?.bg || "#f1f5f9",
                      color: attColors[item.user]?.text || "#475569",
                    }}>{item.user}</span>
                  </td>
                  <td style={{ padding: "16px 18px", fontSize: 13, color: "#64748b" }}>{item.filters}</td>
                  <td style={{ padding: "16px 18px" }}>
                    <span style={{
                      fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
                      background: "#eef2ff", color: "#6366f1",
                    }}>{item.docs} docs</span>
                  </td>
                  <td style={{ padding: "16px 18px", fontSize: 12.5, color: "#94a3b8" }}>{item.date}</td>
                  <td style={{ padding: "16px 18px" }}>
                    <Link href="/draft" style={{ fontSize: 12.5, fontWeight: 600, color: "#6366f1", textDecoration: "none" }}>
                      View →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
