"use client";

import Link from "next/link";

interface TopBarProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export default function TopBar({ title, subtitle, actions }: TopBarProps) {
  return (
    <header style={{
      height: 60,
      background: "#fff",
      borderBottom: "1px solid #e8edf5",
      padding: "0 28px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexShrink: 0,
      boxShadow: "0 1px 0 rgba(0,0,0,0.04), 0 2px 8px rgba(0,0,0,0.03)",
      position: "relative",
      zIndex: 10,
    }}>
      {/* Left: breadcrumb + title */}
      <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
        <div style={{
          width: 3, height: 20, borderRadius: 2,
          background: "linear-gradient(180deg, #6366f1, #8b5cf6)",
          marginRight: 12, flexShrink: 0,
        }} />
        <div>
          <h1 style={{
            fontSize: 16, fontWeight: 800, color: "#0f172a",
            letterSpacing: "-0.3px", lineHeight: 1.2,
          }}>{title}</h1>
          {subtitle && (
            <p style={{ fontSize: 11.5, color: "#94a3b8", marginTop: 1, fontWeight: 500 }}>{subtitle}</p>
          )}
        </div>
      </div>

      {/* Right: actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {actions ?? (
          <>
            <Link href="/upload" style={{
              padding: "8px 16px",
              borderRadius: 10,
              fontSize: 12.5,
              fontWeight: 600,
              border: "1.5px solid #e2e8f0",
              color: "#475569",
              background: "#f8fafc",
              textDecoration: "none",
              transition: "all 0.15s",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "#c7d2fe";
                (e.currentTarget as HTMLElement).style.color = "#4f46e5";
                (e.currentTarget as HTMLElement).style.background = "#eef2ff";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "#e2e8f0";
                (e.currentTarget as HTMLElement).style.color = "#475569";
                (e.currentTarget as HTMLElement).style.background = "#f8fafc";
              }}
            >
              <span style={{ fontSize: 13 }}>↑</span> Upload Docs
            </Link>
            <Link href="/draft" style={{
              padding: "8px 18px",
              borderRadius: 10,
              fontSize: 12.5,
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff",
              textDecoration: "none",
              boxShadow: "0 2px 10px rgba(99,102,241,0.35)",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "all 0.15s",
            }}>
              <span>✦</span> New Draft
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
