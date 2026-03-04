"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logoutUser, type SessionUser } from "@/lib/auth";

const NAV_GROUPS = [
  {
    title: "Overview",
    items: [{ href: "/", label: "Dashboard", icon: "▣", badge: "" }],
  },
  {
    title: "Knowledgebase",
    items: [
      { href: "/library", label: "Document Library", icon: "◫", badge: "" },
      { href: "/upload", label: "Upload Documents", icon: "↑", badge: "" },
      { href: "/search", label: "Smart Search", icon: "⌕", badge: "" },
    ],
  },
  {
    title: "Drafting",
    items: [
      { href: "/draft", label: "New Draft", icon: "✦", badge: "AI" },
      { href: "/history", label: "Draft History", icon: "≡", badge: "" },
    ],
  },
  {
    title: "Intelligence",
    items: [
      { href: "/compare", label: "Compare Docs", icon: "⇔", badge: "" },
      { href: "/analyze", label: "Risk Analyzer", icon: "◈", badge: "" },
      { href: "/brief", label: "Deal Brief", icon: "▤", badge: "" },
      { href: "/counterparty", label: "Counterparty Intel", icon: "◎", badge: "" },
    ],
  },
];

interface SidebarProps {
  user: SessionUser | null;
  onUserUpdate?: (user: SessionUser | null) => void;
}

export default function Sidebar({ user, onUserUpdate }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logoutUser();
    if (onUserUpdate) onUserUpdate(null);
    router.push("/login");
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <aside style={{
      width: 232,
      minWidth: 232,
      height: "100vh",
      background: "#0a0a1b",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      position: "relative",
      borderRight: "1px solid rgba(255,255,255,0.04)",
    }}>
      {/* Top glow orb */}
      <div style={{
        position: "absolute", top: -40, left: "50%", transform: "translateX(-50%)",
        width: 180, height: 100, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.16) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Logo */}
      <div style={{
        padding: "20px 18px 16px",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        position: "relative",
      }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{
            width: 38, height: 38, borderRadius: 12,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 19, flexShrink: 0,
            boxShadow: "0 0 18px rgba(99,102,241,0.35)",
          }}>⚖</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#fff", letterSpacing: "-0.3px" }}>LexDraft AI</div>
            <div style={{
              fontSize: 9.5, color: "rgba(255,255,255,0.28)", fontWeight: 600,
              letterSpacing: "1.2px", textTransform: "uppercase",
            }}>Attorney Intelligence</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: "auto", padding: "12px 10px" }}>
        {NAV_GROUPS.map(group => (
          <div key={group.title} style={{ marginBottom: 20 }}>
            <div style={{
              fontSize: 9.5, fontWeight: 700, textTransform: "uppercase",
              letterSpacing: "1.3px", color: "rgba(255,255,255,0.2)",
              padding: "0 8px", marginBottom: 4,
            }}>
              {group.title}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {group.items.map(item => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "9px 10px",
                      borderRadius: 10,
                      textDecoration: "none",
                      transition: "all 0.15s",
                      background: active ? "rgba(99,102,241,0.14)" : "transparent",
                      border: active ? "1px solid rgba(99,102,241,0.22)" : "1px solid transparent",
                      position: "relative",
                    }}
                    onMouseEnter={e => {
                      if (!active) {
                        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                      }
                    }}
                    onMouseLeave={e => {
                      if (!active) {
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }
                    }}
                  >
                    {active && (
                      <div style={{
                        position: "absolute", left: 0, top: "22%", bottom: "22%",
                        width: 2.5, borderRadius: 2,
                        background: "#6366f1",
                        boxShadow: "0 0 8px rgba(99,102,241,0.7)",
                      }} />
                    )}
                    <span style={{
                      fontSize: 14,
                      color: active ? "#a5b4fc" : "rgba(255,255,255,0.32)",
                      width: 18, textAlign: "center", flexShrink: 0,
                    }}>{item.icon}</span>
                    <span style={{
                      fontSize: 12.5, fontWeight: active ? 600 : 500,
                      color: active ? "#e2e8f0" : "rgba(255,255,255,0.48)",
                      flex: 1,
                    }}>{item.label}</span>
                    {item.badge && (
                      <span style={{
                        fontSize: 9, fontWeight: 700, padding: "2px 6px",
                        borderRadius: 6,
                        background: "linear-gradient(135deg, #f59e0b, #d97706)",
                        color: "#fff", letterSpacing: "0.3px",
                      }}>{item.badge}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Product README link */}
      <div style={{ padding: "0 10px 8px" }}>
        <Link href="/readme" style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "9px 10px", borderRadius: 10,
          textDecoration: "none",
          background: "rgba(99,102,241,0.06)",
          border: "1px solid rgba(99,102,241,0.12)",
          transition: "all 0.15s",
        }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(99,102,241,0.12)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(99,102,241,0.06)"; }}
        >
          <span style={{ fontSize: 13, color: "#818cf8", width: 18, textAlign: "center" }}>📋</span>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: "#818cf8" }}>Product Overview</span>
        </Link>
      </div>

      {/* User section */}
      <div style={{
        padding: "10px",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 10px", borderRadius: 12,
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10, flexShrink: 0,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 11, fontWeight: 800, color: "#fff",
          }}>
            {user?.avatar || "?"}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.78)",
              overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
            }}>
              {user?.name || "Attorney"}
            </div>
            <div style={{
              fontSize: 10, color: "rgba(255,255,255,0.28)",
              overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
            }}>
              {user?.role || "Hargrove & Mercer LLP"}
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Sign out"
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: 15, color: "rgba(255,255,255,0.22)",
              padding: "2px 4px", borderRadius: 6,
              transition: "color 0.15s", flexShrink: 0,
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#ef4444"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.22)"}
          >
            ⎋
          </button>
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "8px 10px 2px",
        }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 6px rgba(16,185,129,0.5)" }} />
          <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", fontWeight: 500 }}>
            {user?.firm || "Hargrove & Mercer LLP"} · Secure
          </span>
        </div>
      </div>
    </aside>
  );
}
