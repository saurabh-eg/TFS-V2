"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { Search, Trash2, X, Eye, FileDown, ExternalLink, Download, FileText, Loader2 } from "lucide-react";
import { getAdminAuthHeaders } from "@/lib/admin/client";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ToastContainer, useToast } from "@/components/admin/Toast";

interface JobRef {
  _id: string;
  title: string;
  department: string;
  location: string;
}

interface Application {
  _id: string;
  jobId: JobRef | null;
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  resumeUrl: string;
  resumePublicId: string;
  coverLetter: string;
  status: "applied" | "reviewing" | "interviewing" | "rejected" | "hired";
  createdAt: string;
}

interface JobOption {
  _id: string;
  title: string;
}

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [jobs, setJobs] = useState<JobOption[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [jobFilter, setJobFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);
  
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [resumeLoading, setResumeLoading] = useState(false);
  const [resumeType, setResumeType] = useState<"pdf" | "other" | null>(null);
  const [resumeBlobUrl, setResumeBlobUrl] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Application | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { toasts, addToast, dismissToast } = useToast();

  /** Build the admin-proxied resume URL so we control headers */
  const buildProxyUrl = (rawUrl: string) => {
    if (!rawUrl) return "";
    const params = new URLSearchParams({
      url: rawUrl,
      filename: "resume",
    });
    return `/api/admin/careers/applications/resume-proxy?${params.toString()}`;
  };

  /** Revoke any existing blob URL to free memory */
  const revokeBlobUrl = () => {
    setResumeBlobUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  };

  /** Open details modal, fetch resume as blob (with auth headers), create blob: URL for iframe */
  const handleViewApplication = async (app: Application) => {
    revokeBlobUrl();
    setSelectedApp(app);
    setResumeType(null);
    if (!app.resumeUrl) return;

    setResumeLoading(true);
    try {
      const proxyUrl = buildProxyUrl(app.resumeUrl);
      // Use fetch() so we can attach the Authorization header — iframe src cannot do this
      const res = await fetch(proxyUrl, {
        headers: getAdminAuthHeaders(),
      });
      if (!res.ok) throw new Error("Failed to load resume");
      const ct = res.headers.get("content-type") ?? "application/octet-stream";
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      setResumeBlobUrl(blobUrl);
      setResumeType(ct.includes("pdf") ? "pdf" : "other");
    } catch {
      setResumeType("other");
      addToast("error", "Could not load resume. Try the download button.");
    } finally {
      setResumeLoading(false);
    }
  };

  const formatDate = (value: string | undefined) => {
    if (!value) return "-";
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? "-" : parsed.toLocaleString();
  };

  // 1. Load Applications and Jobs (for filter dropdown)
  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Load applications
        const appRes = await fetch("/api/admin/careers/applications?limit=200", {
          headers: getAdminAuthHeaders(),
        });
        if (!appRes.ok) throw new Error("Failed to load applications");
        const appData = await appRes.json();
        if (!appData.success) throw new Error(appData.message || "Failed to load applications");

        // Load jobs
        const jobRes = await fetch("/api/admin/careers?limit=200", {
          headers: getAdminAuthHeaders(),
        });
        if (jobRes.ok) {
          const jobData = await jobRes.json();
          if (jobData.success) {
            setJobs(jobData.data?.items ?? []);
          }
        }

        if (active) {
          setApplications(appData.data?.items ?? []);
        }
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load data");
          setApplications([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadData();

    return () => {
      active = false;
    };
  }, [refreshIndex]);

  // 2. Filter Applications
  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      const query = searchTerm.toLowerCase();
      const matchesSearch =
        app.name.toLowerCase().includes(query) ||
        app.email.toLowerCase().includes(query) ||
        app.phone.toLowerCase().includes(query);
      
      const matchesStatus = statusFilter === "all" || app.status === statusFilter;
      const matchesJob = jobFilter === "all" || app.jobId?._id === jobFilter;

      return matchesSearch && matchesStatus && matchesJob;
    });
  }, [applications, searchTerm, statusFilter, jobFilter]);

  // 3. Update Application Status
  const handleStatusChange = async (appId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/careers/applications/${appId}`, {
        method: "PUT",
        headers: {
          ...Object.fromEntries(getAdminAuthHeaders()),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || "Failed to update status");
      }

      addToast("success", "Application status updated successfully.");
      
      // Update local state directly to prevent a full reload layout shift
      setApplications((prev) =>
        prev.map((app) => (app._id === appId ? { ...app, status: newStatus as Application["status"] } : app))
      );
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Failed to update status");
    }
  };

  // 4. Delete Application
  const handleDelete = (app: Application) => {
    setDeleteTarget(app);
  };

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);

    try {
      const response = await fetch(`/api/admin/careers/applications/${deleteTarget._id}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || "Failed to delete application");
      }

      addToast("success", `Application of "${deleteTarget.name}" deleted successfully.`);
      setDeleteTarget(null);
      setRefreshIndex((value) => value + 1);
    } catch (deleteError) {
      addToast("error", deleteError instanceof Error ? deleteError.message : "Failed to delete application");
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, addToast]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Job Applications</h2>
        <p className="text-[#999996] text-sm mt-1">Review candidates who applied to your job postings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Search */}
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-[#999996]" />
          <input
            type="text"
            placeholder="Search candidate name, email, phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
          />
        </div>

        {/* Filter by Job */}
        <select
          value={jobFilter}
          onChange={(e) => setJobFilter(e.target.value)}
          className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
        >
          <option value="all">All Jobs</option>
          {jobs.map((job) => (
            <option key={job._id} value={job._id}>
              {job.title}
            </option>
          ))}
        </select>

        {/* Filter by Status */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
        >
          <option value="all">All Status</option>
          <option value="applied">Applied (New)</option>
          <option value="reviewing">Reviewing</option>
          <option value="interviewing">Interviewing</option>
          <option value="hired">Hired</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="bg-[#0a0a0a] border border-[#282926] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="px-6 py-10 text-center text-[#999996]">Loading applications…</div>
          ) : error ? (
            <div className="px-6 py-10 text-center text-red-400">{error}</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#282926] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Candidate</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Position</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Applied Date</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Status</th>
                  <th className="px-6 py-4 text-right text-[#bcbdb9] font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.length === 0 ? (
                  <tr>
                    <td className="px-6 py-10 text-center text-[#999996]" colSpan={5}>
                      No job applications found.
                    </td>
                  </tr>
                ) : (
                  filteredApps.map((app) => (
                    <tr
                      key={app._id}
                      className="border-b border-[#282926] hover:bg-[#1a1a1a] transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex flex-col text-white">
                          <span className="font-semibold">{app.name}</span>
                          <span className="text-xs text-[#999996] mt-0.5"><a href={`mailto:${app.email}`} className="hover:underline">{app.email}</a></span>
                          <span className="text-xs text-[#999996]">{app.phone || "No phone"}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-white">
                        {app.jobId ? (
                          <div className="flex flex-col">
                            <span className="font-medium">{app.jobId.title}</span>
                            <span className="text-xs text-[#999996] mt-0.5">{app.jobId.department} · {app.jobId.location}</span>
                          </div>
                        ) : (
                          <span className="text-red-400 italic text-sm">Deleted Position</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-[#999996] text-sm">{formatDate(app.createdAt)}</td>
                      <td className="px-6 py-4">
                        <select
                          value={app.status}
                          onChange={(e) => handleStatusChange(app._id, e.target.value)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold focus:outline-none border border-transparent ${
                            app.status === "applied" ? "bg-blue-500/10 text-blue-400 focus:border-blue-400" :
                            app.status === "reviewing" ? "bg-purple-500/10 text-purple-400 focus:border-purple-400" :
                            app.status === "interviewing" ? "bg-yellow-500/10 text-yellow-400 focus:border-yellow-400" :
                            app.status === "hired" ? "bg-green-500/10 text-green-400 focus:border-green-400" :
                            "bg-red-500/10 text-red-400 focus:border-red-400"
                          }`}
                        >
                          <option value="applied" className="bg-[#0a0a0a] text-blue-400">Applied</option>
                          <option value="reviewing" className="bg-[#0a0a0a] text-purple-400">Reviewing</option>
                          <option value="interviewing" className="bg-[#0a0a0a] text-yellow-400">Interviewing</option>
                          <option value="hired" className="bg-[#0a0a0a] text-green-400">Hired</option>
                          <option value="rejected" className="bg-[#0a0a0a] text-red-400">Rejected</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleViewApplication(app)}
                            className="p-2 hover:bg-blue-500/10 rounded-lg text-blue-400 transition-colors"
                            title="View Application Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          
                          <a
                            href={buildProxyUrl(app.resumeUrl)}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 hover:bg-green-500/10 rounded-lg text-green-400 transition-colors flex items-center justify-center"
                            title="View/Download CV"
                          >
                            <FileDown className="w-4 h-4" />
                          </a>

                          {app.linkedin && (
                            <a
                              href={app.linkedin}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2 hover:bg-purple-500/10 rounded-lg text-purple-400 transition-colors flex items-center justify-center"
                              title="View LinkedIn/Portfolio"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}

                          <button
                            onClick={() => handleDelete(app)}
                            className="p-2 hover:bg-red-500/10 rounded-lg text-red-400 transition-colors"
                            title="Delete Application"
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
        <p className="text-[#999996] text-sm">Showing {filteredApps.length} of {applications.length} candidates</p>
      </div>

      {/* Cover Letter / Details Modal */}
      {selectedApp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center overflow-y-auto z-50 p-4">
          <div className="bg-[#0a0a0a] border border-[#282926] rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-[#282926]">
              <h3 className="text-xl font-bold text-white">Application Details</h3>
              <button
                onClick={() => { setSelectedApp(null); setResumeType(null); revokeBlobUrl(); }}
                className="p-1 hover:bg-[#282926] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#999996]" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-[#bcbdb9] text-xs font-semibold uppercase tracking-wider mb-2">Candidate Info</h4>
                <div className="bg-[#111] p-4 rounded-lg space-y-2 border border-[#282926]">
                  <p className="text-white text-sm font-semibold">{selectedApp.name}</p>
                  <p className="text-xs text-[#999996]">Email: <a href={`mailto:${selectedApp.email}`} className="text-gold hover:underline">{selectedApp.email}</a></p>
                  <p className="text-xs text-[#999996]">Phone: {selectedApp.phone || "N/A"}</p>
                  {selectedApp.linkedin && (
                    <p className="text-xs text-[#999996]">LinkedIn/Portfolio: <a href={selectedApp.linkedin} target="_blank" rel="noreferrer" className="text-gold hover:underline flex items-center gap-1 inline-flex">{selectedApp.linkedin} <ExternalLink className="w-3 h-3" /></a></p>
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-[#bcbdb9] text-xs font-semibold uppercase tracking-wider mb-2">Cover Letter & Notes</h4>
                <div className="bg-[#111] p-4 rounded-lg border border-[#282926] max-h-60 overflow-y-auto text-sm text-[#bcbdb9] leading-relaxed whitespace-pre-wrap">
                  {selectedApp.coverLetter || "No cover letter provided by the candidate."}
                </div>
              </div>

              {/* Resume Viewer Section */}
              {selectedApp.resumeUrl && (
                <div>
                  <h4 className="text-[#bcbdb9] text-xs font-semibold uppercase tracking-wider mb-2">Resume / CV</h4>
                  {resumeLoading ? (
                    <div className="flex items-center justify-center gap-2 bg-[#111] border border-[#282926] rounded-lg p-6 text-[#999996]">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span className="text-sm">Loading resume…</span>
                    </div>
                  ) : resumeType === "pdf" ? (
                    <div className="rounded-lg overflow-hidden border border-[#282926] bg-[#111]">
                      <iframe
                        src={resumeBlobUrl ?? ""}
                        className="w-full"
                        style={{ height: "480px" }}
                        title="Resume PDF"
                      />
                      <div className="flex gap-2 p-3 border-t border-[#282926]">
                        <a
                          href={resumeBlobUrl ?? "#"}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-[#EB7416] hover:bg-[#FF8C2E] text-black font-semibold rounded-lg text-sm transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" /> Open in New Tab
                        </a>
                        <a
                          href={resumeBlobUrl ?? "#"}
                          download={`${selectedApp.name.replace(/\s+/g, "_")}_resume.pdf`}
                          className="flex items-center gap-2 px-4 py-2 bg-[#282926] hover:bg-[#1a1a1a] text-[#bcbdb9] font-semibold rounded-lg text-sm transition-colors"
                        >
                          <Download className="w-4 h-4" /> Download PDF
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#111] border border-[#282926] rounded-lg p-5 flex flex-col items-center gap-4">
                      <FileText className="w-12 h-12 text-[#EB7416] opacity-80" />
                      <p className="text-[#bcbdb9] text-sm text-center">
                        The resume is not a PDF — click below to download and open it.
                      </p>
                      <div className="flex gap-3">
                        <a
                          href={resumeBlobUrl ?? "#"}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-[#EB7416] hover:bg-[#FF8C2E] text-black font-semibold rounded-lg text-sm transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" /> Open in New Tab
                        </a>
                        <a
                          href={resumeBlobUrl ?? "#"}
                          download={`${selectedApp.name.replace(/\s+/g, "_")}_resume`}
                          className="flex items-center gap-2 px-4 py-2 bg-[#282926] hover:bg-[#1a1a1a] text-[#bcbdb9] font-semibold rounded-lg text-sm transition-colors"
                        >
                          <Download className="w-4 h-4" /> Download File
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-3 pt-2 border-t border-[#282926]">
                <button
                  onClick={() => { setSelectedApp(null); setResumeType(null); revokeBlobUrl(); }}
                  className="flex-1 px-4 py-2 bg-[#282926] text-[#bcbdb9] font-semibold rounded-lg hover:bg-[#1a1a1a] transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Application Modal */}
      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Application"
        message={`Are you sure you want to delete the job application of "${deleteTarget?.name}"? This action cannot be undone.`}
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
