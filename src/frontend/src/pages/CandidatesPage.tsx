import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronRight, Search } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { PipelineStage } from "../backend";
import { type MockCandidate, mockCandidates } from "../mockData";

const COLUMNS: {
  id: PipelineStage;
  label: string;
  color: string;
  bg: string;
  tint: string;
}[] = [
  {
    id: PipelineStage.applied,
    label: "Applied",
    color: "#6B7A8D",
    bg: "#6B7A8D",
    tint: "#F3F4F6",
  },
  {
    id: PipelineStage.screening,
    label: "Review",
    color: "#3B82F6",
    bg: "#3B82F6",
    tint: "#EFF6FF",
  },
  {
    id: PipelineStage.interview,
    label: "Interview",
    color: "#F59E0B",
    bg: "#F59E0B",
    tint: "#FFFBEB",
  },
  {
    id: PipelineStage.offer,
    label: "Offer",
    color: "#8B5CF6",
    bg: "#8B5CF6",
    tint: "#F5F3FF",
  },
  {
    id: PipelineStage.hired,
    label: "Hired",
    color: "#22C55E",
    bg: "#22C55E",
    tint: "#F0FDF4",
  },
];

const STAGE_ORDER = COLUMNS.map((c) => c.id);

function getNextStage(current: PipelineStage): PipelineStage | null {
  const idx = STAGE_ORDER.indexOf(current);
  if (idx < STAGE_ORDER.length - 1) return STAGE_ORDER[idx + 1];
  return null;
}

export function CandidatesPage() {
  const [candidates, setCandidates] = useState<MockCandidate[]>(() =>
    mockCandidates.map((c) => ({ ...c })),
  );
  const [search, setSearch] = useState("");
  const [dragId, setDragId] = useState<string | null>(null);
  const [overCol, setOverCol] = useState<PipelineStage | null>(null);
  const dragCandidate = useRef<MockCandidate | null>(null);

  const moveCandidate = (id: string, stage: PipelineStage) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, stage } : c)),
    );
  };

  const handleDragStart = (e: React.DragEvent, candidate: MockCandidate) => {
    setDragId(candidate.id);
    dragCandidate.current = candidate;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", candidate.id);
  };

  const handleDragEnd = () => {
    setDragId(null);
    setOverCol(null);
    dragCandidate.current = null;
  };

  const handleDragOver = (e: React.DragEvent, colId: PipelineStage) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setOverCol(colId);
  };

  const handleDrop = (e: React.DragEvent, colId: PipelineStage) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (id && dragCandidate.current && dragCandidate.current.stage !== colId) {
      const colLabel = COLUMNS.find((c) => c.id === colId)?.label ?? colId;
      moveCandidate(id, colId);
      toast.success(`${dragCandidate.current.name} moved to ${colLabel}`);
    }
    setOverCol(null);
    setDragId(null);
    dragCandidate.current = null;
  };

  const handleDragLeave = () => {
    setOverCol(null);
  };

  const filtered = (colId: PipelineStage) =>
    candidates.filter(
      (c) =>
        c.stage === colId &&
        (c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.role.toLowerCase().includes(search.toLowerCase())),
    );

  return (
    <div className="space-y-5 animate-fade-in" data-ocid="candidates.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#0F1C2B" }}>
            Candidates
          </h1>
          <p className="text-sm mt-1" style={{ color: "#6B7A8D" }}>
            {candidates.length} total candidates in pipeline
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative w-64">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
          style={{ color: "#9CA3AF" }}
        />
        <Input
          placeholder="Search candidates..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-9 text-sm"
          style={{ background: "white", borderColor: "#E6E9EE" }}
          data-ocid="candidates.search_input"
        />
      </div>

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {COLUMNS.map((col) => {
          const colCandidates = filtered(col.id);
          const isOver = overCol === col.id;
          return (
            <div
              key={col.id}
              className="flex-shrink-0 flex flex-col rounded-2xl"
              style={{
                width: 240,
                minHeight: 480,
                background: isOver ? col.tint : "#F8F9FB",
                border: isOver
                  ? `2px dashed ${col.color}`
                  : "2px solid #E6E9EE",
                transition: "border-color 0.15s, background 0.15s",
              }}
              onDragOver={(e) => handleDragOver(e, col.id)}
              onDrop={(e) => handleDrop(e, col.id)}
              onDragLeave={handleDragLeave}
              data-ocid={`candidates.${col.id}.panel`}
            >
              {/* Column header */}
              <div
                className="flex items-center gap-2 px-4 py-3 rounded-t-2xl"
                style={{ background: col.bg }}
              >
                <span className="text-white font-bold text-sm flex-1">
                  {col.label}
                </span>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{
                    background: "rgba(255,255,255,0.25)",
                    color: "white",
                  }}
                >
                  {colCandidates.length}
                </span>
              </div>

              {/* Cards */}
              <div className="flex-1 p-3 space-y-3">
                {colCandidates.map((candidate, idx) => (
                  <motion.div
                    key={candidate.id}
                    draggable
                    onDragStart={(e) =>
                      handleDragStart(
                        e as unknown as React.DragEvent,
                        candidate,
                      )
                    }
                    onDragEnd={handleDragEnd}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{
                      opacity: dragId === candidate.id ? 0.4 : 1,
                      y: 0,
                    }}
                    transition={{ delay: idx * 0.04 }}
                    className="bg-white rounded-xl border p-3 cursor-grab active:cursor-grabbing select-none"
                    style={{
                      borderColor: "#E6E9EE",
                      boxShadow:
                        dragId === candidate.id
                          ? "0 8px 24px rgba(0,0,0,0.12)"
                          : "0 1px 3px rgba(0,0,0,0.04)",
                    }}
                    data-ocid={`candidates.item.${idx + 1}`}
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <Avatar className="w-9 h-9 flex-shrink-0">
                        <AvatarImage
                          src={candidate.photo}
                          alt={candidate.name}
                        />
                        <AvatarFallback>{candidate.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p
                          className="text-sm font-semibold truncate"
                          style={{ color: "#0F1C2B" }}
                        >
                          {candidate.name}
                        </p>
                        <p
                          className="text-xs truncate"
                          style={{ color: "#6B7A8D" }}
                        >
                          {candidate.role}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs mb-2.5" style={{ color: "#9CA3AF" }}>
                      Applied {candidate.appliedDate}
                    </p>
                    {getNextStage(candidate.stage) && (
                      <Button
                        size="sm"
                        className="w-full text-xs h-7"
                        style={{ background: col.bg, color: "white" }}
                        onClick={() => {
                          const next = getNextStage(candidate.stage)!;
                          const nextLabel =
                            COLUMNS.find((c) => c.id === next)?.label ?? next;
                          moveCandidate(candidate.id, next);
                          toast.success(
                            `${candidate.name} moved to ${nextLabel}`,
                          );
                        }}
                        data-ocid={`candidates.primary_button.${idx + 1}`}
                      >
                        <ChevronRight className="w-3 h-3 mr-1" />
                        Move to{" "}
                        {
                          COLUMNS.find(
                            (c) => c.id === getNextStage(candidate.stage),
                          )?.label
                        }
                      </Button>
                    )}
                  </motion.div>
                ))}
                {colCandidates.length === 0 && (
                  <div
                    className="flex items-center justify-center h-24 rounded-xl border border-dashed text-xs"
                    style={{ borderColor: "#D1D5DB", color: "#9CA3AF" }}
                    data-ocid="candidates.empty_state"
                  >
                    Drop candidates here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
