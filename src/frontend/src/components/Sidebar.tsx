import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  Calendar,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Settings,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

export type NavPage =
  | "dashboard"
  | "jobs"
  | "candidates"
  | "messages"
  | "schedule"
  | "settings";

const NAV_ITEMS = [
  { id: "dashboard" as NavPage, label: "Dashboard", icon: LayoutDashboard },
  { id: "jobs" as NavPage, label: "Jobs", icon: Briefcase },
  { id: "candidates" as NavPage, label: "Candidates", icon: Users },
  {
    id: "messages" as NavPage,
    label: "Messages",
    icon: MessageSquare,
    badge: 2,
  },
  { id: "schedule" as NavPage, label: "Schedule", icon: Calendar },
  { id: "settings" as NavPage, label: "Settings", icon: Settings },
];

interface SidebarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  onLogout: () => void;
}

export function Sidebar({ activePage, onNavigate, onLogout }: SidebarProps) {
  return (
    <motion.aside
      initial={{ x: -260 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed left-0 top-0 h-full w-[260px] flex flex-col z-30"
      style={{
        background: "linear-gradient(180deg, #0D1B2A 0%, #162233 100%)",
      }}
    >
      {/* Brand */}
      <div
        className="flex items-center gap-3 px-6 py-5 border-b"
        style={{ borderColor: "rgba(255,255,255,0.07)" }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
          style={{
            background: "linear-gradient(135deg, #3B8EF0 0%, #2563EB 100%)",
            boxShadow: "0 4px 14px rgba(47,128,237,0.45)",
          }}
        >
          <Briefcase className="w-4 h-4 text-white" />
        </div>
        <div>
          <span className="text-white font-bold text-xl tracking-tight leading-none block">
            GoCareer
          </span>
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
            Recruiter Hub
          </span>
        </div>
      </div>

      {/* Label */}
      <div className="px-6 pt-5 pb-2">
        <p
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          Main Menu
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5" data-ocid="nav.panel">
        {NAV_ITEMS.map((item, i) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <motion.button
              type="button"
              key={item.id}
              onClick={() => onNavigate(item.id)}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.04, ease: "easeOut" }}
              whileHover={{ x: isActive ? 0 : 3 }}
              className="relative w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150"
              style={
                isActive
                  ? {
                      background:
                        "linear-gradient(135deg, rgba(47,128,237,0.95) 0%, rgba(37,99,235,0.9) 100%)",
                      color: "#FFFFFF",
                      boxShadow: "0 4px 16px rgba(47,128,237,0.35)",
                    }
                  : { color: "rgba(180,198,218,0.85)" }
              }
              data-ocid={`nav.${item.id}.link`}
            >
              {/* Active left accent bar */}
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full"
                  style={{ background: "rgba(255,255,255,0.6)" }}
                />
              )}
              <Icon
                style={{
                  width: 18,
                  height: 18,
                  flexShrink: 0,
                  opacity: isActive ? 1 : 0.7,
                }}
              />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge ? (
                <Badge
                  className="text-xs px-1.5 py-0 h-5 font-bold"
                  style={{
                    background: "#EF4444",
                    color: "white",
                    border: "none",
                  }}
                >
                  {item.badge}
                </Badge>
              ) : null}
            </motion.button>
          );
        })}
      </nav>

      {/* Sign Out Button */}
      <div
        className="px-4 py-5"
        style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
      >
        <Button
          onClick={onLogout}
          className="w-full font-semibold text-sm h-10 rounded-xl transition-all duration-200 hover:scale-[1.02]"
          style={{
            background: "rgba(239,68,68,0.12)",
            color: "#F87171",
            border: "1px solid rgba(239,68,68,0.22)",
          }}
          data-ocid="nav.signout.button"
        >
          <LogOut className="w-4 h-4 mr-2" /> Sign Out
        </Button>
      </div>
    </motion.aside>
  );
}
