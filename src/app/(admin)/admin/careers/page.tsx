"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { Plus, Edit, Trash2, Search, X } from "lucide-react";
import { getAdminAuthHeaders } from "@/lib/admin/client";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ToastContainer, useToast } from "@/components/admin/Toast";

interface Job {
  _id: string;
  title: string;
  slug: string;
  type: string;
  location: string;
  department: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  isActive: boolean;
  createdAt: string;
}

interface JobForm {
  title: string;
  slug: string;
  type: string;
  location: string;
  department: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  isActive: boolean;
}

export default function AdminCareersPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Job | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { toasts, addToast, dismissToast } = useToast();
  
  const [formData, setFormData] = useState<JobForm>({
    title: "",
    slug: "",
    type: "Full-time",
    location: "Remote",
    department: "Engineering",
    experience: "1-3 years",
    description: "",
    responsibilities: [""],
    requirements: [""],
    benefits: [""],
    isActive: true,
  });

  const formatDate = (value: string | undefined) => {
    if (!value) return "-";
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? "-" : parsed.toISOString().slice(0, 10);
  };

  useEffect(() => {
    let active = true;

    const loadJobs = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch("/api/admin/careers?limit=100", {
          headers: getAdminAuthHeaders(),
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.message || "Failed to load jobs");
        }

        const payload = await response.json();
        if (!payload.success) {
          throw new Error(payload.message || "Failed to load jobs");
        }

        if (active) {
          setJobs(payload.data?.items ?? []);
        }
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load jobs");
          setJobs([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadJobs();

    return () => {
      active = false;
    };
  }, [refreshIndex]);

  const filteredJobs = useMemo(
    () =>
      jobs.filter((job) => {
        const query = searchTerm.toLowerCase();
        const matchesSearch =
          job.title.toLowerCase().includes(query) ||
          job.department.toLowerCase().includes(query) ||
          job.location.toLowerCase().includes(query) ||
          job.description.toLowerCase().includes(query);
        const matchesStatus =
          statusFilter === "all" ||
          (statusFilter === "published" && job.isActive) ||
          (statusFilter === "draft" && !job.isActive);
        return matchesSearch && matchesStatus;
      }),
    [searchTerm, jobs, statusFilter]
  );

  const handleDelete = (job: Job) => {
    setDeleteTarget(job);
  };

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);

    try {
      const response = await fetch(`/api/admin/careers/${deleteTarget._id}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || "Failed to delete job opening");
      }

      addToast("success", `"${deleteTarget.title}" has been deleted successfully.`);
      setDeleteTarget(null);
      setRefreshIndex((value) => value + 1);
    } catch (deleteError) {
      addToast("error", deleteError instanceof Error ? deleteError.message : "Failed to delete job opening");
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, addToast]);

  const openCreateModal = () => {
    setEditingJob(null);
    setFormData({
      title: "",
      slug: "",
      type: "Full-time",
      location: "Remote",
      department: "Engineering",
      experience: "1-3 years",
      description: "",
      responsibilities: [""],
      requirements: [""],
      benefits: [""],
      isActive: true,
    });
    setFormError(null);
    setShowModal(true);
  };

  const openEditModal = (job: Job) => {
    setEditingJob(job);
    setFormData({
      title: job.title,
      slug: job.slug,
      type: job.type,
      location: job.location,
      department: job.department,
      experience: job.experience,
      description: job.description,
      responsibilities: job.responsibilities.length ? job.responsibilities : [""],
      requirements: job.requirements.length ? job.requirements : [""],
      benefits: job.benefits.length ? job.benefits : [""],
      isActive: job.isActive,
    });
    setFormError(null);
    setShowModal(true);
  };

  const handleFormChange = (field: keyof JobForm, value: unknown) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleArrayChange = (field: "responsibilities" | "requirements" | "benefits", index: number, value: string) => {
    setFormData((prev) => {
      const arr = [...prev[field]];
      arr[index] = value;
      return {
        ...prev,
        [field]: arr,
      };
    });
  };

  const addArrayField = (field: "responsibilities" | "requirements" | "benefits") => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], ""],
    }));
  };

  const removeArrayField = (field: "responsibilities" | "requirements" | "benefits", index: number) => {
    setFormData((prev) => {
      const arr = prev[field].filter((_, i) => i !== index);
      return {
        ...prev,
        [field]: arr.length ? arr : [""],
      };
    });
  };

  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormLoading(true);

    // Filter out empty lines
    const payloadData = {
      ...formData,
      responsibilities: formData.responsibilities.filter((r) => r.trim() !== ""),
      requirements: formData.requirements.filter((r) => r.trim() !== ""),
      benefits: formData.benefits.filter((b) => b.trim() !== ""),
    };

    try {
      const method = editingJob ? "PUT" : "POST";
      const url = editingJob
        ? `/api/admin/careers/${editingJob._id}`
        : "/api/admin/careers";

      const response = await fetch(url, {
        method,
        headers: {
          ...Object.fromEntries(getAdminAuthHeaders()),
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payloadData),
      });

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || "Failed to save job opening");
      }

      addToast("success", `Job "${formData.title}" saved successfully.`);
      setShowModal(false);
      setRefreshIndex((value) => value + 1);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to save job opening");
    } finally {
      setFormLoading(false);
    }
  };

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (typeof window === "undefined") return;
    const original = document.body.style.overflow;
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = original || "";
    }

    return () => {
      document.body.style.overflow = original || "";
    };
  }, [showModal]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Job Openings</h2>
          <p className="text-[#999996] text-sm mt-1">Manage positions displayed on the Careers page</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Position
        </button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-[#999996]" />
          <input
            type="text"
            placeholder="Search roles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      <div className="bg-[#0a0a0a] border border-[#282926] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="px-6 py-10 text-center text-[#999996]">Loading positions…</div>
          ) : error ? (
            <div className="px-6 py-10 text-center text-red-400">{error}</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#282926] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Title</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Department</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Type</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Location</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Status</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Created</th>
                  <th className="px-6 py-4 text-right text-[#bcbdb9] font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.length === 0 ? (
                  <tr>
                    <td className="px-6 py-10 text-center text-[#999996]" colSpan={7}>
                      No job openings found.
                    </td>
                  </tr>
                ) : (
                  filteredJobs.map((job) => (
                    <tr
                      key={job._id}
                      className="border-b border-[#282926] hover:bg-[#1a1a1a] transition-colors"
                    >
                      <td className="px-6 py-4 text-white font-medium">
                        <div className="flex flex-col">
                          <span>{job.title}</span>
                          <span className="text-xs text-[#999996] mt-1">{job.slug}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-white">{job.department}</td>
                      <td className="px-6 py-4 text-[#bcbdb9]">{job.type}</td>
                      <td className="px-6 py-4 text-[#bcbdb9]">{job.location}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            job.isActive ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {job.isActive ? "published" : "draft"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#999996] text-sm">{formatDate(job.createdAt)}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(job)}
                            className="p-2 hover:bg-blue-500/10 rounded-lg text-blue-400 transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(job)}
                            className="p-2 hover:bg-red-500/10 rounded-lg text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-[#999996] text-sm">Showing {filteredJobs.length} of {jobs.length} roles</p>
      </div>

      {/* Create/Edit Position Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center overflow-y-auto z-50 p-4">
          <div
            className="bg-[#0a0a0a] border border-[#282926] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto admin-modal-scrollbar"
            style={{ WebkitOverflowScrolling: "touch", overscrollBehavior: "contain" }}
          >
            <style>{`
              .admin-modal-scrollbar::-webkit-scrollbar { width: 12px; }
              .admin-modal-scrollbar::-webkit-scrollbar-track { background: transparent; }
              .admin-modal-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.06); border-radius: 8px; }
              .admin-modal-scrollbar { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.06) transparent; }
            `}</style>
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-[#282926] bg-[#0a0a0a] z-10">
              <h3 className="text-2xl font-bold text-white">
                {editingJob ? "Edit Position" : "Create New Position"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 hover:bg-[#282926] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#999996]" />
              </button>
            </div>

            <form onSubmit={handleSaveJob} className="p-6 space-y-6">
              {formError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Title <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => {
                      handleFormChange("title", e.target.value);
                      const slug = e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-+|-+$/g, "");
                      handleFormChange("slug", slug);
                    }}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                    placeholder="e.g. Senior Frontend Engineer"
                  />
                </div>

                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Slug <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => handleFormChange("slug", e.target.value)}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                    placeholder="e.g. senior-frontend-engineer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Department <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.department}
                    onChange={(e) => handleFormChange("department", e.target.value)}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    placeholder="Engineering / Design / Marketing"
                  />
                </div>

                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Job Type <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.type}
                    onChange={(e) => handleFormChange("type", e.target.value)}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    placeholder="Full-time / Part-time / Remote"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Location <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => handleFormChange("location", e.target.value)}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    placeholder="Kolkata / Remote"
                  />
                </div>

                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Experience Requirement <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.experience}
                    onChange={(e) => handleFormChange("experience", e.target.value)}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    placeholder="2-4 years / 3+ years"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                  Job Description <span className="text-red-400">*</span>
                </label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => handleFormChange("description", e.target.value)}
                  className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] resize-none"
                  placeholder="Detailed explanation of the role..."
                  rows={4}
                />
              </div>

              {/* Dynamic Responsibilities */}
              <div className="border-t border-[#282926] pt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-semibold text-white">Responsibilities</h4>
                  <button
                    type="button"
                    onClick={() => addArrayField("responsibilities")}
                    className="px-3 py-1 bg-[#282926] text-xs font-semibold rounded text-[#bcbdb9] hover:bg-[#1a1a1a] transition-all"
                  >
                    + Add
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.responsibilities.map((resp, idx) => (
                    <div key={`resp-${idx}`} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={resp}
                        onChange={(e) => handleArrayChange("responsibilities", idx, e.target.value)}
                        className="flex-1 px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] text-sm"
                        placeholder={`Responsibility #${idx + 1}`}
                      />
                      <button
                        type="button"
                        onClick={() => removeArrayField("responsibilities", idx)}
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Requirements */}
              <div className="border-t border-[#282926] pt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-semibold text-white">Requirements</h4>
                  <button
                    type="button"
                    onClick={() => addArrayField("requirements")}
                    className="px-3 py-1 bg-[#282926] text-xs font-semibold rounded text-[#bcbdb9] hover:bg-[#1a1a1a] transition-all"
                  >
                    + Add
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.requirements.map((req, idx) => (
                    <div key={`req-${idx}`} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={req}
                        onChange={(e) => handleArrayChange("requirements", idx, e.target.value)}
                        className="flex-1 px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] text-sm"
                        placeholder={`Requirement #${idx + 1}`}
                      />
                      <button
                        type="button"
                        onClick={() => removeArrayField("requirements", idx)}
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Benefits */}
              <div className="border-t border-[#282926] pt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-semibold text-white">Benefits</h4>
                  <button
                    type="button"
                    onClick={() => addArrayField("benefits")}
                    className="px-3 py-1 bg-[#282926] text-xs font-semibold rounded text-[#bcbdb9] hover:bg-[#1a1a1a] transition-all"
                  >
                    + Add
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.benefits.map((benefit, idx) => (
                    <div key={`benefit-${idx}`} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={benefit}
                        onChange={(e) => handleArrayChange("benefits", idx, e.target.value)}
                        className="flex-1 px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] text-sm"
                        placeholder={`Benefit #${idx + 1}`}
                      />
                      <button
                        type="button"
                        onClick={() => removeArrayField("benefits", idx)}
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#282926] pt-6 flex justify-between items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => handleFormChange("isActive", e.target.checked)}
                    className="w-4 h-4 rounded bg-[#1a1a1a] border border-[#282926]"
                  />
                  <span className="text-[#bcbdb9] text-sm">Published (Active Opening)</span>
                </label>
              </div>

              <div className="flex gap-3 pt-4 border-t border-[#282926]">
                <button
                  type="submit"
                  disabled={formLoading}
                  className="flex-1 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] disabled:opacity-50 transition-colors"
                >
                  {formLoading ? "Saving..." : editingJob ? "Update Position" : "Create Position"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 bg-[#282926] text-[#bcbdb9] font-semibold rounded-lg hover:bg-[#1a1a1a] transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Position"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        loading={deleteLoading}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
