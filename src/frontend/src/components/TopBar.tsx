import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Bell,
  BriefcaseIcon,
  CalendarCheck,
  ChevronDown,
  LogOut,
  Search,
  UserCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

interface Notification {
  id: number;
  icon: "application" | "interview" | "offer" | "hire";
  title: string;
  body: string;
  time: string;
  unread: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    icon: "application",
    title: "New Application Received",
    body: "Alex Chen applied for Senior Frontend Engineer",
    time: "2 min ago",
    unread: true,
  },
  {
    id: 2,
    icon: "interview",
    title: "Interview Reminder",
    body: "Interview with Maria Lopez — Tomorrow at 10:00 AM",
    time: "1 hr ago",
    unread: true,
  },
  {
    id: 3,
    icon: "offer",
    title: "Offer Accepted",
    body: "Jordan Kim accepted the offer for Product Designer",
    time: "3 hrs ago",
    unread: true,
  },
  {
    id: 4,
    icon: "hire",
    title: "Candidate Shortlisted",
    body: "Priya Sharma moved to Interview stage for Data Analyst",
    time: "Yesterday",
    unread: false,
  },
];

function NotificationIcon({ type }: { type: Notification["icon"] }) {
  const configs = {
    application: { bg: "#EBF3FF", color: "#2F80ED", Icon: BriefcaseIcon },
    interview: { bg: "#FFF7EB", color: "#F59E0B", Icon: CalendarCheck },
    offer: { bg: "#EDFAF5", color: "#22C55E", Icon: UserCheck },
    hire: { bg: "#F3EEFF", color: "#8B5CF6", Icon: UserCheck },
  };
  const cfg = configs[type];
  return (
    <div
      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ background: cfg.bg }}
    >
      <cfg.Icon className="w-4 h-4" style={{ color: cfg.color }} />
    </div>
  );
}

interface TopBarProps {
  onLogout: () => void;
  userName?: string;
}

export function TopBar({ onLogout, userName = "Sarah Jenkins" }: TopBarProps) {
  const [notifications, setNotifications] = useState<Notification[]>(
    INITIAL_NOTIFICATIONS,
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const shakeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const hasUnread = unreadCount > 0;

  const triggerShake = useCallback(() => {
    setIsShaking(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 1200);
      });
    });
  }, []);

  // shake on mount if there are unread notifications
  useEffect(() => {
    const t = setTimeout(triggerShake, 600);
    return () => clearTimeout(t);
    // intentionally run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggerShake]);

  // repeat shake every 30s while there are unreads
  useEffect(() => {
    if (!hasUnread) {
      if (shakeTimerRef.current) clearInterval(shakeTimerRef.current);
      return;
    }
    shakeTimerRef.current = setInterval(triggerShake, 30_000);
    return () => {
      if (shakeTimerRef.current) clearInterval(shakeTimerRef.current);
    };
  }, [hasUnread, triggerShake]);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const closeDropdown = () => setDropdownOpen(false);

  return (
    <header
      className="fixed top-0 right-0 h-16 flex items-center justify-between px-6 z-20 topbar-glass"
      style={{ left: 260 }}
    >
      {/* Left: user avatar + name */}
      <div className="flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/60 transition-all duration-200"
              data-ocid="topbar.dropdown_menu"
            >
              <div className="relative">
                <Avatar className="w-8 h-8 ring-2 ring-blue-100">
                  <AvatarImage
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
                    alt={userName}
                  />
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
                <span
                  className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white"
                  style={{ background: "#22C55E" }}
                />
              </div>
              <div className="text-left hidden sm:block">
                <p
                  className="text-sm font-semibold leading-none"
                  style={{ color: "#0F1C2B" }}
                >
                  {userName}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "#6B7A8D" }}>
                  Senior Recruiter
                </p>
              </div>
              <ChevronDown
                className="w-3.5 h-3.5"
                style={{ color: "#9CA3AF" }}
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-44">
            <DropdownMenuItem
              onClick={onLogout}
              data-ocid="topbar.logout.button"
            >
              <LogOut className="w-4 h-4 mr-2" /> Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Right: search + bell */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
            style={{ color: "#9CA3AF" }}
          />
          <Input
            placeholder="Search candidates, jobs…"
            className="pl-9 h-9 w-64 text-sm rounded-xl border-0 focus-visible:ring-2 focus-visible:ring-blue-400/40"
            style={{ background: "rgba(243,245,247,0.8)" }}
            data-ocid="topbar.search_input"
          />
        </div>

        {/* Notification Bell */}
        <div className="relative" data-ocid="topbar.notifications.button">
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:bg-white/70 hover:shadow-sm"
            style={{ background: "rgba(243,245,247,0.8)" }}
            aria-label="Notifications"
          >
            <Bell
              className={isShaking ? "bell-shake" : ""}
              style={{
                width: 18,
                height: 18,
                color: hasUnread ? "#2F80ED" : "#6B7A8D",
              }}
            />
            {hasUnread && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                style={{ background: "#EF4444" }}
              />
            )}
          </button>

          {/* Notification Dropdown */}
          <AnimatePresence>
            {dropdownOpen && (
              <>
                {/* backdrop */}
                <button
                  type="button"
                  aria-label="Close notifications"
                  className="fixed inset-0 z-30 cursor-default bg-transparent border-0"
                  onClick={closeDropdown}
                  onKeyDown={(e) => e.key === "Escape" && closeDropdown()}
                />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute right-0 top-12 w-96 rounded-2xl shadow-2xl z-40 overflow-hidden"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #E6E9EE",
                    boxShadow:
                      "0 20px 60px rgba(15,28,43,0.14), 0 4px 16px rgba(15,28,43,0.08)",
                  }}
                  data-ocid="topbar.notifications.panel"
                >
                  {/* Header */}
                  <div
                    className="flex items-center justify-between px-5 py-4 border-b"
                    style={{ borderColor: "#F0F2F5" }}
                  >
                    <div className="flex items-center gap-2">
                      <h3
                        className="font-bold text-sm"
                        style={{ color: "#0F1C2B" }}
                      >
                        Notifications
                      </h3>
                      {hasUnread && (
                        <span
                          className="inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold text-white"
                          style={{ background: "#2F80ED" }}
                        >
                          {unreadCount}
                        </span>
                      )}
                    </div>
                    {hasUnread && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs h-7 px-3 font-semibold"
                        style={{ color: "#2F80ED" }}
                        onClick={markAllRead}
                        data-ocid="topbar.notifications.mark_all.button"
                      >
                        Mark all read
                      </Button>
                    )}
                  </div>

                  {/* Notification list */}
                  <div className="divide-y" style={{ borderColor: "#F7F8FA" }}>
                    {notifications.map((n, idx) => (
                      <motion.div
                        key={n.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        className="flex items-start gap-3 px-5 py-3.5 hover:bg-gray-50/80 cursor-pointer transition-colors"
                        style={{
                          background: n.unread ? "#FAFCFF" : "transparent",
                        }}
                        data-ocid={`topbar.notifications.item.${idx + 1}`}
                      >
                        <NotificationIcon type={n.icon} />
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-sm font-semibold leading-snug"
                            style={{ color: "#0F1C2B" }}
                          >
                            {n.title}
                          </p>
                          <p
                            className="text-xs mt-0.5 leading-snug"
                            style={{ color: "#6B7A8D" }}
                          >
                            {n.body}
                          </p>
                          <p
                            className="text-xs mt-1"
                            style={{ color: "#9CA3AF" }}
                          >
                            {n.time}
                          </p>
                        </div>
                        {n.unread && (
                          <div
                            className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                            style={{ background: "#2F80ED" }}
                          />
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
