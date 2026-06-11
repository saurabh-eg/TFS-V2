"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Edit, Trash2, Search, X, HelpCircle } from "lucide-react";
import { getAdminAuthHeaders } from "@/lib/admin/client";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ToastContainer, useToast } from "@/components/admin/Toast";

interface FAQItem {
  _id: string;
  question: string;
  answer: string;
  order: number;
  isActive: boolean;
  createdAt: string;
}

interface FAQForm {
  question: string;
  answer: string;
  order: number;
  isActive: boolean;
}

export default function AdminFAQsPage() {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<FAQItem | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { toasts, addToast, dismissToast } = useToast();

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingFAQ, setEditingFAQ] = useState<FAQItem | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState<FAQForm>({
    question: "",
    answer: "",
    order: 1,
    isActive: true,
  });

  useEffect(() => {
    let active = true;

    const loadFAQs = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch("/api/admin/faqs?limit=100", {
          headers: getAdminAuthHeaders(),
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.message || "Failed to load FAQs");
        }

        const payload = await response.json();
        if (!payload.success) {
          throw new Error(payload.message || "Failed to load FAQs");
        }

        if (active) {
          setFaqs(payload.data?.items ?? []);
        }
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load FAQs");
          setFaqs([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadFAQs();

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
    setEditingFAQ(null);
    setFormData({
      question: "",
      answer: "",
      order: faqs.length + 1,
      isActive: true,
    });
    setFormError(null);
    setShowModal(true);
  };

  const openEditModal = (faq: FAQItem) => {
    setEditingFAQ(faq);
    setFormData({
      question: faq.question,
      answer: faq.answer,
      order: faq.order || 1,
      isActive: faq.isActive,
    });
    setFormError(null);
    setShowModal(true);
  };

  const handleFormChange = (field: keyof FAQForm, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveFAQ = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.question.trim()) {
      setFormError("Question is required");
      return;
    }
    if (!formData.answer.trim()) {
      setFormError("Answer is required");
      return;
    }

    setFormLoading(true);

    try {
      const url = editingFAQ ? `/api/admin/faqs/${editingFAQ._id}` : "/api/admin/faqs";
      const method = editingFAQ ? "PUT" : "POST";

      const payload = {
        question: formData.question,
        answer: formData.answer,
        order: formData.order,
        isActive: formData.isActive,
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
        throw new Error(result.message || `Failed to ${editingFAQ ? "update" : "create"} FAQ`);
      }

      setShowModal(false);
      setRefreshIndex((prev) => prev + 1);
      addToast("success", `FAQ successfully ${editingFAQ ? "updated" : "created"}`);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setFormLoading(false);
    }
  };

  const filteredFAQs = useMemo(
    () =>
      faqs.filter((faq) => {
        const query = searchTerm.toLowerCase();
        const matchesSearch =
          faq.question.toLowerCase().includes(query) ||
          faq.answer.toLowerCase().includes(query);
        const matchesStatus =
          statusFilter === "all" ||
          (statusFilter === "published" && faq.isActive) ||
          (statusFilter === "draft" && !faq.isActive);
        return matchesSearch && matchesStatus;
      }),
    [searchTerm, faqs, statusFilter]
  );

  const handleDelete = (id: string) => {
    const faq = faqs.find((f) => f._id === id);
    if (!faq) return;
    setDeleteTarget(faq);
  };

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      const response = await fetch(`/api/admin/faqs/${deleteTarget._id}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || "Failed to delete FAQ");
      }

      addToast("success", "FAQ has been deleted successfully");
      setDeleteTarget(null);
      setRefreshIndex((value) => value + 1);
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Failed to delete FAQ");
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, addToast]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">FAQ Management</h2>
          <p className="text-[#999996] text-sm mt-1">Manage home page frequently asked questions</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add FAQ
        </button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-[#999996]" />
          <input
            type="text"
            placeholder="Search FAQs by question or answer..."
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
            <div className="px-6 py-10 text-center text-[#999996]">Loading FAQs…</div>
          ) : error ? (
            <div className="px-6 py-10 text-center text-red-400">{error}</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#282926] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Question</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold w-20">Order</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold w-32">Status</th>
                  <th className="px-6 py-4 text-right text-[#bcbdb9] font-semibold w-32">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredFAQs.length === 0 ? (
                  <tr>
                    <td className="px-6 py-10 text-center text-[#999996]" colSpan={4}>
                      No FAQs found.
                    </td>
                  </tr>
                ) : (
                  filteredFAQs.map((faq) => (
                    <tr key={faq._id} className="border-b border-[#282926] hover:bg-[#1a1a1a] transition-colors">
                      <td className="px-6 py-4 text-white font-medium max-w-lg truncate">{faq.question}</td>
                      <td className="px-6 py-4 text-[#999996]">{faq.order}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            faq.isActive
                              ? "bg-green-500/20 text-green-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {faq.isActive ? "published" : "draft"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(faq)}
                            className="p-2 hover:bg-blue-500/10 rounded-lg text-blue-400 transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(faq._id)}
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
              <h3 className="text-xl font-bold text-white">{editingFAQ ? "Edit FAQ" : "Add New FAQ"}</h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 hover:bg-[#282926] rounded-lg transition-colors"
                disabled={formLoading}
              >
                <X className="w-5 h-5 text-[#999996]" />
              </button>
            </div>

            {formError && <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm">{formError}</div>}

            <form onSubmit={handleSaveFAQ} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Question *</label>
                <input
                  type="text"
                  value={formData.question}
                  onChange={(e) => handleFormChange("question", e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                  placeholder="e.g., What services do you offer?"
                  disabled={formLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Answer *</label>
                <textarea
                  value={formData.answer}
                  onChange={(e) => handleFormChange("answer", e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] resize-none"
                  rows={6}
                  placeholder="Provide a detailed answer here..."
                  disabled={formLoading}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Display Order</label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => handleFormChange("order", parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    disabled={formLoading}
                    min="1"
                  />
                </div>
                <div className="flex items-end pb-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isActive}
                      onChange={(e) => handleFormChange("isActive", e.target.checked)}
                      className="w-4 h-4 rounded text-[#EB7416] focus:ring-[#EB7416] bg-[#0a0a0a] border-[#282926]"
                      disabled={formLoading}
                    />
                    <span className="text-sm text-[#bcbdb9]">Published</span>
                  </label>
                </div>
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
                  {formLoading ? "Saving..." : editingFAQ ? "Update FAQ" : "Add FAQ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete FAQ"
        message={`Are you sure you want to delete this FAQ? This action cannot be undone.`}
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
