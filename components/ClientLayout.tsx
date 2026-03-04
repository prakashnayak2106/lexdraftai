"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getUser, type SessionUser } from "@/lib/auth";
import Sidebar from "./Sidebar";

const PUBLIC_ROUTES = ["/login", "/readme"];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const u = getUser();
    const isPublic = PUBLIC_ROUTES.some(r => pathname.startsWith(r));
    if (!u && !isPublic) {
      router.push("/login");
    } else {
      setUser(u);
      setChecked(true);
    }
  }, [pathname, router]);

  const isPublic = PUBLIC_ROUTES.some(r => pathname.startsWith(r));

  if (!checked && !isPublic) {
    return (
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        height: "100vh", background: "linear-gradient(135deg, #0c0c20 0%, #1a1a3e 100%)",
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px", fontSize: 26, boxShadow: "0 0 32px rgba(99,102,241,0.5)",
          }}>⚖</div>
          <div style={{
            width: 32, height: 3, borderRadius: 2,
            background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
            margin: "0 auto", animation: "lex-pulse 1.5s ease-in-out infinite",
          }} />
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 12 }}>
            LexDraft AI
          </p>
        </div>
      </div>
    );
  }

  if (isPublic) {
    return <>{children}</>;
  }

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar user={user} onUserUpdate={setUser} />
      <main style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#f0f2ff",
      }}>
        {children}
      </main>
    </div>
  );
}
