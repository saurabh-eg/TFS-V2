"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Edit, Trash2, Search, Star, X } from "lucide-react";
import { getAdminAuthHeaders } from "@/lib/admin/client";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ToastContainer, useToast } from "@/components/admin/Toast";

interface Testimonial {
  _id: string;
  clientName: string;
  clientRole: string;
  company: string;
  content?: string;
  rating: number;
  image?: string;
  videoUrl?: string;
  featured: boolean;
  isActive: boolean;
  order?: number;
  createdAt: string;
}

interface CreateTestimonialForm {
  clientName: string;
  clientRole: string;
  company: string;
  content: string;
  rating: number;
  image: string;
  videoUrl: string;
  featured: boolean;
  isActive: boolean;
  order: number;
}

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { toasts, addToast, dismissToast } = useToast();

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState<CreateTestimonialForm>({
    clientName: "",
    clientRole: "",
    company: "",
    content: "",
    rating: 5,
    image: "",
    videoUrl: "",
    featured: false,
    isActive: true,
    order: 1,
  });

  useEffect(() => {
    let active = true;

    const loadTestimonials = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch("/api/admin/testimonials?limit=100", {
          headers: getAdminAuthHeaders(),
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.message || "Failed to load testimonials");
        }

        const payload = await response.json();
        if (!payload.success) {
          throw new Error(payload.message || "Failed to load testimonials");
        }

        if (active) {
          setTestimonials(payload.data?.items ?? []);
        }
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load testimonials");
          setTestimonials([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadTestimonials();

    return () => {
      active = false;
    };
  }, [refreshIndex]);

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

  const openCreateModal = () => {
    setEditingTestimonial(null);
    setFormData({
      clientName: "",
      clientRole: "",
      company: "",
      content: "",
      rating: 5,
      image: "",
      videoUrl: "",
      featured: false,
      isActive: true,
      order: 1,
    });
    setFormError(null);
    setShowModal(true);
  };

  const openEditModal = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial);
    setFormData({
      clientName: testimonial.clientName,
      clientRole: testimonial.clientRole,
      company: testimonial.company,
      content: testimonial.content || "",
      rating: testimonial.rating,
      image: testimonial.image || "",
      videoUrl: testimonial.videoUrl || "",
      featured: testimonial.featured,
      isActive: testimonial.isActive,
      order: testimonial.order || 1,
    });
    setFormError(null);
    setShowModal(true);
  };

  const handleImageUpload = async (file: File) => {
    const uploadData = new FormData();
    uploadData.set("file", file);
    uploadData.set("category", "testimonials");

    const response = await fetch("/api/admin/media", {
      method: "POST",
      headers: getAdminAuthHeaders(),
      body: uploadData,
    });

    if (!response.ok) throw new Error("Upload failed");
    const result = await response.json();
    return result.data.url;
  };

  const handleFormChange = (field: keyof CreateTestimonialForm, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.clientName.trim()) {
      setFormError("Client name is required");
      return;
    }
    if (!formData.clientRole.trim()) {
      setFormError("Client role is required");
      return;
    }
    if (!formData.company.trim()) {
      setFormError("Company is required");
      return;
    }
    if (!formData.content.trim()) {
      setFormError("Testimonial content is required");
      return;
    }

    setFormLoading(true);

    try {
      const url = editingTestimonial ? `/api/admin/testimonials/${editingTestimonial._id}` : "/api/admin/testimonials";
      const method = editingTestimonial ? "PUT" : "POST";

      const payload = {
        clientName: formData.clientName,
        clientRole: formData.clientRole,
        company: formData.company,
        content: formData.content,
        rating: formData.rating,
        image: formData.image,
        videoUrl: formData.videoUrl,
        featured: formData.featured,
        isActive: formData.isActive,
        order: formData.order,
      };

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...Object.fromEntries(getAdminAuthHeaders()),
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || `Failed to ${editingTestimonial ? "update" : "create"} testimonial`);
      }

      setShowModal(false);
      setRefreshIndex((prev) => prev + 1);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setFormLoading(false);
    }
  };

  const filteredTestimonials = useMemo(
    () =>
      testimonials.filter((testimonial) => {
        const query = searchTerm.toLowerCase();
        const matchesSearch =
          testimonial.clientName.toLowerCase().includes(query) ||
          testimonial.clientRole.toLowerCase().includes(query) ||
          testimonial.company.toLowerCase().includes(query);
        const matchesStatus =
          statusFilter === "all" ||
          (statusFilter === "published" && testimonial.isActive) ||
          (statusFilter === "draft" && !testimonial.isActive);
        return matchesSearch && matchesStatus;
      }),
    [searchTerm, testimonials, statusFilter]
  );

  const handleDelete = (id: string) => {
    const testimonial = testimonials.find((t) => t._id === id);
    if (!testimonial) return;
    setDeleteTarget(testimonial);
  };

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      const response = await fetch(`/api/admin/testimonials/${deleteTarget._id}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || "Failed to delete testimonial");
      }

      addToast("success", `"${deleteTarget.clientName}" has been deleted`);
      setDeleteTarget(null);
      setRefreshIndex((value) => value + 1);
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Failed to delete testimonial");
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, addToast]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Testimonials Management</h2>
          <p className="text-[#999996] text-sm mt-1">Manage client testimonials and reviews</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Testimonial
        </button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-[#999996]" />
          <input
            type="text"
            placeholder="Search by name..."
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
            <div className="px-6 py-10 text-center text-[#999996]">Loading testimonials…</div>
          ) : error ? (
            <div className="px-6 py-10 text-center text-red-400">{error}</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#282926] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Name</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Position</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Company</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Rating</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Status</th>
                  <th className="px-6 py-4 text-right text-[#bcbdb9] font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTestimonials.length === 0 ? (
                  <tr>
                    <td className="px-6 py-10 text-center text-[#999996]" colSpan={6}>
                      No testimonials found.
                    </td>
                  </tr>
                ) : (
                  filteredTestimonials.map((testimonial) => (
                    <tr key={testimonial._id} className="border-b border-[#282926] hover:bg-[#1a1a1a] transition-colors">
                      <td className="px-6 py-4 text-white font-medium">{testimonial.clientName}</td>
                      <td className="px-6 py-4 text-[#999996]">{testimonial.clientRole || "-"}</td>
                      <td className="px-6 py-4 text-[#999996]">{testimonial.company || "-"}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-[#EB7416] text-[#EB7416]" />
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            testimonial.isActive
                              ? "bg-green-500/20 text-green-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {testimonial.isActive ? "published" : "draft"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(testimonial)}
                            className="p-2 hover:bg-blue-500/10 rounded-lg text-blue-400 transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(testimonial._id)}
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
        <p className="text-[#999996] text-sm">Showing {filteredTestimonials.length} of {testimonials.length} testimonials</p>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-[#bcbdb9] hover:border-[#EB7416] transition-colors">
            Previous
          </button>
          <button className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-[#bcbdb9] hover:border-[#EB7416] transition-colors">
            Next
          </button>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center overflow-y-auto z-50 p-4">
          <div
            className="bg-[#0a0a0a] border border-[#282926] rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto admin-modal-scrollbar"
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
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">{editingTestimonial ? "Edit Testimonial" : "Add New Testimonial"}</h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 hover:bg-[#282926] rounded-lg transition-colors"
                disabled={formLoading}
              >
                <X className="w-5 h-5 text-[#999996]" />
              </button>
            </div>

            {formError && <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm">{formError}</div>}

            <form onSubmit={handleSaveTestimonial} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Client Name *</label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => handleFormChange("clientName", e.target.value)}
                    className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    disabled={formLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Role *</label>
                  <input
                    type="text"
                    value={formData.clientRole}
                    onChange={(e) => handleFormChange("clientRole", e.target.value)}
                    className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    disabled={formLoading}
                    placeholder="e.g., CEO, Manager"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Company *</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => handleFormChange("company", e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                  disabled={formLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Testimonial *</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => handleFormChange("content", e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] resize-none"
                  rows={4}
                  disabled={formLoading}
                  placeholder="Client's testimonial message"
                />
              </div>

              {/* Cover Image/Client Photo */}
              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Cover Image / Client Photo</label>
                <div className="space-y-3">
                  {formData.image && (
                    <div className="flex items-center gap-3">
                      <img
                        src={formData.image}
                        alt="Preview"
                        className="w-16 h-16 rounded-lg object-cover border border-[#282926]"
                      />
                      <span className="text-xs text-[#999996] truncate flex-1">{formData.image}</span>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <label className="px-4 py-2 bg-[#282926] text-[#bcbdb9] rounded-lg hover:bg-[#383835] transition-colors cursor-pointer text-sm">
                      Upload Image
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={formLoading}
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            setFormLoading(true);
                            const url = await handleImageUpload(file);
                            handleFormChange("image", url);
                          } catch {
                            setFormError("Image upload failed. Please try again.");
                          } finally {
                            setFormLoading(false);
                          }
                        }}
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => handleFormChange("image", e.target.value)}
                    className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] text-sm"
                    disabled={formLoading}
                    placeholder="Or enter image/thumbnail URL manually"
                  />
                </div>
              </div>

              {/* Video URL (Optional) */}
              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Video URL (Optional)</label>
                <input
                  type="text"
                  value={formData.videoUrl}
                  onChange={(e) => handleFormChange("videoUrl", e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                  disabled={formLoading}
                  placeholder="e.g., https://youtube.com/watch?v=... or .mp4 link"
                />
                <p className="mt-1 text-xs text-[#999996]">Pasting a YouTube/Vimeo link or direct video file URL enables video testimonial layout.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Rating</label>
                  <select
                    value={formData.rating}
                    onChange={(e) => handleFormChange("rating", parseInt(e.target.value))}
                    className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    disabled={formLoading}
                  >
                    {[1, 2, 3, 4, 5].map((r) => (
                      <option key={r} value={r}>
                        {r} Star{r !== 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Order</label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => handleFormChange("order", parseInt(e.target.value))}
                    className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    disabled={formLoading}
                    min="1"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => handleFormChange("featured", e.target.checked)}
                    className="w-4 h-4 rounded"
                    disabled={formLoading}
                  />
                  <span className="text-sm text-[#bcbdb9]">Featured</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => handleFormChange("isActive", e.target.checked)}
                    className="w-4 h-4 rounded"
                    disabled={formLoading}
                  />
                  <span className="text-sm text-[#bcbdb9]">Published</span>
                </label>
              </div>

              <div className="flex gap-3 pt-4 border-t border-[#282926]">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 bg-[#282926] text-white rounded-lg hover:bg-[#383835] transition-colors disabled:opacity-50"
                  disabled={formLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] transition-colors disabled:opacity-50"
                  disabled={formLoading}
                >
                  {formLoading ? "Saving..." : editingTestimonial ? "Update Testimonial" : "Add Testimonial"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Testimonial"
        message={`Are you sure you want to delete "${deleteTarget?.clientName}"? This action cannot be undone.`}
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
