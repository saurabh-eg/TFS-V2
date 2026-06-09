"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Plus, Edit, Trash2, Search, X, Upload, Image as ImageIcon } from "lucide-react";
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
  year: string;
  duration: string;
  shortDescription: string;
  description: string;
  coverImage: string;
  challenge: string;
  solution: string;
  results: string;
  technologies: string[];
  features: string[];
  resultsMetrics: Array<{metric: string; label: string}>;
  gallery: string[];
  testimonialQuote: string;
  testimonialAuthor: string;
  testimonialRole: string;
  liveUrl: string;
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
  const [imageUploading, setImageUploading] = useState(false);
  const coverInputRef = useRef<HTMLInputElement>(null);

  // Tag input state
  const [techInput, setTechInput] = useState("");
  const [featureInput, setFeatureInput] = useState("");

  // Impact & Outcomes state
  const [metricInput, setMetricInput] = useState("");
  const [metricLabelInput, setMetricLabelInput] = useState("");

  // Gallery state
  const [galleryUploading, setGalleryUploading] = useState(false);
  const [galleryUrlInput, setGalleryUrlInput] = useState("");
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<CreateProjectForm>({
    title: "",
    slug: "",
    client: "",
    category: "web",
    year: "",
    duration: "",
    shortDescription: "",
    description: "",
    coverImage: "",
    challenge: "",
    solution: "",
    results: "",
    technologies: [],
    features: [],
    resultsMetrics: [],
    gallery: [],
    testimonialQuote: "",
    testimonialAuthor: "",
    testimonialRole: "",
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
      year: "",
      duration: "",
      shortDescription: "",
      description: "",
      coverImage: "",
      challenge: "",
      solution: "",
      results: "",
      technologies: [],
      features: [],
      resultsMetrics: [],
      gallery: [],
      testimonialQuote: "",
      testimonialAuthor: "",
      testimonialRole: "",
      liveUrl: "",
      featured: false,
      isActive: true,
    });
    setTechInput("");
    setFeatureInput("");
    setMetricInput("");
    setMetricLabelInput("");
    setGalleryUrlInput("");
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
        year: data?.year || "",
        duration: data?.duration || "",
        shortDescription: data?.shortDescription || "",
        description: data?.description || "",
        coverImage: data?.coverImage || "",
        challenge: data?.challenge || "",
        solution: data?.solution || "",
        results: data?.results || "",
        technologies: Array.isArray(data?.technologies)
          ? data.technologies
          : typeof data?.technologies === "string"
            ? data.technologies.split(",").map((t: string) => t.trim()).filter(Boolean)
            : [],
        features: Array.isArray(data?.details?.features) ? data.details.features : [],
        resultsMetrics: Array.isArray(data?.details?.resultsMetrics) ? data.details.resultsMetrics : [],
        gallery: Array.isArray(data?.details?.gallery) ? data.details.gallery : data?.images || [],
        testimonialQuote: data?.details?.testimonial?.quote || "",
        testimonialAuthor: data?.details?.testimonial?.author || "",
        testimonialRole: data?.details?.testimonial?.role || "",
        liveUrl: data?.liveUrl || "",
        featured: typeof data?.featured === "boolean" ? data.featured : project.featured,
        isActive: typeof data?.isActive === "boolean" ? data.isActive : project.isActive,
      });
      setTechInput("");
      setFeatureInput("");
      setMetricInput("");
      setMetricLabelInput("");
      setGalleryUrlInput("");
      setShowProjectModal(true);
    } catch {
      setModalMode("edit");
      setEditingSlug(project._id);
      setFormData({
        title: project.title,
        slug: project.slug,
        client: project.client || "",
        category: project.category || "web",
        year: "",
        duration: "",
        shortDescription: "",
        description: "",
        coverImage: "",
        challenge: "",
        solution: "",
        results: "",
        technologies: [],
        features: [],
        resultsMetrics: [],
        gallery: [],
        testimonialQuote: "",
        testimonialAuthor: "",
        testimonialRole: "",
        liveUrl: "",
        featured: project.featured,
        isActive: project.isActive,
      });
      setTechInput("");
      setFeatureInput("");
      setMetricInput("");
      setMetricLabelInput("");
      setGalleryUrlInput("");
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

      // Ensure technologies is always a proper array
      const technologies =
        typeof formData.technologies === "string"
          ? (formData.technologies as unknown as string).split(",").map((t) => t.trim()).filter((t) => t)
          : formData.technologies;

      const payload = {
        title: formData.title,
        slug: formData.slug,
        client: formData.client,
        category: formData.category,
        year: formData.year,
        duration: formData.duration,
        shortDescription: formData.shortDescription,
        description: formData.description,
        coverImage: formData.coverImage,
        technologies,
        liveUrl: formData.liveUrl,
        featured: formData.featured,
        isActive: formData.isActive,
        challenge: formData.challenge,
        solution: formData.solution,
        results: formData.results,
        details: {
          features: formData.features,
          testimonial: {
            quote: formData.testimonialQuote,
            author: formData.testimonialAuthor,
            role: formData.testimonialRole,
          },
          gallery: formData.gallery,
          resultsMetrics: formData.resultsMetrics,
        },
      };

      const response = await adminFetch(isEditMode ? `/api/admin/projects/${editingSlug}` : "/api/admin/projects", {
        method: isEditMode ? "PUT" : "POST",
        headers: {
          ...Object.fromEntries(getAdminAuthHeaders()),
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to create project");
      }

      closeProjectModal();
      setRefreshIndex((value) => value + 1);
      addToast("success", modalMode === "edit" ? "Project updated successfully" : "Project created successfully");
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

  // --- Cover Image Upload ---
  const handleCoverImageUpload = async (file: File) => {
    setImageUploading(true);
    try {
      const uploadData = new FormData();
      uploadData.set("file", file);
      uploadData.set("category", "projects");
      const response = await fetch("/api/admin/media", {
        method: "POST",
        headers: getAdminAuthHeaders(),
        body: uploadData,
      });
      if (!response.ok) throw new Error("Upload failed");
      const result = await response.json();
      const url = result.data.url;
      handleFormChange("coverImage", url);
    } catch {
      setProjectError("Failed to upload cover image");
    } finally {
      setImageUploading(false);
    }
  };

  // --- Technology Tag Handlers ---
  const addTechnology = (value: string) => {
    const tech = value.trim();
    if (tech && !formData.technologies.includes(tech)) {
      handleFormChange("technologies", [...formData.technologies, tech]);
    }
    setTechInput("");
  };

  const removeTechnology = (index: number) => {
    handleFormChange("technologies", formData.technologies.filter((_, i) => i !== index));
  };

  const handleTechKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTechnology(techInput);
    }
  };

  // --- Feature Handlers ---
  const addFeature = () => {
    const feature = featureInput.trim();
    if (feature && !formData.features.includes(feature)) {
      handleFormChange("features", [...formData.features, feature]);
    }
    setFeatureInput("");
  };

  const removeFeature = (index: number) => {
    handleFormChange("features", formData.features.filter((_, i) => i !== index));
  };

  const handleFeatureKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addFeature();
    }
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

      {/* Create/Edit Project Modal */}
      {showProjectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center overflow-y-auto z-50 p-4">
          <div
            className="bg-[#0a0a0a] border border-[#282926] rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto admin-modal-scrollbar"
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

            {/* Header */}
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-[#282926] bg-[#0a0a0a] z-10">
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

            <form onSubmit={handleProjectSubmit} className="p-6 space-y-8">
              {projectError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                  {projectError}
                </div>
              )}

              {/* Section 1: Basic Info */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white border-b border-[#282926] pb-2">Basic Info</h4>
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
                        if (modalMode === "create") {
                          const slug = e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/^-+|-+$/g, "");
                          handleFormChange("slug", slug);
                        }
                      }}
                      className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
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
                      className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                      placeholder="project-slug"
                    />
                  </div>

                  <div>
                    <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Client</label>
                    <input
                      type="text"
                      value={formData.client}
                      onChange={(e) => handleFormChange("client", e.target.value)}
                      className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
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
                      className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    >
                      <option value="web">Web Development</option>
                      <option value="mobile">Mobile Development</option>
                      <option value="ai">AI &amp; Machine Learning</option>
                      <option value="cloud">Cloud Solutions</option>
                      <option value="design">UI/UX Design</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Year</label>
                    <input
                      type="text"
                      value={formData.year}
                      onChange={(e) => handleFormChange("year", e.target.value)}
                      className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                      placeholder="2024"
                    />
                  </div>

                  <div>
                    <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Duration</label>
                    <input
                      type="text"
                      value={formData.duration}
                      onChange={(e) => handleFormChange("duration", e.target.value)}
                      className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                      placeholder="3 months"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Description */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white border-b border-[#282926] pb-2">Description</h4>
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Short Description <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    required
                    maxLength={200}
                    value={formData.shortDescription}
                    onChange={(e) => handleFormChange("shortDescription", e.target.value)}
                    className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] resize-none"
                    placeholder="Brief project description (max 200 characters)"
                    rows={2}
                  />
                  <p className="text-xs text-[#999996] mt-1 text-right">
                    {formData.shortDescription.length}/200
                  </p>
                </div>

                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Full Description <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => handleFormChange("description", e.target.value)}
                    className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] resize-none"
                    placeholder="Detailed project description"
                    rows={5}
                  />
                </div>
              </div>

              {/* Section 3: Cover Image */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white border-b border-[#282926] pb-2">Cover Image</h4>

                {/* Upload button */}
                <div className="flex items-center gap-3">
                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleCoverImageUpload(file);
                      e.target.value = "";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => coverInputRef.current?.click()}
                    disabled={imageUploading}
                    className="flex items-center gap-2 px-4 py-2 bg-[#282926] text-[#bcbdb9] font-medium rounded-lg hover:bg-[#333] disabled:opacity-50 transition-colors"
                  >
                    {imageUploading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#bcbdb9] border-t-transparent rounded-full animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        Upload Cover Image
                      </>
                    )}
                  </button>
                  <span className="text-xs text-[#999996]">or enter URL below</span>
                </div>

                {/* Image preview */}
                {formData.coverImage && (
                  <div className="relative w-full max-w-md rounded-lg overflow-hidden border border-[#282926]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={formData.coverImage}
                      alt="Cover preview"
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => handleFormChange("coverImage", "")}
                      className="absolute top-2 right-2 p-1 bg-black/70 rounded-full hover:bg-black transition-colors"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </div>
                )}

                {!formData.coverImage && (
                  <div className="w-full max-w-md h-32 border border-dashed border-[#282926] rounded-lg flex flex-col items-center justify-center text-[#999996]">
                    <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                    <span className="text-sm">No cover image selected</span>
                  </div>
                )}

                {/* Manual URL input */}
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Image URL
                  </label>
                  <input
                    type="text"
                    value={formData.coverImage}
                    onChange={(e) => handleFormChange("coverImage", e.target.value)}
                    className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                    placeholder="/images/projects/project-cover.webp"
                  />
                </div>
              </div>

              {/* Section 4: Project Details */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white border-b border-[#282926] pb-2">Project Details</h4>

                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Challenge</label>
                  <textarea
                    value={formData.challenge}
                    onChange={(e) => handleFormChange("challenge", e.target.value)}
                    className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] resize-none"
                    placeholder="What problem was solved?"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Solution</label>
                  <textarea
                    value={formData.solution}
                    onChange={(e) => handleFormChange("solution", e.target.value)}
                    className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] resize-none"
                    placeholder="How was it solved?"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Results</label>
                  <textarea
                    value={formData.results}
                    onChange={(e) => handleFormChange("results", e.target.value)}
                    className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] resize-none"
                    placeholder="What were the impact/outcomes?"
                    rows={3}
                  />
                </div>
              </div>

              {/* Section 5: Technologies (Tag Input) */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white border-b border-[#282926] pb-2">Technologies</h4>
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Add Technologies <span className="text-xs text-[#999996] font-normal">(Press Enter or comma to add)</span>
                  </label>
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={handleTechKeyDown}
                    onBlur={() => { if (techInput.trim()) addTechnology(techInput); }}
                    className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                    placeholder="Type a technology and press Enter..."
                  />
                  {formData.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {formData.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#EB7416]/10 border border-[#EB7416]/30 text-[#EB7416] rounded-full text-sm font-medium"
                        >
                          {tech}
                          <button
                            type="button"
                            onClick={() => removeTechnology(index)}
                            className="hover:text-white transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Section 6: Key Features */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white border-b border-[#282926] pb-2">Key Features</h4>
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Add Features</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={featureInput}
                      onChange={(e) => setFeatureInput(e.target.value)}
                      onKeyDown={handleFeatureKeyDown}
                      className="flex-1 px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                      placeholder="Type a feature and press Enter or click Add..."
                    />
                    <button
                      type="button"
                      onClick={addFeature}
                      disabled={!featureInput.trim()}
                      className="px-4 py-2 bg-[#282926] text-[#bcbdb9] font-medium rounded-lg hover:bg-[#333] disabled:opacity-50 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                  {formData.features.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {formData.features.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-center justify-between gap-3 px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg"
                        >
                          <span className="text-[#bcbdb9] text-sm">{feature}</span>
                          <button
                            type="button"
                            onClick={() => removeFeature(index)}
                            className="p-1 hover:bg-red-500/10 rounded text-red-400 transition-colors shrink-0"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Section 7: Impact & Outcomes */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white border-b border-[#282926] pb-2">Impact &amp; Outcomes</h4>
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Add Metric</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={metricInput}
                      onChange={(e) => setMetricInput(e.target.value)}
                      className="flex-1 px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                      placeholder="Metric (e.g., 100K+)"
                    />
                    <input
                      type="text"
                      value={metricLabelInput}
                      onChange={(e) => setMetricLabelInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          if (metricInput.trim() && metricLabelInput.trim()) {
                            handleFormChange("resultsMetrics", [
                              ...formData.resultsMetrics,
                              { metric: metricInput.trim(), label: metricLabelInput.trim() },
                            ]);
                            setMetricInput("");
                            setMetricLabelInput("");
                          }
                        }
                      }}
                      className="flex-1 px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                      placeholder="Label (e.g., Active Users)"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (metricInput.trim() && metricLabelInput.trim()) {
                          handleFormChange("resultsMetrics", [
                            ...formData.resultsMetrics,
                            { metric: metricInput.trim(), label: metricLabelInput.trim() },
                          ]);
                          setMetricInput("");
                          setMetricLabelInput("");
                        }
                      }}
                      disabled={!metricInput.trim() || !metricLabelInput.trim()}
                      className="px-4 py-2 bg-[#282926] text-[#bcbdb9] font-medium rounded-lg hover:bg-[#333] disabled:opacity-50 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                  {formData.resultsMetrics.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {formData.resultsMetrics.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-center justify-between gap-3 px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg"
                        >
                          <span className="text-white font-semibold text-sm">{item.metric}</span>
                          <span className="text-[#999996] text-sm flex-1">{item.label}</span>
                          <button
                            type="button"
                            onClick={() =>
                              handleFormChange(
                                "resultsMetrics",
                                formData.resultsMetrics.filter((_, i) => i !== index)
                              )
                            }
                            className="p-1 hover:bg-red-500/10 rounded text-red-400 transition-colors shrink-0"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Section 8: Project Gallery */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white border-b border-[#282926] pb-2">Project Gallery</h4>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <input
                      ref={galleryInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setGalleryUploading(true);
                        try {
                          const uploadData = new FormData();
                          uploadData.set("file", file);
                          uploadData.set("category", "projects");
                          const response = await fetch("/api/admin/media", {
                            method: "POST",
                            headers: getAdminAuthHeaders(),
                            body: uploadData,
                          });
                          if (!response.ok) throw new Error("Upload failed");
                          const result = await response.json();
                          const url = result.data.url;
                          handleFormChange("gallery", [...formData.gallery, url]);
                        } catch {
                          setProjectError("Failed to upload gallery image");
                        } finally {
                          setGalleryUploading(false);
                        }
                        e.target.value = "";
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => galleryInputRef.current?.click()}
                      disabled={galleryUploading}
                      className="flex items-center gap-2 px-4 py-2 bg-[#282926] text-[#bcbdb9] font-medium rounded-lg hover:bg-[#333] disabled:opacity-50 transition-colors"
                    >
                      {galleryUploading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-[#bcbdb9] border-t-transparent rounded-full animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4" />
                          Upload Gallery Image
                        </>
                      )}
                    </button>
                    <span className="text-xs text-[#999996]">or add URL below</span>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={galleryUrlInput}
                      onChange={(e) => setGalleryUrlInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          if (galleryUrlInput.trim()) {
                            handleFormChange("gallery", [...formData.gallery, galleryUrlInput.trim()]);
                            setGalleryUrlInput("");
                          }
                        }
                      }}
                      className="flex-1 px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                      placeholder="Image URL..."
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (galleryUrlInput.trim()) {
                          handleFormChange("gallery", [...formData.gallery, galleryUrlInput.trim()]);
                          setGalleryUrlInput("");
                        }
                      }}
                      disabled={!galleryUrlInput.trim()}
                      className="px-4 py-2 bg-[#282926] text-[#bcbdb9] font-medium rounded-lg hover:bg-[#333] disabled:opacity-50 transition-colors"
                    >
                      Add
                    </button>
                  </div>

                  {formData.gallery.length > 0 && (
                    <div className="grid grid-cols-3 gap-3 mt-3">
                      {formData.gallery.map((url, index) => (
                        <div key={index} className="relative aspect-square rounded-lg overflow-hidden border border-[#282926] group">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={url}
                            alt={`Gallery ${index + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = "none";
                            }}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleFormChange("gallery", formData.gallery.filter((_, i) => i !== index))
                            }
                            className="absolute top-1 right-1 p-1 bg-black/70 rounded-full hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <X className="w-3.5 h-3.5 text-white" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Section 9: Client Testimonial */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white border-b border-[#282926] pb-2">Client Testimonial</h4>
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Quote</label>
                  <textarea
                    value={formData.testimonialQuote}
                    onChange={(e) => handleFormChange("testimonialQuote", e.target.value)}
                    className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] resize-none"
                    placeholder="Client testimonial quote..."
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Author Name</label>
                    <input
                      type="text"
                      value={formData.testimonialAuthor}
                      onChange={(e) => handleFormChange("testimonialAuthor", e.target.value)}
                      className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Author Role</label>
                    <input
                      type="text"
                      value={formData.testimonialRole}
                      onChange={(e) => handleFormChange("testimonialRole", e.target.value)}
                      className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                      placeholder="CEO, Company Name"
                    />
                  </div>
                </div>
              </div>

              {/* Section 10: Links & Settings */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white border-b border-[#282926] pb-2">Links &amp; Settings</h4>
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">Live URL</label>
                  <input
                    type="url"
                    value={formData.liveUrl}
                    onChange={(e) => handleFormChange("liveUrl", e.target.value)}
                    className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                    placeholder="https://example.com"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-[#282926] hover:border-[#EB7416]/50 transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.featured}
                      onChange={(e) => handleFormChange("featured", e.target.checked)}
                      className="w-4 h-4 rounded bg-[#0a0a0a] border border-[#282926] accent-[#EB7416]"
                    />
                    <div>
                      <span className="text-[#bcbdb9] text-sm font-medium">Featured</span>
                      <p className="text-xs text-[#999996]">Show in featured section</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-[#282926] hover:border-[#EB7416]/50 transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.isActive}
                      onChange={(e) => handleFormChange("isActive", e.target.checked)}
                      className="w-4 h-4 rounded bg-[#0a0a0a] border border-[#282926] accent-[#EB7416]"
                    />
                    <div>
                      <span className="text-[#bcbdb9] text-sm font-medium">Published</span>
                      <p className="text-xs text-[#999996]">Visible on the website</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Submit buttons */}
              <div className="flex gap-3 pt-4 border-t border-[#282926]">
                <button
                  type="submit"
                  disabled={projectLoading}
                  className="flex-1 px-4 py-3 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] disabled:opacity-50 transition-colors"
                >
                  {projectLoading ? "Saving..." : modalMode === "edit" ? "Update Project" : "Create Project"}
                </button>
                <button
                  type="button"
                  onClick={closeProjectModal}
                  className="flex-1 px-4 py-3 bg-[#282926] text-[#bcbdb9] font-semibold rounded-lg hover:bg-[#1a1a1a] transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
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
