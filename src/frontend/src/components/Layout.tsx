import type { ReactNode } from "react";
import { type NavPage, Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

interface LayoutProps {
  children: ReactNode;
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  onLogout: () => void;
  userName?: string;
}

export function Layout({
  children,
  activePage,
  onNavigate,
  onLogout,
  userName,
}: LayoutProps) {
  return (
    <div className="min-h-screen" style={{ background: "#F3F5F7" }}>
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />
      <TopBar onLogout={onLogout} userName={userName} />
      <main style={{ marginLeft: 260, paddingTop: 64 }}>
        <div className="p-6 max-w-[1400px] mx-auto">{children}</div>
      </main>
    </div>
  );
}
