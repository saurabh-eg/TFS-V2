"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Edit, Trash2, Search, X } from "lucide-react";
import { adminFetch, getAdminAuthHeaders } from "@/lib/admin/client";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ToastContainer, useToast } from "@/components/admin/Toast";

interface Project {
  _id: string;
  title: string;
  slug: string;
  client: string;
  category: string;
  featured: boolean;
  isActive: boolean;
  createdAt: string;
}

type ProjectModalMode = "create" | "edit";

interface CreateProjectForm {
  title: string;
  slug: string;
  client: string;
  category: string;
  shortDescription: string;
  description: string;
  coverImage: string;
  challenge?: string;
  solution?: string;
  results?: string;
  technologies: string[];
  liveUrl?: string;
  featured: boolean;
  isActive: boolean;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { toasts, addToast, dismissToast } = useToast();

  const [modalMode, setModalMode] = useState<ProjectModalMode>("create");
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [projectLoading, setProjectLoading] = useState(false);
  const [projectError, setProjectError] = useState<string | null>(null);
  const [formData, setFormData] = useState<CreateProjectForm>({
    title: "",
    slug: "",
    client: "",
    category: "web",
    shortDescription: "",
    description: "",
    coverImage: "",
    challenge: "",
    solution: "",
    results: "",
    technologies: [],
    liveUrl: "",
    featured: false,
    isActive: true,
  });

  const resetForm = () => {
    setFormData({
      title: "",
      slug: "",
      client: "",
      category: "web",
      shortDescription: "",
      description: "",
      coverImage: "",
      challenge: "",
      solution: "",
      results: "",
      technologies: [],
      liveUrl: "",
      featured: false,
      isActive: true,
    });
  };

  const openCreateProjectModal = () => {
    setModalMode("create");
    setEditingSlug(null);
    setProjectError(null);
    resetForm();
    setShowProjectModal(true);
  };

  const openEditProjectModal = async (project: Project) => {
    setProjectError(null);

    try {
      const response = await fetch(`/api/admin/projects/${project._id}`, {
        cache: "no-store",
        headers: getAdminAuthHeaders(),
      });
      const payload = await response.json().catch(() => null);
      const data = payload?.data ?? null;

      setModalMode("edit");
      setEditingSlug(project._id);
      setFormData({
        title: data?.title || project.title,
        slug: data?.slug || project.slug,
        client: data?.client || project.client || "",
        category: data?.category || project.category || "web",
        shortDescription: data?.shortDescription || "",
        description: data?.description || "",
        coverImage: data?.coverImage || "",
        challenge: data?.challenge || "",
        solution: data?.solution || "",
        results: data?.results || "",
        technologies: Array.isArray(data?.technologies) ? data.technologies : [],
        liveUrl: data?.liveUrl || "",
        featured: typeof data?.featured === "boolean" ? data.featured : project.featured,
        isActive: typeof data?.isActive === "boolean" ? data.isActive : project.isActive,
      });
      setShowProjectModal(true);
    } catch {
      setModalMode("edit");
      setEditingSlug(project._id);
      setFormData({
        title: project.title,
        slug: project.slug,
        client: project.client || "",
        category: project.category || "web",
        shortDescription: "",
        description: "",
        coverImage: "",
        challenge: "",
        solution: "",
        results: "",
        technologies: [],
        liveUrl: "",
        featured: project.featured,
        isActive: project.isActive,
      });
      setShowProjectModal(true);
    }
  };

  const closeProjectModal = () => {
    setShowProjectModal(false);
    setProjectError(null);
    setEditingSlug(null);
    resetForm();
  };

  useEffect(() => {
    let active = true;

    const applyProjects = (items: Project[]) => {
      if (active) {
        setProjects(items);
      }
    };

    const readItems = (payload: unknown) => {
      const data = payload as {
        data?: {
          items?: Project[];
          projects?: { items?: Project[] };
        };
      };

      return data?.data?.items ?? data?.data?.projects?.items ?? [];
    };

    const loadProjects = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await adminFetch("/api/admin/projects?limit=100", {
          headers: getAdminAuthHeaders(),
        });

        if (response.ok) {
          const payload = await response.json();
          if (payload.success) {
            applyProjects(readItems(payload));
            return;
          }
        }

        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.message || "Failed to load projects");
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load projects");
          applyProjects([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadProjects();

    return () => {
      active = false;
    };
  }, [refreshIndex]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (typeof window === "undefined") return;
    const original = document.body.style.overflow;
    if (showProjectModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = original || "";
    }

    return () => {
      document.body.style.overflow = original || "";
    };
  }, [showProjectModal]);

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const query = searchTerm.toLowerCase();
        const matchesSearch =
          project.title.toLowerCase().includes(query) ||
          project.slug.toLowerCase().includes(query) ||
          project.client.toLowerCase().includes(query) ||
          project.category.toLowerCase().includes(query);
        const matchesStatus =
          statusFilter === "all" ||
          (statusFilter === "published" && project.isActive) ||
          (statusFilter === "draft" && !project.isActive);
        return matchesSearch && matchesStatus;
      }),
    [projects, searchTerm, statusFilter]
  );

  const handleDelete = (slug: string) => {
    const project = projects.find((p) => p.slug === slug);
    if (!project) return;
    setDeleteTarget(project);
  };

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      const response = await fetch(`/api/admin/projects/${deleteTarget._id}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || "Failed to delete project");
      }

      addToast("success", `"${deleteTarget.title}" has been deleted`);
      setDeleteTarget(null);
      setRefreshIndex((value) => value + 1);
    } catch (deleteError) {
      addToast("error", deleteError instanceof Error ? deleteError.message : "Failed to delete project");
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, addToast]);

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProjectError(null);
    setProjectLoading(true);

    try {
      const isEditMode = modalMode === "edit" && Boolean(editingSlug);
      const response = await adminFetch(isEditMode ? `/api/admin/projects/${editingSlug}` : "/api/admin/projects", {
        method: isEditMode ? "PUT" : "POST",
        headers: {
          ...Object.fromEntries(getAdminAuthHeaders()),
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || "Failed to create project");
      }

      closeProjectModal();
      setRefreshIndex((value) => value + 1);
    } catch (err) {
      setProjectError(err instanceof Error ? err.message : "Failed to save project");
    } finally {
      setProjectLoading(false);
    }
  };

  const handleFormChange = (field: keyof CreateProjectForm, value: unknown) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Projects Management</h2>
          <p className="text-[#999996] text-sm mt-1">Manage your portfolio projects</p>
        </div>
        <button
          onClick={openCreateProjectModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] transition-colors"
        >
          <Plus className="w-5 h-5" />
          New Project
        </button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-[#999996]" />
          <input
            type="text"
            placeholder="Search projects..."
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
            <div className="px-6 py-10 text-center text-[#999996]">Loading projects…</div>
          ) : error ? (
            <div className="px-6 py-10 text-center text-red-400">{error}</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#282926] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Title</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Client</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Category</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Status</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Featured</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Created</th>
                  <th className="px-6 py-4 text-right text-[#bcbdb9] font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.length === 0 ? (
                  <tr>
                    <td className="px-6 py-10 text-center text-[#999996]" colSpan={7}>
                      No projects found.
                    </td>
                  </tr>
                ) : (
                  filteredProjects.map((project) => (
                    <tr key={project._id} className="border-b border-[#282926] hover:bg-[#1a1a1a] transition-colors">
                      <td className="px-6 py-4 text-white font-medium">{project.title}</td>
                      <td className="px-6 py-4 text-[#999996]">{project.client || "-"}</td>
                      <td className="px-6 py-4 text-[#999996]">{project.category}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            project.isActive ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {project.isActive ? "published" : "draft"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#999996]">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${project.featured ? "bg-purple-500/20 text-purple-300" : "bg-[#1a1a1a] text-[#999996]"}`}>
                          {project.featured ? "featured" : "standard"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#999996] text-sm">{new Date(project.createdAt).toISOString().slice(0, 10)}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditProjectModal(project)}
                            className="p-2 hover:bg-blue-500/10 rounded-lg text-blue-400 transition-colors"
                            title="Edit project"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(project.slug)}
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
        <p className="text-[#999996] text-sm">Showing {filteredProjects.length} of {projects.length} projects</p>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-[#bcbdb9] hover:border-[#EB7416] transition-colors">
            Previous
          </button>
          <button className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-[#bcbdb9] hover:border-[#EB7416] transition-colors">
            Next
          </button>
        </div>
      </div>

      {/* Create Project Modal */}
      {showProjectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center overflow-y-auto z-50 p-4">
          <div
            className="bg-[#0a0a0a] border border-[#282926] rounded-xl p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto admin-modal-scrollbar"
            style={{ WebkitOverflowScrolling: "touch", overscrollBehavior: "contain" }}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
          >
            <style>{`
              .admin-modal-scrollbar::-webkit-scrollbar { width: 12px; }
              .admin-modal-scrollbar::-webkit-scrollbar-track { background: transparent; }
              .admin-modal-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.06); border-radius: 8px; }
              .admin-modal-scrollbar { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.06) transparent; }
            `}</style>
          <div className="bg-[#0a0a0a] border border-[#282926] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-[#282926] bg-[#0a0a0a]">
              <h3 className="text-2xl font-bold text-white">
                {modalMode === "edit" ? "Edit Project" : "Create New Project"}
              </h3>
              <button
                onClick={closeProjectModal}
                className="p-1 hover:bg-[#282926] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#999996]" />
              </button>
            </div>

            <form onSubmit={handleProjectSubmit} className="p-6 space-y-6">
              {projectError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                  {projectError}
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
                      // Auto-generate slug from title
                      const slug = e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-+|-+$/g, "");
                      handleFormChange("slug", slug);
                    }}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                    placeholder="Project title"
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
                    placeholder="project-slug"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Client</label>
                  <input
                    type="text"
                    value={formData.client}
                    onChange={(e) => handleFormChange("client", e.target.value)}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                    placeholder="Client name"
                  />
                </div>

                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Category <span className="text-red-400">*</span>
                  </label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => handleFormChange("category", e.target.value)}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                  >
                    <option value="web">Web Development</option>
                    <option value="mobile">Mobile Development</option>
                    <option value="ai">AI & Machine Learning</option>
                    <option value="cloud">Cloud Solutions</option>
                    <option value="design">UI/UX Design</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                  Short Description <span className="text-red-400">*</span>
                </label>
                <textarea
                  required
                  maxLength={200}
                  value={formData.shortDescription}
                  onChange={(e) => handleFormChange("shortDescription", e.target.value)}
                  className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] resize-none"
                  placeholder="Brief project description"
                  rows={2}
                />
                <p className="text-xs text-[#999996] mt-1">
                  {formData.shortDescription.length}/200
                </p>
              </div>

              <div>
                <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                  Description <span className="text-red-400">*</span>
                </label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => handleFormChange("description", e.target.value)}
                  className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] resize-none"
                  placeholder="Detailed project description"
                  rows={4}
                />
              </div>

              <div>
                <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                  Cover Image URL <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.coverImage}
                  onChange={(e) => handleFormChange("coverImage", e.target.value)}
                  className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                  placeholder="/images/projects/project-1.webp"
                />
              </div>

              <div>
                <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                  Technologies
                </label>
                <input
                  type="text"
                  value={formData.technologies.join(", ")}
                  onChange={(e) =>
                    handleFormChange(
                      "technologies",
                      e.target.value.split(",").map((t) => t.trim())
                    )
                  }
                  className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                  placeholder="React, Node.js, MongoDB (comma-separated)"
                />
              </div>

              <div>
                <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                  Live URL
                </label>
                <input
                  type="url"
                  value={formData.liveUrl || ""}
                  onChange={(e) => handleFormChange("liveUrl", e.target.value)}
                  className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                  placeholder="https://example.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => handleFormChange("featured", e.target.checked)}
                    className="w-4 h-4 rounded bg-[#1a1a1a] border border-[#282926]"
                  />
                  <span className="text-[#bcbdb9] text-sm">Featured</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => handleFormChange("isActive", e.target.checked)}
                    className="w-4 h-4 rounded bg-[#1a1a1a] border border-[#282926]"
                  />
                  <span className="text-[#bcbdb9] text-sm">Published</span>
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={projectLoading}
                  className="flex-1 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] disabled:opacity-50 transition-colors"
                >
                  {projectLoading ? "Saving..." : modalMode === "edit" ? "Update Project" : "Create Project"}
                </button>
                <button
                  type="button"
                  onClick={closeProjectModal}
                  className="flex-1 px-4 py-2 bg-[#282926] text-[#bcbdb9] font-semibold rounded-lg hover:bg-[#1a1a1a] transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Project"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        loading={deleteLoading}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
