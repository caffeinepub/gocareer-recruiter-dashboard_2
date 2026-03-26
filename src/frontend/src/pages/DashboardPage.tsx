import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  Calendar,
  CheckCircle,
  Edit,
  Eye,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { PipelineStage } from "../backend";
import type { NavPage } from "../components/Sidebar";
import {
  mockCandidates,
  mockInterviews,
  mockJobs,
  mockMessages,
} from "../mockData";

const KPI_CARDS = [
  {
    label: "Active Jobs",
    value: 12,
    icon: Briefcase,
    gradient: "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)",
    glowColor: "rgba(14,165,233,0.35)",
    change: "+2 this week",
    trend: "up" as const,
    trendValue: "+20%",
  },
  {
    label: "New Applications",
    value: 84,
    icon: Users,
    gradient: "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)",
    glowColor: "rgba(99,102,241,0.35)",
    change: "+18 today",
    trend: "up" as const,
    trendValue: "+27%",
  },
  {
    label: "Interviews Scheduled",
    value: 7,
    icon: Calendar,
    gradient: "linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)",
    glowColor: "rgba(245,158,11,0.35)",
    change: "4 this week",
    trend: "down" as const,
    trendValue: "-8%",
  },
  {
    label: "Offers Made",
    value: 3,
    icon: CheckCircle,
    gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
    glowColor: "rgba(16,185,129,0.35)",
    change: "+1 pending",
    trend: "up" as const,
    trendValue: "+50%",
  },
];

const PIPELINE_STAGES = [
  { id: PipelineStage.applied, label: "Applied", color: "#6B7A8D" },
  { id: PipelineStage.screening, label: "Review", color: "#3B82F6" },
  { id: PipelineStage.interview, label: "Interview", color: "#F59E0B" },
  { id: PipelineStage.offer, label: "Offer", color: "#8B5CF6" },
  { id: PipelineStage.hired, label: "Hired", color: "#22C55E" },
];

function StatusPill({ status }: { status: string }) {
  const styles: Record<string, { bg: string; color: string }> = {
    Active: { bg: "#D1FAE5", color: "#065F46" },
    Review: { bg: "#FEF3C7", color: "#92400E" },
    Closed: { bg: "#FEE2E2", color: "#991B1B" },
    Draft: { bg: "#F3F4F6", color: "#374151" },
  };
  const s = styles[status] || styles.Draft;
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
      style={{ background: s.bg, color: s.color }}
    >
      {status}
    </span>
  );
}

interface DashboardPageProps {
  onNavigate: (page: NavPage) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  return (
    <div className="space-y-6 animate-fade-in" data-ocid="dashboard.page">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#0F1C2B" }}>
          Welcome back, Sarah Jenkins! 👋
        </h1>
        <p className="text-sm mt-1" style={{ color: "#6B7A8D" }}>
          Here's what's happening with your hiring pipeline today.
        </p>
      </div>

      {/* KPI Cards */}
      <div
        className="grid grid-cols-2 xl:grid-cols-4 gap-4"
        data-ocid="dashboard.kpi.panel"
      >
        {KPI_CARDS.map((card, i) => {
          const Icon = card.icon;
          const TrendIcon = card.trend === "up" ? TrendingUp : TrendingDown;
          const trendColor =
            card.trend === "up"
              ? "rgba(255,255,255,0.95)"
              : "rgba(255,220,180,0.95)";
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl p-5 text-white relative overflow-hidden"
              style={{
                background: card.gradient,
                boxShadow: `0 8px 24px ${card.glowColor}, 0 2px 8px rgba(0,0,0,0.08)`,
              }}
            >
              {/* Subtle inner highlight */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.18) 0%, transparent 60%)",
                }}
              />
              <div className="relative flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm opacity-90 font-medium">{card.label}</p>
                  <p className="text-4xl font-bold mt-1">{card.value}</p>
                </div>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.2)" }}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="relative flex items-center gap-2">
                <p className="text-xs opacity-80">{card.change}</p>
                <span
                  className="ml-auto flex items-center gap-1 text-xs font-bold"
                  style={{ color: trendColor }}
                >
                  <TrendIcon style={{ width: 12, height: 12 }} />
                  {card.trendValue}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Job Openings Table */}
      <div
        className="bg-white rounded-2xl border overflow-hidden"
        style={{
          borderColor: "#E6E9EE",
          boxShadow: "0 2px 12px rgba(15,28,43,0.05)",
        }}
        data-ocid="dashboard.jobs.table"
      >
        <div
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: "#E6E9EE", background: "#FAFBFC" }}
        >
          <h2 className="font-bold text-base" style={{ color: "#0F1C2B" }}>
            Job Openings
          </h2>
          <Button
            size="sm"
            className="text-xs font-semibold h-8 px-4 rounded-lg transition-all duration-200 hover:scale-[1.03]"
            style={{
              background: "linear-gradient(135deg, #2F80ED 0%, #2563EB 100%)",
              color: "white",
              boxShadow: "0 2px 8px rgba(47,128,237,0.3)",
            }}
            onClick={() => onNavigate("jobs")}
            data-ocid="dashboard.jobs.primary_button"
          >
            View all
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr
                style={{
                  borderBottom: "1px solid #E6E9EE",
                  background: "#F7F9FB",
                }}
              >
                {[
                  "Job Title",
                  "Department",
                  "Applicants",
                  "Status",
                  "Posted Date",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wide"
                    style={{ color: "#8795A6", letterSpacing: "0.05em" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockJobs.slice(0, 5).map((job, idx) => (
                <tr
                  key={job.id}
                  className="table-row-hover"
                  style={{ borderBottom: "1px solid #F3F5F7" }}
                  data-ocid={`dashboard.jobs.row.${idx + 1}`}
                >
                  <td className="px-6 py-3.5">
                    <div
                      className="font-semibold text-sm"
                      style={{ color: "#0F1C2B" }}
                    >
                      {job.title}
                    </div>
                  </td>
                  <td
                    className="px-6 py-3.5 text-sm"
                    style={{ color: "#6B7A8D" }}
                  >
                    {job.department}
                  </td>
                  <td className="px-6 py-3.5">
                    <span
                      className="text-sm font-bold"
                      style={{ color: "#2F80ED" }}
                    >
                      {job.applicants}
                    </span>
                  </td>
                  <td className="px-6 py-3.5">
                    <StatusPill status={job.status} />
                  </td>
                  <td
                    className="px-6 py-3.5 text-sm"
                    style={{ color: "#6B7A8D" }}
                  >
                    {job.postedDate}
                  </td>
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors group"
                        onClick={() => onNavigate("jobs")}
                        data-ocid={`dashboard.jobs.edit_button.${idx + 1}`}
                      >
                        <Eye
                          className="w-4 h-4 group-hover:text-blue-600 transition-colors"
                          style={{ color: "#9CA3AF" }}
                        />
                      </button>
                      <button
                        type="button"
                        className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                        onClick={() => onNavigate("jobs")}
                        data-ocid={`dashboard.jobs.delete_button.${idx + 1}`}
                      >
                        <Edit
                          className="w-4 h-4"
                          style={{ color: "#9CA3AF" }}
                        />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Candidate Pipeline */}
      <div
        className="bg-white rounded-2xl border overflow-hidden"
        style={{
          borderColor: "#E6E9EE",
          boxShadow: "0 2px 12px rgba(15,28,43,0.05)",
        }}
        data-ocid="dashboard.pipeline.panel"
      >
        <div
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: "#E6E9EE", background: "#FAFBFC" }}
        >
          <h2 className="font-bold text-base" style={{ color: "#0F1C2B" }}>
            Candidate Pipeline
          </h2>
          <Button
            size="sm"
            variant="outline"
            className="text-xs font-semibold h-8 px-4 rounded-lg transition-all duration-200 hover:scale-[1.03]"
            onClick={() => onNavigate("candidates")}
            data-ocid="dashboard.pipeline.primary_button"
          >
            View all
          </Button>
        </div>
        <div className="p-4 grid grid-cols-5 gap-3 overflow-x-auto">
          {PIPELINE_STAGES.map((stage) => {
            const stageCandidates = mockCandidates.filter(
              (c) => c.stage === stage.id,
            );
            return (
              <div key={stage.id} className="min-w-[160px]">
                <div
                  className="flex items-center gap-2 mb-3 px-2 py-1.5 rounded-lg"
                  style={{ background: "#F7F9FB" }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: stage.color }}
                  />
                  <span
                    className="text-xs font-bold"
                    style={{ color: "#4B5563" }}
                  >
                    {stage.label}
                  </span>
                  <span
                    className="ml-auto text-xs font-bold px-1.5 py-0.5 rounded-md"
                    style={{
                      background: `${stage.color}22`,
                      color: stage.color,
                    }}
                  >
                    {stageCandidates.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {stageCandidates.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="w-full p-3 rounded-xl border cursor-pointer hover:shadow-md hover:border-blue-200 transition-all duration-200 text-left"
                      style={{ borderColor: "#E6E9EE", background: "#FAFBFC" }}
                      onClick={() => onNavigate("candidates")}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <Avatar className="w-7 h-7">
                          <AvatarImage src={c.photo} alt={c.name} />
                          <AvatarFallback>{c.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p
                            className="text-xs font-semibold truncate"
                            style={{ color: "#0F1C2B" }}
                          >
                            {c.name}
                          </p>
                          <p
                            className="text-xs truncate"
                            style={{ color: "#9CA3AF" }}
                          >
                            {c.role}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                  {stageCandidates.length === 0 && (
                    <div
                      className="p-3 rounded-xl border border-dashed text-xs text-center"
                      style={{ borderColor: "#D1D5DB", color: "#9CA3AF" }}
                    >
                      No candidates
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom row: Messages + Upcoming Interviews */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Messages */}
        <div
          className="bg-white rounded-2xl border overflow-hidden"
          style={{
            borderColor: "#E6E9EE",
            boxShadow: "0 2px 12px rgba(15,28,43,0.05)",
          }}
          data-ocid="dashboard.messages.panel"
        >
          <div
            className="flex items-center justify-between px-6 py-4 border-b"
            style={{ borderColor: "#E6E9EE", background: "#FAFBFC" }}
          >
            <h2 className="font-bold text-base" style={{ color: "#0F1C2B" }}>
              Messages
            </h2>
            <Badge style={{ background: "#EF4444", color: "white" }}>
              2 new
            </Badge>
          </div>
          <div className="divide-y" style={{ borderColor: "#F3F5F7" }}>
            {mockMessages.slice(0, 3).map((msg, idx) => (
              <button
                key={msg.id}
                type="button"
                className="w-full flex items-center gap-3 px-6 py-3.5 hover:bg-gray-50 cursor-pointer transition-colors text-left"
                onClick={() => onNavigate("messages")}
                data-ocid={`dashboard.messages.item.${idx + 1}`}
              >
                <div className="relative flex-shrink-0">
                  <Avatar className="w-9 h-9">
                    <AvatarImage
                      src={msg.candidatePhoto}
                      alt={msg.candidateName}
                    />
                    <AvatarFallback>{msg.candidateName[0]}</AvatarFallback>
                  </Avatar>
                  {msg.unread && (
                    <div
                      className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white"
                      style={{ background: "#2F80ED" }}
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "#0F1C2B" }}
                    >
                      {msg.candidateName}
                    </p>
                    <span className="text-xs" style={{ color: "#9CA3AF" }}>
                      {msg.timestamp}
                    </span>
                  </div>
                  <p
                    className="text-xs truncate mt-0.5"
                    style={{ color: "#6B7A8D" }}
                  >
                    {msg.lastMessage}
                  </p>
                </div>
              </button>
            ))}
          </div>
          <div
            className="px-6 py-3 border-t"
            style={{ borderColor: "#E6E9EE" }}
          >
            <button
              type="button"
              className="text-xs font-bold w-full text-center transition-colors hover:text-blue-700"
              style={{ color: "#2F80ED" }}
              onClick={() => onNavigate("messages")}
              data-ocid="dashboard.messages.primary_button"
            >
              View all messages →
            </button>
          </div>
        </div>

        {/* Upcoming Interviews */}
        <div
          className="bg-white rounded-2xl border overflow-hidden"
          style={{
            borderColor: "#E6E9EE",
            boxShadow: "0 2px 12px rgba(15,28,43,0.05)",
          }}
          data-ocid="dashboard.schedule.panel"
        >
          <div
            className="flex items-center justify-between px-6 py-4 border-b"
            style={{ borderColor: "#E6E9EE", background: "#FAFBFC" }}
          >
            <h2 className="font-bold text-base" style={{ color: "#0F1C2B" }}>
              Today's Interviews
            </h2>
            <Button
              size="sm"
              variant="outline"
              className="text-xs font-semibold h-8 px-4 rounded-lg transition-all duration-200 hover:scale-[1.03]"
              onClick={() => onNavigate("schedule")}
              data-ocid="dashboard.schedule.primary_button"
            >
              View schedule
            </Button>
          </div>
          <div className="divide-y" style={{ borderColor: "#F3F5F7" }}>
            {mockInterviews.map((interview, idx) => (
              <div
                key={interview.id}
                className="flex items-center gap-3 px-6 py-3.5 hover:bg-gray-50 transition-colors"
                data-ocid={`dashboard.schedule.item.${idx + 1}`}
              >
                <div
                  className="text-right w-16 flex-shrink-0 px-2 py-1 rounded-lg"
                  style={{ background: "#EBF3FF" }}
                >
                  <p className="text-sm font-bold" style={{ color: "#2F80ED" }}>
                    {interview.time}
                  </p>
                </div>
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarImage
                    src={interview.candidatePhoto}
                    alt={interview.candidateName}
                  />
                  <AvatarFallback>{interview.candidateName[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#0F1C2B" }}
                  >
                    {interview.candidateName}
                  </p>
                  <p className="text-xs truncate" style={{ color: "#6B7A8D" }}>
                    {interview.jobTitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
