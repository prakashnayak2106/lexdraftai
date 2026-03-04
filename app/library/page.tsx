"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import { DOCUMENTS, ATTORNEYS, AGREEMENT_TYPES } from "@/lib/data";

const attColors: Record<string, { bg: string; text: string }> = {
  "Sally Chen":     { bg: "#eef2ff", text: "#4f46e5" },
  "Thomas Reed":    { bg: "#f1f5f9", text: "#475569" },
  "Jennifer Park":  { bg: "#fffbeb", text: "#d97706" },
  "Michael Torres": { bg: "#f0fdf4", text: "#15803d" },
  "Rachel Kim":     { bg: "#eff6ff", text: "#2563eb" },
};

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [atty, setAtty] = useState("");
  const [type, setType] = useState("");

  const docs = DOCUMENTS.filter(d => {
    const q = search.toLowerCase();
    return (
      (!q || d.name.toLowerCase().includes(q) || d.attorney.toLowerCase().includes(q) || d.type.toLowerCase().includes(q)) &&
      (!atty || d.attorney === atty) &&
      (!type || d.type === type)
    );
  });

  return (
    <>
      <TopBar title="Document Library" subtitle={`${DOCUMENTS.length} documents indexed across ${ATTORNEYS.length} attorneys`} />
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px", background: "#f0f2ff" }}>

        {/* Toolbar */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20, alignItems: "center" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <span style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: "#94a3b8", fontSize: 14 }}>⌕</span>
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search documents, attorney, or agreement type…"
              style={{
                width: "100%", paddingLeft: 36, paddingRight: 14, paddingTop: 10, paddingBottom: 10,
                border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 13,
                color: "#334155", background: "#fff", outline: "none",
              }}
            />
          </div>
          <select value={atty} onChange={e => setAtty(e.target.value)} style={{
            padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10,
            fontSize: 13, color: "#334155", background: "#fff", outline: "none",
            minWidth: 160, cursor: "pointer",
          }}>
            <option value="">All Attorneys</option>
            {ATTORNEYS.map(a => <option key={a.id}>{a.name}</option>)}
          </select>
          <select value={type} onChange={e => setType(e.target.value)} style={{
            padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10,
            fontSize: 13, color: "#334155", background: "#fff", outline: "none",
            minWidth: 180, cursor: "pointer",
          }}>
            <option value="">All Agreement Types</option>
            {AGREEMENT_TYPES.map(t => <option key={t.id}>{t.label}</option>)}
          </select>
          <button style={{
            padding: "10px 16px", borderRadius: 10, fontSize: 13, fontWeight: 600,
            border: "1.5px solid #e2e8f0", background: "#fff", color: "#475569", cursor: "pointer",
          }}>Export</button>
        </div>

        {/* Table */}
        <div style={{
          background: "#fff", borderRadius: 20, border: "1px solid #e8edf5",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)", overflow: "hidden",
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e8eaf0" }}>
                {["Document", "Attorney", "Agreement Type", "Key Sections", "Format", "Uploaded"].map(h => (
                  <th key={h} style={{
                    textAlign: "left", padding: "12px 16px",
                    fontSize: 10.5, fontWeight: 700, textTransform: "uppercase",
                    letterSpacing: "0.7px", color: "#94a3b8",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {docs.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: "center", padding: "40px 0", color: "#94a3b8", fontSize: 13 }}>
                  No documents match your filters.
                </td></tr>
              ) : docs.map((doc, i) => (
                <tr key={doc.id} style={{
                  borderBottom: i < docs.length - 1 ? "1px solid #f1f5f9" : "none",
                  transition: "background 0.1s",
                  cursor: "pointer",
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#fafbfc"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}
                >
                  <td style={{ padding: "13px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                      <span style={{ fontSize: 17 }}>{doc.format === "PDF" ? "📕" : "📄"}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#1e293b" }}>{doc.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "13px 16px" }}>
                    <span style={{
                      fontSize: 11.5, fontWeight: 600, padding: "3px 10px", borderRadius: 20,
                      background: attColors[doc.attorney]?.bg || "#f1f5f9",
                      color: attColors[doc.attorney]?.text || "#475569",
                    }}>{doc.attorney}</span>
                  </td>
                  <td style={{ padding: "13px 16px" }}>
                    <span style={{
                      fontSize: 11.5, fontWeight: 600, padding: "3px 10px", borderRadius: 20,
                      background: "#f1f5f9", color: "#475569",
                    }}>{doc.type}</span>
                  </td>
                  <td style={{ padding: "13px 16px" }}>
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                      {doc.sections.map(s => (
                        <span key={s} style={{
                          fontSize: 10.5, fontWeight: 600, padding: "2px 8px", borderRadius: 5,
                          background: "#fffbeb", color: "#d97706", border: "1px solid #fde68a",
                        }}>{s}</span>
                      ))}
                    </div>
                  </td>
                  <td style={{ padding: "13px 16px", fontSize: 12.5, color: "#64748b" }}>{doc.format}</td>
                  <td style={{ padding: "13px 16px", fontSize: 12.5, color: "#94a3b8" }}>{doc.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: 11.5, color: "#94a3b8", marginTop: 10 }}>
          Showing {docs.length} of {DOCUMENTS.length} documents
        </p>
      </div>
    </>
  );
}
