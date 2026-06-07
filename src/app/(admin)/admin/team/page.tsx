"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { Plus, Edit, Trash2, Search, X } from "lucide-react";
import { getAdminAuthHeaders } from "@/lib/admin/client";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ToastContainer, useToast } from "@/components/admin/Toast";

interface TeamMember {
  _id: string;
  name: string;
  slug: string;
  position: string;
  bio?: string;
  email?: string;
  image?: string;
  phone?: string;
  social?: {
    twitter: string;
    linkedin: string;
    github: string;
    portfolio: string;
  };
  isActive: boolean;
  order?: number;
  createdAt: string;
}

interface CreateTeamForm {
  name: string;
  slug: string;
  position: string;
  bio: string;
  email: string;
  phone: string;
  image: string;
  isActive: boolean;
  order: number;
  social: {
    twitter: string;
    linkedin: string;
    github: string;
    portfolio: string;
  };
}

export default function AdminTeamPage() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Confirm delete modal state
  const [deleteTarget, setDeleteTarget] = useState<TeamMember | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { toasts, addToast, dismissToast } = useToast();

  const [formData, setFormData] = useState<CreateTeamForm>({
    name: "",
    slug: "",
    position: "",
    bio: "",
    email: "",
    phone: "",
    image: "",
    isActive: true,
    order: 1,
    social: {
      twitter: "",
      linkedin: "",
      github: "",
      portfolio: "",
    },
  });

  useEffect(() => {
    let active = true;

    const loadTeam = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch("/api/admin/team?limit=100", {
          headers: getAdminAuthHeaders(),
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.message || "Failed to load team members");
        }

        const payload = await response.json();
        if (!payload.success) {
          throw new Error(payload.message || "Failed to load team members");
        }

        if (active) {
          setTeam(payload.data?.items ?? []);
        }
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load team members");
          setTeam([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadTeam();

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
    setEditingMember(null);
    setFormData({
      name: "",
      slug: "",
      position: "",
      bio: "",
      email: "",
      phone: "",
      image: "",
      isActive: true,
      order: 1,
      social: {
        twitter: "",
        linkedin: "",
        github: "",
        portfolio: "",
      },
    });
    setFormError(null);
    setShowModal(true);
  };

  const openEditModal = (member: TeamMember) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      slug: member.slug,
      position: member.position,
      bio: member.bio || "",
      email: member.email || "",
      phone: member.phone || "",
      image: member.image || "",
      isActive: member.isActive,
      order: member.order || 1,
      social: {
        twitter: member.social?.twitter || "",
        linkedin: member.social?.linkedin || "",
        github: member.social?.github || "",
        portfolio: member.social?.portfolio || "",
      },
    });
    setFormError(null);
    setShowModal(true);
  };

  const handleFormChange = (field: keyof CreateTeamForm, value: unknown) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      // Auto-generate slug from name
      if (field === "name" && !editingMember) {
        updated.slug = (value as string)
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-");
      }
      return updated;
    });
  };

  const handleSocialChange = (field: keyof CreateTeamForm["social"], value: string) => {
    setFormData((prev) => ({
      ...prev,
      social: { ...prev.social, [field]: value },
    }));
  };

  const handleImageUpload = async (file: File) => {
    const uploadData = new FormData();
    uploadData.set("file", file);
    uploadData.set("category", "team");

    const response = await fetch("/api/admin/media", {
      method: "POST",
      headers: getAdminAuthHeaders(),
      body: uploadData,
    });

    if (!response.ok) throw new Error("Upload failed");
    const result = await response.json();
    return result.data.url;
  };

  const handleSaveTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.name.trim()) {
      setFormError("Name is required");
      return;
    }
    if (!formData.slug.trim()) {
      setFormError("Slug is required");
      return;
    }
    if (!formData.position.trim()) {
      setFormError("Position is required");
      return;
    }

    setFormLoading(true);

    try {
      const url = editingMember ? `/api/admin/team/${editingMember._id}` : "/api/admin/team";
      const method = editingMember ? "PUT" : "POST";

      const payload = {
        name: formData.name,
        slug: formData.slug,
        position: formData.position,
        bio: formData.bio,
        email: formData.email,
        phone: formData.phone,
        image: formData.image,
        isActive: formData.isActive,
        order: formData.order,
        social: formData.social,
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
        throw new Error(result.message || `Failed to ${editingMember ? "update" : "create"} team member`);
      }

      setShowModal(false);
      setRefreshIndex((prev) => prev + 1);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setFormLoading(false);
    }
  };

  const filteredTeam = useMemo(
    () =>
      team.filter((member) => {
        const query = searchTerm.toLowerCase();
        const matchesSearch =
          member.name.toLowerCase().includes(query) ||
          member.position.toLowerCase().includes(query) ||
          (member.bio && member.bio.toLowerCase().includes(query));
        const matchesStatus =
          statusFilter === "all" ||
          (statusFilter === "active" && member.isActive) ||
          (statusFilter === "inactive" && !member.isActive);
        return matchesSearch && matchesStatus;
      }),
    [searchTerm, team, statusFilter]
  );

  const handleDelete = async (slug: string) => {
    const member = team.find((m) => m.slug === slug);
    if (!member) return;
    setDeleteTarget(member);
  };

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);

    try {
      const response = await fetch(`/api/admin/team/${deleteTarget._id}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || "Failed to delete team member");
      }

      addToast("success", `"${deleteTarget.name}" has been deleted successfully.`);
      setDeleteTarget(null);
      setRefreshIndex((value) => value + 1);
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Failed to delete team member");
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, addToast]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Team Management</h2>
          <p className="text-[#999996] text-sm mt-1">Manage team members and profiles</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Member
        </button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-[#999996]" />
          <input
            type="text"
            placeholder="Search team members..."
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
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="bg-[#0a0a0a] border border-[#282926] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="px-6 py-10 text-center text-[#999996]">Loading team members…</div>
          ) : error ? (
            <div className="px-6 py-10 text-center text-red-400">{error}</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#282926] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Name</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Position</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Email</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Status</th>
                  <th className="px-6 py-4 text-right text-[#bcbdb9] font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeam.length === 0 ? (
                  <tr>
                    <td className="px-6 py-10 text-center text-[#999996]" colSpan={5}>
                      No team members found.
                    </td>
                  </tr>
                ) : (
                  filteredTeam.map((member) => (
                    <tr key={member._id} className="border-b border-[#282926] hover:bg-[#1a1a1a] transition-colors">
                      <td className="px-6 py-4 text-white font-medium">{member.name}</td>
                      <td className="px-6 py-4 text-[#999996]">{member.position || "-"}</td>
                      <td className="px-6 py-4 text-[#999996] text-sm">{member.email || "-"}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            member.isActive
                              ? "bg-green-500/20 text-green-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {member.isActive ? "active" : "inactive"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(member)}
                            className="p-2 hover:bg-blue-500/10 rounded-lg text-blue-400 transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => void handleDelete(member.slug)}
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
        <p className="text-[#999996] text-sm">Showing {filteredTeam.length} of {team.length} members</p>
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
              <h3 className="text-xl font-bold text-white">{editingMember ? "Edit Team Member" : "Add Team Member"}</h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 hover:bg-[#282926] rounded-lg transition-colors"
                disabled={formLoading}
              >
                <X className="w-5 h-5 text-[#999996]" />
              </button>
            </div>

            {formError && <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm">{formError}</div>}

            <form onSubmit={handleSaveTeam} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleFormChange("name", e.target.value)}
                    className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    disabled={formLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Slug *</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => handleFormChange("slug", e.target.value)}
                    className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    disabled={formLoading}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Position *</label>
                <input
                  type="text"
                  value={formData.position}
                  onChange={(e) => handleFormChange("position", e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                  disabled={formLoading}
                  placeholder="e.g., Senior Developer"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => handleFormChange("bio", e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] resize-none"
                  rows={3}
                  disabled={formLoading}
                  placeholder="Short bio about the team member"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleFormChange("email", e.target.value)}
                    className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    disabled={formLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleFormChange("phone", e.target.value)}
                    className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    disabled={formLoading}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Image</label>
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
                    placeholder="Or enter image URL manually"
                  />
                </div>
              </div>

              {/* Social Links Section */}
              <div className="border-t border-[#282926] pt-4">
                <label className="block text-sm font-medium text-[#bcbdb9] mb-3">Social Links</label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#999996] mb-1">LinkedIn URL</label>
                    <input
                      type="text"
                      value={formData.social.linkedin}
                      onChange={(e) => handleSocialChange("linkedin", e.target.value)}
                      className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] text-sm"
                      disabled={formLoading}
                      placeholder="https://linkedin.com/in/..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#999996] mb-1">GitHub URL</label>
                    <input
                      type="text"
                      value={formData.social.github}
                      onChange={(e) => handleSocialChange("github", e.target.value)}
                      className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] text-sm"
                      disabled={formLoading}
                      placeholder="https://github.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#999996] mb-1">Twitter/X URL</label>
                    <input
                      type="text"
                      value={formData.social.twitter}
                      onChange={(e) => handleSocialChange("twitter", e.target.value)}
                      className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] text-sm"
                      disabled={formLoading}
                      placeholder="https://x.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#999996] mb-1">Portfolio URL</label>
                    <input
                      type="text"
                      value={formData.social.portfolio}
                      onChange={(e) => handleSocialChange("portfolio", e.target.value)}
                      className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] text-sm"
                      disabled={formLoading}
                      placeholder="https://portfolio.dev"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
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
                <label className="flex items-center gap-2 cursor-pointer pt-7">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => handleFormChange("isActive", e.target.checked)}
                    className="w-4 h-4 rounded"
                    disabled={formLoading}
                  />
                  <span className="text-sm text-[#bcbdb9]">Active</span>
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
                  {formLoading ? "Saving..." : editingMember ? "Update Member" : "Add Member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Team Member"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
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
