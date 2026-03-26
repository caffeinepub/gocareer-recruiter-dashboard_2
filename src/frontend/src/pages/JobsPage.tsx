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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Edit,
  Eye,
  MapPin,
  Plus,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { type JobStatus, type MockJob, mockJobs } from "../mockData";

function StatusPill({ status }: { status: JobStatus }) {
  const styles: Record<JobStatus, { bg: string; color: string }> = {
    Active: { bg: "#D1FAE5", color: "#065F46" },
    Review: { bg: "#FEF3C7", color: "#92400E" },
    Closed: { bg: "#FEE2E2", color: "#991B1B" },
    Draft: { bg: "#F3F4F6", color: "#374151" },
  };
  const s = styles[status];
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
      style={{ background: s.bg, color: s.color }}
    >
      {status}
    </span>
  );
}

type ModalMode = "view" | "edit" | "new" | null;

const EMPTY_JOB: Omit<MockJob, "id" | "applicants" | "postedDate"> = {
  title: "",
  department: "",
  location: "",
  salaryRange: "",
  status: "Draft",
  description: "",
};

export function JobsPage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState<MockJob[]>(mockJobs);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedJob, setSelectedJob] = useState<MockJob | null>(null);
  const [formData, setFormData] =
    useState<Omit<MockJob, "id" | "applicants" | "postedDate">>(EMPTY_JOB);

  const filtered = jobs.filter((j) => {
    const matchFilter = filter === "All" || j.status === filter;
    const matchSearch =
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.department.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const deleteJob = (id: string, title: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
    toast.success(`"${title}" removed successfully`);
  };

  const openNew = () => {
    setFormData(EMPTY_JOB);
    setModalMode("new");
  };

  const openView = (job: MockJob) => {
    setSelectedJob(job);
    setModalMode("view");
  };

  const openEdit = (job: MockJob) => {
    setSelectedJob(job);
    setFormData({
      title: job.title,
      department: job.department,
      location: job.location,
      salaryRange: job.salaryRange,
      status: job.status,
      description: job.description,
    });
    setModalMode("edit");
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedJob(null);
  };

  const handleNewSubmit = () => {
    if (!formData.title || !formData.department) {
      toast.error("Please fill in Job Title and Department");
      return;
    }
    const newJob: MockJob = {
      ...formData,
      id: `j${Date.now()}`,
      applicants: 0,
      postedDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };
    setJobs((prev) => [newJob, ...prev]);
    toast.success("Job posted successfully!");
    closeModal();
  };

  const handleEditSubmit = () => {
    if (!selectedJob) return;
    setJobs((prev) =>
      prev.map((j) => (j.id === selectedJob.id ? { ...j, ...formData } : j)),
    );
    toast.success("Job updated!");
    closeModal();
  };

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6 animate-fade-in" data-ocid="jobs.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#0F1C2B" }}>
            Job Postings
          </h1>
          <p className="text-sm mt-1" style={{ color: "#6B7A8D" }}>
            {jobs.length} total positions
          </p>
        </div>
        <Button
          onClick={openNew}
          className="text-sm"
          style={{ background: "#2F80ED", color: "white" }}
          data-ocid="jobs.primary_button"
        >
          <Plus className="w-4 h-4 mr-2" /> New Job Post
        </Button>
      </div>

      <div
        className="bg-white rounded-2xl border"
        style={{ borderColor: "#E6E9EE" }}
      >
        <div
          className="flex items-center justify-between px-6 py-4 border-b gap-4"
          style={{ borderColor: "#E6E9EE" }}
        >
          <Tabs
            value={filter}
            onValueChange={setFilter}
            data-ocid="jobs.filter.tab"
          >
            <TabsList className="h-9">
              {["All", "Active", "Review", "Draft", "Closed"].map((f) => (
                <TabsTrigger key={f} value={f} className="text-xs">
                  {f}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
              style={{ color: "#9CA3AF" }}
            />
            <Input
              placeholder="Search jobs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9 w-56 text-sm"
              style={{ background: "#F3F5F7", border: "none" }}
              data-ocid="jobs.search_input"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid #E6E9EE" }}>
                {[
                  "Job Title",
                  "Department",
                  "Location",
                  "Applicants",
                  "Status",
                  "Posted Date",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-6 py-3 text-left text-xs font-semibold"
                    style={{ color: "#6B7A8D" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((job, idx) => (
                <motion.tr
                  key={job.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="hover:bg-gray-50 transition-colors"
                  style={{ borderBottom: "1px solid #F3F5F7" }}
                  data-ocid={`jobs.row.${idx + 1}`}
                >
                  <td className="px-6 py-4">
                    <div
                      className="font-semibold text-sm"
                      style={{ color: "#0F1C2B" }}
                    >
                      {job.title}
                    </div>
                    <div
                      className="text-xs mt-0.5"
                      style={{ color: "#9CA3AF" }}
                    >
                      {job.salaryRange}
                    </div>
                  </td>
                  <td
                    className="px-6 py-4 text-sm"
                    style={{ color: "#6B7A8D" }}
                  >
                    {job.department}
                  </td>
                  <td className="px-6 py-4">
                    <div
                      className="flex items-center gap-1 text-sm"
                      style={{ color: "#6B7A8D" }}
                    >
                      <MapPin className="w-3 h-3" /> {job.location}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div
                      className="flex items-center gap-1 text-sm font-semibold"
                      style={{ color: "#2F80ED" }}
                    >
                      <Users className="w-3.5 h-3.5" /> {job.applicants}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusPill status={job.status} />
                  </td>
                  <td
                    className="px-6 py-4 text-sm"
                    style={{ color: "#6B7A8D" }}
                  >
                    {job.postedDate}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        className="p-1.5 rounded-lg hover:bg-gray-100"
                        onClick={() => openView(job)}
                        data-ocid={`jobs.view_button.${idx + 1}`}
                        title="View job"
                      >
                        <Eye className="w-4 h-4" style={{ color: "#6B7A8D" }} />
                      </button>
                      <button
                        type="button"
                        className="p-1.5 rounded-lg hover:bg-gray-100"
                        onClick={() => openEdit(job)}
                        data-ocid={`jobs.edit_button.${idx + 1}`}
                        title="Edit job"
                      >
                        <Edit
                          className="w-4 h-4"
                          style={{ color: "#6B7A8D" }}
                        />
                      </button>
                      <button
                        type="button"
                        className="p-1.5 rounded-lg hover:bg-gray-100"
                        onClick={() => deleteJob(job.id, job.title)}
                        data-ocid={`jobs.delete_button.${idx + 1}`}
                        title="Delete job"
                      >
                        <Trash2
                          className="w-4 h-4"
                          style={{ color: "#EF4444" }}
                        />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div
              className="text-center py-12"
              style={{ color: "#9CA3AF" }}
              data-ocid="jobs.empty_state"
            >
              No jobs found matching your criteria.
            </div>
          )}
        </div>
      </div>

      {/* New Job Modal */}
      <Dialog
        open={modalMode === "new"}
        onOpenChange={(o) => !o && closeModal()}
      >
        <DialogContent className="max-w-lg" data-ocid="jobs.new.dialog">
          <DialogHeader>
            <DialogTitle>Post New Job</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Job Title *</Label>
              <Input
                placeholder="e.g. Senior Frontend Engineer"
                value={formData.title}
                onChange={(e) => updateField("title", e.target.value)}
                data-ocid="jobs.new.title.input"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Department *</Label>
                <Input
                  placeholder="e.g. Engineering"
                  value={formData.department}
                  onChange={(e) => updateField("department", e.target.value)}
                  data-ocid="jobs.new.department.input"
                />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  placeholder="e.g. Remote"
                  value={formData.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  data-ocid="jobs.new.location.input"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Salary Range</Label>
              <Input
                placeholder="e.g. $120k–$160k"
                value={formData.salaryRange}
                onChange={(e) => updateField("salaryRange", e.target.value)}
                data-ocid="jobs.new.salary.input"
              />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={formData.status}
                onValueChange={(v) => updateField("status", v)}
              >
                <SelectTrigger data-ocid="jobs.new.status.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Review">Review</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={closeModal}
              data-ocid="jobs.new.cancel_button"
            >
              Cancel
            </Button>
            <Button
              style={{ background: "#2F80ED", color: "white" }}
              onClick={handleNewSubmit}
              data-ocid="jobs.new.submit_button"
            >
              Post Job
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Job Modal */}
      <Dialog
        open={modalMode === "view"}
        onOpenChange={(o) => !o && closeModal()}
      >
        <DialogContent className="max-w-lg" data-ocid="jobs.view.dialog">
          <DialogHeader>
            <DialogTitle>Job Details</DialogTitle>
          </DialogHeader>
          {selectedJob && (
            <div className="space-y-3 py-2">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wider mb-1"
                  style={{ color: "#9CA3AF" }}
                >
                  Job Title
                </p>
                <p className="font-semibold" style={{ color: "#0F1C2B" }}>
                  {selectedJob.title}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "#9CA3AF" }}
                  >
                    Department
                  </p>
                  <p className="text-sm" style={{ color: "#0F1C2B" }}>
                    {selectedJob.department}
                  </p>
                </div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "#9CA3AF" }}
                  >
                    Location
                  </p>
                  <p className="text-sm" style={{ color: "#0F1C2B" }}>
                    {selectedJob.location}
                  </p>
                </div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "#9CA3AF" }}
                  >
                    Salary Range
                  </p>
                  <p className="text-sm" style={{ color: "#0F1C2B" }}>
                    {selectedJob.salaryRange}
                  </p>
                </div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "#9CA3AF" }}
                  >
                    Status
                  </p>
                  <StatusPill status={selectedJob.status} />
                </div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "#9CA3AF" }}
                  >
                    Posted Date
                  </p>
                  <p className="text-sm" style={{ color: "#0F1C2B" }}>
                    {selectedJob.postedDate}
                  </p>
                </div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "#9CA3AF" }}
                  >
                    Applicants
                  </p>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#2F80ED" }}
                  >
                    {selectedJob.applicants}
                  </p>
                </div>
              </div>
              {selectedJob.description && (
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "#9CA3AF" }}
                  >
                    Description
                  </p>
                  <p className="text-sm" style={{ color: "#374151" }}>
                    {selectedJob.description}
                  </p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={closeModal}
              data-ocid="jobs.view.close_button"
            >
              Close
            </Button>
            <Button
              style={{ background: "#2F80ED", color: "white" }}
              onClick={() => {
                if (selectedJob) openEdit(selectedJob);
              }}
              data-ocid="jobs.view.edit_button"
            >
              <Edit className="w-4 h-4 mr-2" /> Edit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Job Modal */}
      <Dialog
        open={modalMode === "edit"}
        onOpenChange={(o) => !o && closeModal()}
      >
        <DialogContent className="max-w-lg" data-ocid="jobs.edit.dialog">
          <DialogHeader>
            <DialogTitle>Edit Job</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Job Title</Label>
              <Input
                value={formData.title}
                onChange={(e) => updateField("title", e.target.value)}
                data-ocid="jobs.edit.title.input"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Department</Label>
                <Input
                  value={formData.department}
                  onChange={(e) => updateField("department", e.target.value)}
                  data-ocid="jobs.edit.department.input"
                />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  value={formData.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  data-ocid="jobs.edit.location.input"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Salary Range</Label>
              <Input
                value={formData.salaryRange}
                onChange={(e) => updateField("salaryRange", e.target.value)}
                data-ocid="jobs.edit.salary.input"
              />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={formData.status}
                onValueChange={(v) => updateField("status", v)}
              >
                <SelectTrigger data-ocid="jobs.edit.status.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Review">Review</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={closeModal}
              data-ocid="jobs.edit.cancel_button"
            >
              Cancel
            </Button>
            <Button
              style={{ background: "#2F80ED", color: "white" }}
              onClick={handleEditSubmit}
              data-ocid="jobs.edit.submit_button"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
