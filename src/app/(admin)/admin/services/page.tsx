"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { Plus, Edit, Trash2, Search, X } from "lucide-react";
import { getAdminAuthHeaders } from "@/lib/admin/client";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ToastContainer, useToast } from "@/components/admin/Toast";

interface ServiceFAQ {
  question: string;
  answer: string;
}

interface Service {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description?: string;
  isActive: boolean;
  order: number;
  faqs?: ServiceFAQ[];
  createdAt: string;
}

interface CreateServiceForm {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  isActive: boolean;
  order: number;
  faqs: ServiceFAQ[];
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { toasts, addToast, dismissToast } = useToast();
  const [formData, setFormData] = useState<CreateServiceForm>({
    title: "",
    slug: "",
    shortDescription: "",
    description: "",
    isActive: true,
    order: 1,
    faqs: [],
  });

  const formatDate = (value: string | undefined) => {
    if (!value) {
      return "-";
    }

    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? "-" : parsed.toISOString().slice(0, 10);
  };

  useEffect(() => {
    let active = true;

    const loadServices = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch("/api/admin/services?limit=100", {
          headers: getAdminAuthHeaders(),
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.message || "Failed to load services");
        }

        const payload = await response.json();
        if (!payload.success) {
          throw new Error(payload.message || "Failed to load services");
        }

        if (active) {
          setServices(payload.data?.items ?? []);
        }
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load services");
          setServices([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadServices();

    return () => {
      active = false;
    };
  }, [refreshIndex]);

  const filteredServices = useMemo(
    () =>
      services.filter((service) => {
        const query = searchTerm.toLowerCase();
        const matchesSearch =
          service.title.toLowerCase().includes(query) ||
          service.slug.toLowerCase().includes(query) ||
          service.shortDescription.toLowerCase().includes(query);
        const matchesStatus =
          statusFilter === "all" ||
          (statusFilter === "published" && service.isActive) ||
          (statusFilter === "draft" && !service.isActive);
        return matchesSearch && matchesStatus;
      }),
    [searchTerm, services, statusFilter]
  );

  const handleDelete = async (slug: string) => {
    const service = services.find((s) => s.slug === slug);
    if (!service) return;
    setDeleteTarget(service);
  };

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);

    try {
      const response = await fetch(`/api/admin/services/${deleteTarget._id}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || "Failed to delete service");
      }

      addToast("success", `"${deleteTarget.title}" has been deleted successfully.`);
      setDeleteTarget(null);
      setRefreshIndex((value) => value + 1);
    } catch (deleteError) {
      addToast("error", deleteError instanceof Error ? deleteError.message : "Failed to delete service");
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, addToast]);

  const openCreateModal = () => {
    setEditingService(null);
    setFormData({
      title: "",
      slug: "",
      shortDescription: "",
      description: "",
      isActive: true,
      order: 1,
      faqs: [],
    });
    setFormError(null);
    setShowModal(true);
  };

  const openEditModal = (service: Service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      slug: service.slug,
      shortDescription: service.shortDescription,
      description: service.description || "",
      isActive: service.isActive,
      order: service.order,
      faqs: service.faqs || [],
    });
    setFormError(null);
    setShowModal(true);
  };

  const handleFormChange = (field: keyof CreateServiceForm, value: unknown) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addFAQ = () => {
    setFormData((prev) => ({
      ...prev,
      faqs: [...prev.faqs, { question: "", answer: "" }],
    }));
  };

  const removeFAQ = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== index),
    }));
  };

  const handleFAQChange = (index: number, field: "question" | "answer", value: string) => {
    setFormData((prev) => ({
      ...prev,
      faqs: prev.faqs.map((faq, i) => (i === index ? { ...faq, [field]: value } : faq)),
    }));
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormLoading(true);

    try {
      const method = editingService ? "PUT" : "POST";
      const url = editingService
        ? `/api/admin/services/${editingService._id}`
        : "/api/admin/services";

      const response = await fetch(url, {
        method,
        headers: {
          ...Object.fromEntries(getAdminAuthHeaders()),
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || "Failed to save service");
      }

      setShowModal(false);
      setRefreshIndex((value) => value + 1);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to save service");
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
          <h2 className="text-2xl font-bold text-white">Services Management</h2>
          <p className="text-[#999996] text-sm mt-1">Manage your service offerings</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Service
        </button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-[#999996]" />
          <input
            type="text"
            placeholder="Search services..."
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
            <div className="px-6 py-10 text-center text-[#999996]">Loading services…</div>
          ) : error ? (
            <div className="px-6 py-10 text-center text-red-400">{error}</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#282926] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Title</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Slug</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Status</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Order</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Created</th>
                  <th className="px-6 py-4 text-right text-[#bcbdb9] font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredServices.length === 0 ? (
                  <tr>
                    <td className="px-6 py-10 text-center text-[#999996]" colSpan={6}>
                      No services found.
                    </td>
                  </tr>
                ) : (
                  filteredServices.map((service, idx) => (
                    <tr
                      key={service._id ?? service.slug ?? `service-${idx}`}
                      className="border-b border-[#282926] hover:bg-[#1a1a1a] transition-colors"
                    >
                      <td className="px-6 py-4 text-white font-medium">
                        <div className="flex flex-col">
                          <span>{service.title}</span>
                          <span className="text-xs text-[#999996] mt-1 line-clamp-1">{service.shortDescription}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#999996]">{service.slug}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            service.isActive ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {service.isActive ? "published" : "draft"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#999996] text-sm">{service.order}</td>
                      <td className="px-6 py-4 text-[#999996] text-sm">{formatDate(service.createdAt)}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(service)}
                            className="p-2 hover:bg-blue-500/10 rounded-lg text-blue-400 transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => void handleDelete(service.slug)}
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
        <p className="text-[#999996] text-sm">Showing {filteredServices.length} of {services.length} services</p>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-[#bcbdb9] hover:border-[#EB7416] transition-colors">
            Previous
          </button>
          <button className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-[#bcbdb9] hover:border-[#EB7416] transition-colors">
            Next
          </button>
        </div>
      </div>

      {/* Create/Edit Service Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center overflow-y-auto z-50 p-4">
          <div
            className="bg-[#0a0a0a] border border-[#282926] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto admin-modal-scrollbar"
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
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-[#282926] bg-[#0a0a0a]">
              <h3 className="text-2xl font-bold text-white">
                {editingService ? "Edit Service" : "Create New Service"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 hover:bg-[#282926] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#999996]" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="p-6 space-y-6">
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
                    placeholder="Service title"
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
                    placeholder="service-slug"
                  />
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
                  placeholder="Brief service description"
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
                  placeholder="Detailed service description"
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#bcbdb9] text-sm font-medium mb-2">
                    Order <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.order}
                    onChange={(e) => handleFormChange("order", parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
                    placeholder="Display order"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer pt-6">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => handleFormChange("isActive", e.target.checked)}
                    className="w-4 h-4 rounded bg-[#1a1a1a] border border-[#282926]"
                  />
                  <span className="text-[#bcbdb9] text-sm">Published</span>
                </label>
              </div>

              {/* Service FAQs Section */}
              <div className="border-t border-[#282926] pt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-semibold text-white">Service FAQs</h4>
                  <button
                    type="button"
                    onClick={addFAQ}
                    className="px-3 py-1.5 bg-[#282926] hover:bg-[#1a1a1a] text-xs font-semibold rounded-lg text-[#bcbdb9] border border-[#282926] hover:border-[#EB7416] transition-colors"
                  >
                    + Add FAQ
                  </button>
                </div>

                {formData.faqs.length === 0 ? (
                  <p className="text-[#999996] text-sm italic">No FAQs added yet. Custom FAQs added here will display on this service&apos;s details page.</p>
                ) : (
                  <div className="space-y-4">
                    {formData.faqs.map((faq, index) => (
                      <div key={index} className="p-4 bg-[#111] border border-[#282926] rounded-xl space-y-3 relative group">
                        <button
                          type="button"
                          onClick={() => removeFAQ(index)}
                          className="absolute top-4 right-4 p-1.5 bg-red-500/10 hover:bg-red-500/25 rounded-lg text-red-400 transition-colors"
                          title="Remove FAQ"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        
                        <div>
                          <label className="block text-[#bcbdb9] text-xs font-medium mb-1">Question {index + 1}</label>
                          <input
                            type="text"
                            required
                            value={faq.question}
                            onChange={(e) => handleFAQChange(index, "question", e.target.value)}
                            className="w-full px-3 py-1.5 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] text-sm"
                            placeholder="e.g. Do you support cross-platform apps?"
                          />
                        </div>

                        <div>
                          <label className="block text-[#bcbdb9] text-xs font-medium mb-1">Answer {index + 1}</label>
                          <textarea
                            required
                            value={faq.answer}
                            onChange={(e) => handleFAQChange(index, "answer", e.target.value)}
                            className="w-full px-3 py-1.5 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] text-sm resize-none"
                            placeholder="Provide the answer..."
                            rows={2}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={formLoading}
                  className="flex-1 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] disabled:opacity-50 transition-colors"
                >
                  {formLoading ? "Saving..." : editingService ? "Update Service" : "Create Service"}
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
        title="Delete Service"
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
