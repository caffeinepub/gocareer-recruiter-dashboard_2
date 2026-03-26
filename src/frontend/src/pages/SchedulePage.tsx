import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Building2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Phone,
  Plus,
  Video,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { InterviewType } from "../backend";
import { HUMAN_PHOTOS, type MockInterview, mockInterviews } from "../mockData";

interface Interview extends MockInterview {
  date: string;
}

const TYPE_CONFIG: Record<
  InterviewType,
  {
    label: string;
    icon: typeof Video;
    bg: string;
    color: string;
    chipBg: string;
  }
> = {
  [InterviewType.video]: {
    label: "Video Call",
    icon: Video,
    bg: "#EFF6FF",
    color: "#1D4ED8",
    chipBg: "#DBEAFE",
  },
  [InterviewType.phone]: {
    label: "Phone Call",
    icon: Phone,
    bg: "#F0FDF4",
    color: "#15803D",
    chipBg: "#DCFCE7",
  },
  [InterviewType.inPerson]: {
    label: "In-Person",
    icon: Building2,
    bg: "#FAF5FF",
    color: "#7E22CE",
    chipBg: "#EDE9FE",
  },
};

const INITIAL_INTERVIEWS: Interview[] = [
  { ...mockInterviews[0], date: "2026-03-26" },
  { ...mockInterviews[1], date: "2026-03-26" },
  { ...mockInterviews[2], date: "2026-03-27" },
  { ...mockInterviews[3], date: "2026-03-28" },
];

const EMPTY_FORM = {
  candidateName: "",
  jobTitle: "",
  date: "",
  time: "",
  type: InterviewType.video as InterviewType,
  interviewer: "",
};

const HOUR_SLOTS = Array.from({ length: 14 }, (_, i) => i + 7);
const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatHour(h: number): string {
  if (h === 0) return "12 AM";
  if (h < 12) return `${h} AM`;
  if (h === 12) return "12 PM";
  return `${h - 12} PM`;
}

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function getWeekDays(anchor: Date): Date[] {
  const day = anchor.getDay();
  const monday = new Date(anchor);
  monday.setDate(anchor.getDate() - day + (day === 0 ? -6 : 1));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

interface MonthCell {
  day: Date | null;
  rowKey: string;
  cellKey: string;
  colIdx: number;
  isLastRow: boolean;
}

function getMonthRows(year: number, month: number): MonthCell[][] {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from(
      { length: daysInMonth },
      (_, i) => new Date(year, month, i + 1),
    ),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  const rows: MonthCell[][] = [];
  const totalRows = cells.length / 7;
  for (let r = 0; r < totalRows; r++) {
    const row = cells.slice(r * 7, r * 7 + 7);
    const firstReal = row.find((d) => d !== null);
    const rowKey = firstReal ? isoDate(firstReal) : `pre-${r}`;
    rows.push(
      row.map((day, col) => ({
        day,
        rowKey,
        cellKey: day ? isoDate(day) : `${rowKey}-empty-${DAYS_SHORT[col]}`,
        colIdx: col,
        isLastRow: r === totalRows - 1,
      })),
    );
  }
  return rows;
}

export function SchedulePage() {
  const [interviews, setInterviews] = useState<Interview[]>(INITIAL_INTERVIEWS);
  const [view, setView] = useState<"week" | "month">("week");
  const [weekAnchor, setWeekAnchor] = useState(new Date("2026-03-26"));
  const [monthYear, setMonthYear] = useState({ year: 2026, month: 2 });
  const [selectedDate, setSelectedDate] = useState<string>("2026-03-26");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const updateForm = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (
      !form.candidateName ||
      !form.jobTitle ||
      !form.date ||
      !form.time ||
      !form.interviewer
    ) {
      toast.error("Please fill in all required fields");
      return;
    }
    const newInterview: Interview = {
      id: `i${Date.now()}`,
      time: form.time,
      candidateName: form.candidateName,
      candidatePhoto:
        HUMAN_PHOTOS[Math.floor(Math.random() * HUMAN_PHOTOS.length)],
      jobTitle: form.jobTitle,
      type: form.type,
      interviewer: form.interviewer,
      date: form.date,
    };
    setInterviews((prev) => [...prev, newInterview]);
    setSelectedDate(form.date);
    toast.success("Interview scheduled!");
    setShowModal(false);
    setForm(EMPTY_FORM);
  };

  const today = isoDate(new Date());
  const weekDays = getWeekDays(weekAnchor);
  const monthRows = getMonthRows(monthYear.year, monthYear.month);

  const interviewsByDate = interviews.reduce<Record<string, Interview[]>>(
    (acc, i) => {
      if (!acc[i.date]) acc[i.date] = [];
      acc[i.date].push(i);
      return acc;
    },
    {},
  );

  const prevWeek = () => {
    const d = new Date(weekAnchor);
    d.setDate(d.getDate() - 7);
    setWeekAnchor(d);
  };
  const nextWeek = () => {
    const d = new Date(weekAnchor);
    d.setDate(d.getDate() + 7);
    setWeekAnchor(d);
  };
  const weekLabel = (() => {
    const days = getWeekDays(weekAnchor);
    const sm = days[0].toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    const em = days[6].toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    return `${sm} \u2013 ${em}`;
  })();

  const prevMonth = () => {
    setMonthYear((prev) => {
      const m = prev.month - 1;
      return m < 0 ? { year: prev.year - 1, month: 11 } : { ...prev, month: m };
    });
  };
  const nextMonth = () => {
    setMonthYear((prev) => {
      const m = prev.month + 1;
      return m > 11 ? { year: prev.year + 1, month: 0 } : { ...prev, month: m };
    });
  };

  const selectedInterviews = (interviewsByDate[selectedDate] || []).sort(
    (a, b) => a.time.localeCompare(b.time),
  );

  return (
    <div
      className="flex flex-col h-full animate-fade-in"
      data-ocid="schedule.page"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#0F1C2B" }}>
            Schedule
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "#6B7A8D" }}>
            Manage interviews and meetings
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div
            className="flex items-center rounded-lg p-1 gap-1"
            style={{ background: "#F3F4F6", border: "1px solid #E5E7EB" }}
          >
            <button
              type="button"
              data-ocid="schedule.week.tab"
              className="px-4 py-1.5 rounded-md text-sm font-medium transition-all"
              style={{
                background: view === "week" ? "white" : "transparent",
                color: view === "week" ? "#2F80ED" : "#6B7A8D",
                boxShadow:
                  view === "week" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
              }}
              onClick={() => setView("week")}
            >
              Week
            </button>
            <button
              type="button"
              data-ocid="schedule.month.tab"
              className="px-4 py-1.5 rounded-md text-sm font-medium transition-all"
              style={{
                background: view === "month" ? "white" : "transparent",
                color: view === "month" ? "#2F80ED" : "#6B7A8D",
                boxShadow:
                  view === "month" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
              }}
              onClick={() => setView("month")}
            >
              Month
            </button>
          </div>
          <Button
            style={{ background: "#2F80ED", color: "white" }}
            onClick={() => setShowModal(true)}
            data-ocid="schedule.primary_button"
          >
            <Plus className="w-4 h-4 mr-2" /> Schedule Interview
          </Button>
        </div>
      </div>

      {/* Calendar + sidebar */}
      <div className="flex gap-5 flex-1 min-h-0">
        {/* Main calendar */}
        <div
          className="flex-1 bg-white rounded-2xl border flex flex-col overflow-hidden"
          style={{ borderColor: "#E6E9EE" }}
        >
          {/* Nav header */}
          <div
            className="flex items-center gap-2 px-5 py-3 border-b"
            style={{ borderColor: "#E6E9EE" }}
          >
            <button
              type="button"
              data-ocid="schedule.pagination_prev"
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              onClick={view === "week" ? prevWeek : prevMonth}
            >
              <ChevronLeft className="w-4 h-4" style={{ color: "#6B7A8D" }} />
            </button>
            <button
              type="button"
              data-ocid="schedule.pagination_next"
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              onClick={view === "week" ? nextWeek : nextMonth}
            >
              <ChevronRight className="w-4 h-4" style={{ color: "#6B7A8D" }} />
            </button>
            <span
              className="font-semibold text-sm"
              style={{ color: "#0F1C2B" }}
            >
              {view === "week"
                ? weekLabel
                : `${MONTHS[monthYear.month]} ${monthYear.year}`}
            </span>
            <button
              type="button"
              className="ml-auto text-xs font-medium px-3 py-1 rounded-md border hover:bg-gray-50 transition-colors"
              style={{ borderColor: "#E6E9EE", color: "#2F80ED" }}
              onClick={() => {
                const now = new Date();
                setWeekAnchor(now);
                setMonthYear({
                  year: now.getFullYear(),
                  month: now.getMonth(),
                });
                setSelectedDate(isoDate(now));
              }}
            >
              Today
            </button>
          </div>

          {view === "week" ? (
            <WeekView
              weekDays={weekDays}
              today={today}
              interviewsByDate={interviewsByDate}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
            />
          ) : (
            <MonthView
              monthRows={monthRows}
              today={today}
              interviewsByDate={interviewsByDate}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
            />
          )}
        </div>

        {/* Side panel */}
        <div
          className="w-72 bg-white rounded-2xl border flex flex-col overflow-hidden"
          style={{ borderColor: "#E6E9EE" }}
        >
          <div
            className="flex items-center gap-2 px-4 py-3 border-b"
            style={{ borderColor: "#E6E9EE" }}
          >
            <CalendarDays className="w-4 h-4" style={{ color: "#2F80ED" }} />
            <span
              className="font-semibold text-sm"
              style={{ color: "#0F1C2B" }}
            >
              {selectedDate
                ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
                    "en-US",
                    {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    },
                  )
                : "No date selected"}
            </span>
          </div>
          <div
            className="flex-1 overflow-y-auto p-3 space-y-3"
            data-ocid="schedule.list"
          >
            {selectedInterviews.length === 0 ? (
              <div
                className="text-center py-10"
                data-ocid="schedule.empty_state"
              >
                <CalendarDays
                  className="w-9 h-9 mx-auto mb-2"
                  style={{ color: "#D1D5DB" }}
                />
                <p className="text-sm font-medium" style={{ color: "#9CA3AF" }}>
                  No interviews
                </p>
                <p className="text-xs mt-1" style={{ color: "#D1D5DB" }}>
                  Select a day or schedule one
                </p>
              </div>
            ) : (
              selectedInterviews.map((interview, idx) => {
                const tc = TYPE_CONFIG[interview.type];
                const Icon = tc.icon;
                return (
                  <div
                    key={interview.id}
                    className="rounded-xl border p-3 flex flex-col gap-2"
                    style={{ borderColor: "#E6E9EE" }}
                    data-ocid={`schedule.item.${idx + 1}`}
                  >
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarImage
                          src={interview.candidatePhoto}
                          alt={interview.candidateName}
                        />
                        <AvatarFallback>
                          {interview.candidateName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p
                          className="font-semibold text-xs truncate"
                          style={{ color: "#0F1C2B" }}
                        >
                          {interview.candidateName}
                        </p>
                        <p
                          className="text-xs truncate"
                          style={{ color: "#6B7A8D" }}
                        >
                          {interview.jobTitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span
                        className="text-xs font-bold"
                        style={{ color: "#374151" }}
                      >
                        {interview.time}
                      </span>
                      <div
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                        style={{ background: tc.chipBg }}
                      >
                        <Icon className="w-3 h-3" style={{ color: tc.color }} />
                        <span
                          className="text-xs font-medium"
                          style={{ color: tc.color }}
                        >
                          {tc.label}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs" style={{ color: "#9CA3AF" }}>
                      with {interview.interviewer}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      <Dialog open={showModal} onOpenChange={(o) => !o && setShowModal(false)}>
        <DialogContent className="max-w-lg" data-ocid="schedule.dialog">
          <DialogHeader>
            <DialogTitle>Schedule Interview</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Candidate Name *</Label>
                <Input
                  placeholder="Full name"
                  value={form.candidateName}
                  onChange={(e) => updateForm("candidateName", e.target.value)}
                  data-ocid="schedule.candidate.input"
                />
              </div>
              <div className="space-y-2">
                <Label>Job Title *</Label>
                <Input
                  placeholder="Position"
                  value={form.jobTitle}
                  onChange={(e) => updateForm("jobTitle", e.target.value)}
                  data-ocid="schedule.jobtitle.input"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date *</Label>
                <Input
                  type="date"
                  value={form.date}
                  onChange={(e) => updateForm("date", e.target.value)}
                  data-ocid="schedule.date.input"
                />
              </div>
              <div className="space-y-2">
                <Label>Time *</Label>
                <Input
                  type="time"
                  value={form.time}
                  onChange={(e) => updateForm("time", e.target.value)}
                  data-ocid="schedule.time.input"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Interview Type</Label>
              <Select
                value={form.type}
                onValueChange={(v) => updateForm("type", v)}
              >
                <SelectTrigger data-ocid="schedule.type.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={InterviewType.video}>
                    Video Call
                  </SelectItem>
                  <SelectItem value={InterviewType.phone}>
                    Phone Call
                  </SelectItem>
                  <SelectItem value={InterviewType.inPerson}>
                    In-Person
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Interviewer *</Label>
              <Input
                placeholder="Interviewer name"
                value={form.interviewer}
                onChange={(e) => updateForm("interviewer", e.target.value)}
                data-ocid="schedule.interviewer.input"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowModal(false)}
              data-ocid="schedule.cancel_button"
            >
              Cancel
            </Button>
            <Button
              style={{ background: "#2F80ED", color: "white" }}
              onClick={handleSubmit}
              data-ocid="schedule.submit_button"
            >
              Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Week View ────────────────────────────────────────────────────────────────

interface WeekViewProps {
  weekDays: Date[];
  today: string;
  interviewsByDate: Record<string, Interview[]>;
  selectedDate: string;
  onSelectDate: (d: string) => void;
}

function WeekView({
  weekDays,
  today,
  interviewsByDate,
  selectedDate,
  onSelectDate,
}: WeekViewProps) {
  return (
    <div className="flex flex-1 min-h-0 overflow-hidden">
      {/* Time gutter */}
      <div
        className="w-16 flex-shrink-0 border-r"
        style={{ borderColor: "#E6E9EE" }}
      >
        <div className="h-14 border-b" style={{ borderColor: "#E6E9EE" }} />
        {HOUR_SLOTS.map((h) => (
          <div
            key={h}
            className="h-16 flex items-start justify-end pr-3 pt-1"
            style={{ borderBottom: "1px solid #F3F4F6" }}
          >
            <span className="text-xs" style={{ color: "#9CA3AF" }}>
              {formatHour(h)}
            </span>
          </div>
        ))}
      </div>

      {/* Day columns */}
      <div className="flex flex-1 min-w-0 overflow-y-auto">
        {weekDays.map((day) => {
          const ds = isoDate(day);
          const isToday = ds === today;
          const isSelected = ds === selectedDate;
          const dayInterviews = interviewsByDate[ds] || [];
          return (
            <div
              key={ds}
              className="flex-1 border-r last:border-r-0 flex flex-col"
              style={{ borderColor: "#E6E9EE", minWidth: 90 }}
            >
              <button
                type="button"
                className="h-14 flex flex-col items-center justify-center gap-0.5 border-b hover:bg-blue-50 transition-colors"
                style={{ borderColor: "#E6E9EE" }}
                onClick={() => onSelectDate(ds)}
              >
                <span
                  className="text-xs font-medium"
                  style={{ color: "#6B7A8D" }}
                >
                  {DAYS_SHORT[day.getDay()]}
                </span>
                <span
                  className="w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold"
                  style={{
                    background: isToday
                      ? "#2F80ED"
                      : isSelected
                        ? "#EFF6FF"
                        : "transparent",
                    color: isToday
                      ? "white"
                      : isSelected
                        ? "#2F80ED"
                        : "#0F1C2B",
                  }}
                >
                  {day.getDate()}
                </span>
              </button>

              <div className="flex-1 relative">
                {HOUR_SLOTS.map((h) => (
                  <div
                    key={h}
                    className="h-16"
                    style={{ borderBottom: "1px solid #F3F4F6" }}
                  />
                ))}
                {dayInterviews.map((interview) => {
                  const [hourStr, minStr] = interview.time.split(":");
                  const hour = Number.parseInt(hourStr, 10);
                  const min = Number.parseInt(minStr || "0", 10);
                  const top = (hour - 7) * 64 + (min / 60) * 64;
                  const tc = TYPE_CONFIG[interview.type];
                  const Icon = tc.icon;
                  if (hour < 7 || hour > 20) return null;
                  return (
                    <button
                      key={interview.id}
                      type="button"
                      className="absolute left-1 right-1 rounded-md px-2 py-1 text-left overflow-hidden hover:opacity-90 transition-opacity"
                      style={{
                        top: `${top}px`,
                        height: "56px",
                        background: tc.chipBg,
                        borderLeft: `3px solid ${tc.color}`,
                      }}
                      onClick={() => onSelectDate(ds)}
                    >
                      <div className="flex items-center gap-1">
                        <Icon
                          className="w-3 h-3 flex-shrink-0"
                          style={{ color: tc.color }}
                        />
                        <span
                          className="text-xs font-semibold truncate"
                          style={{ color: tc.color }}
                        >
                          {interview.candidateName.split(" ")[0]}
                        </span>
                      </div>
                      <span
                        className="text-xs"
                        style={{ color: tc.color, opacity: 0.8 }}
                      >
                        {interview.time}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Month View ───────────────────────────────────────────────────────────────

interface MonthViewProps {
  monthRows: MonthCell[][];
  today: string;
  interviewsByDate: Record<string, Interview[]>;
  selectedDate: string;
  onSelectDate: (d: string) => void;
}

function MonthView({
  monthRows,
  today,
  interviewsByDate,
  selectedDate,
  onSelectDate,
}: MonthViewProps) {
  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
      {/* Day names */}
      <div
        className="grid grid-cols-7 border-b"
        style={{ borderColor: "#E6E9EE" }}
      >
        {DAYS_SHORT.map((d) => (
          <div key={d} className="h-10 flex items-center justify-center">
            <span
              className="text-xs font-semibold uppercase tracking-wide"
              style={{ color: "#9CA3AF" }}
            >
              {d}
            </span>
          </div>
        ))}
      </div>

      {/* Date rows */}
      <div className="flex-1">
        {monthRows.map((row) => (
          <div
            key={row[0].rowKey}
            className="grid grid-cols-7"
            style={{
              borderBottom: row[0].isLastRow ? "none" : "1px solid #E6E9EE",
            }}
          >
            {row.map((cell) => {
              if (!cell.day) {
                return (
                  <div
                    key={cell.cellKey}
                    className="min-h-24 p-2"
                    style={{
                      borderRight:
                        cell.colIdx < 6 ? "1px solid #E6E9EE" : "none",
                      background: "#FAFAFA",
                    }}
                  />
                );
              }
              const ds = isoDate(cell.day);
              const isToday = ds === today;
              const isSelected = ds === selectedDate;
              const dayIvs = interviewsByDate[ds] || [];
              return (
                <button
                  key={cell.cellKey}
                  type="button"
                  className="min-h-24 p-2 flex flex-col gap-1 text-left hover:bg-blue-50 transition-colors"
                  style={{
                    borderRight: cell.colIdx < 6 ? "1px solid #E6E9EE" : "none",
                    background: isSelected && !isToday ? "#F0F7FF" : "white",
                  }}
                  onClick={() => onSelectDate(ds)}
                >
                  <span
                    className="w-7 h-7 flex items-center justify-center rounded-full text-sm font-semibold self-start"
                    style={{
                      background: isToday ? "#2F80ED" : "transparent",
                      color: isToday
                        ? "white"
                        : isSelected
                          ? "#2F80ED"
                          : "#0F1C2B",
                    }}
                  >
                    {cell.day.getDate()}
                  </span>
                  {dayIvs.slice(0, 2).map((iv) => {
                    const tc = TYPE_CONFIG[iv.type];
                    return (
                      <span
                        key={iv.id}
                        className="text-xs font-medium px-1.5 py-0.5 rounded truncate w-full block"
                        style={{ background: tc.chipBg, color: tc.color }}
                      >
                        {iv.time} {iv.candidateName.split(" ")[0]}
                      </span>
                    );
                  })}
                  {dayIvs.length > 2 && (
                    <span className="text-xs" style={{ color: "#9CA3AF" }}>
                      +{dayIvs.length - 2} more
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
