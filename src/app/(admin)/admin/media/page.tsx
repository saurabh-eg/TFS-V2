"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Plus, Trash2, Search, Image, FileText } from "lucide-react";
import { getAdminAuthHeaders } from "@/lib/admin/client";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ToastContainer, useToast } from "@/components/admin/Toast";

interface MediaFile {
  publicId: string;
  name: string;
  format: string;
  bytes: number;
  createdAt: string;
  width?: number;
  height?: number;
  folder?: string;
}

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaFile[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [folderFilter, setFolderFilter] = useState("general");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<MediaFile | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { toasts, addToast, dismissToast } = useToast();

  useEffect(() => {
    let active = true;

    const loadMedia = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`/api/admin/media?folder=${encodeURIComponent(folderFilter)}`, {
          headers: getAdminAuthHeaders(),
        });
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          throw new Error(payload.message || "Failed to load media");
        }

        if (active) {
          setMedia((payload.data?.items ?? []).map((item: MediaFile) => ({
            ...item,
            name: item.publicId.split("/").pop() || item.publicId,
          })));
        }
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load media");
          setMedia([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadMedia();

    return () => {
      active = false;
    };
  }, [folderFilter, refreshIndex]);

  const filteredMedia = useMemo(
    () =>
      media.filter((file) => {
        const query = searchTerm.toLowerCase();
        return (
          file.name.toLowerCase().includes(query) ||
          file.publicId.toLowerCase().includes(query) ||
          file.folder?.toLowerCase().includes(query) ||
          file.format.toLowerCase().includes(query)
        );
      }),
    [media, searchTerm]
  );

  const handleDelete = (publicId: string) => {
    const file = media.find((m) => m.publicId === publicId);
    if (!file) return;
    setDeleteTarget(file);
  };

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      const response = await fetch(`/api/admin/media?publicId=${encodeURIComponent(deleteTarget.publicId)}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || "Failed to delete media asset");
      }

      addToast("success", "Media asset deleted successfully");
      setDeleteTarget(null);
      setRefreshIndex((value) => value + 1);
    } catch (deleteError) {
      addToast("error", deleteError instanceof Error ? deleteError.message : "Failed to delete media asset");
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, addToast]);

  const handleUpload = async (file: File | null) => {
    if (!file) {
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.set("file", file);
      formData.set("type", folderFilter);

      const response = await fetch("/api/upload", {
        method: "POST",
        headers: getAdminAuthHeaders(),
        body: formData,
      });
      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.success) {
        throw new Error(payload?.message || "Failed to upload file");
      }

      setRefreshIndex((value) => value + 1);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Failed to upload file");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Media Library</h2>
          <p className="text-[#999996] text-sm mt-1">Manage images, videos, and documents</p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => void handleUpload(e.target.files?.[0] ?? null)}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="flex items-center gap-2 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] disabled:opacity-50 transition-colors"
        >
          <Plus className="w-5 h-5" />
          {uploading ? "Uploading..." : "Upload File"}
        </button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-[#999996]" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416]"
          />
        </div>
        <select
          value={folderFilter}
          onChange={(e) => setFolderFilter(e.target.value)}
          className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
        >
          <option value="general">General</option>
          <option value="services">Services</option>
          <option value="projects">Projects</option>
          <option value="blog">Blog</option>
          <option value="team">Team</option>
          <option value="testimonials">Testimonials</option>
        </select>
      </div>

      <div className="bg-[#0a0a0a] border border-[#282926] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="px-6 py-10 text-center text-[#999996]">Loading media…</div>
          ) : error ? (
            <div className="px-6 py-10 text-center text-red-400">{error}</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#282926] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">File Name</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Type</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Size</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Uploaded</th>
                  <th className="px-6 py-4 text-right text-[#bcbdb9] font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMedia.length === 0 ? (
                  <tr>
                    <td className="px-6 py-10 text-center text-[#999996]" colSpan={5}>
                      No media files found.
                    </td>
                  </tr>
                ) : (
                  filteredMedia.map((file) => {
                    const isImage = ["jpg", "jpeg", "png", "webp", "gif", "avif"].includes(file.format.toLowerCase());
                    return (
                      <tr key={file.publicId} className="border-b border-[#282926] hover:bg-[#1a1a1a] transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {isImage ? (
                              <Image className="w-4 h-4 text-blue-400" />
                            ) : (
                              <FileText className="w-4 h-4 text-green-400" />
                            )}
                            <span className="text-white font-medium">{file.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-[#999996] uppercase">{file.format}</td>
                        <td className="px-6 py-4 text-[#999996]">{(file.bytes / (1024 * 1024)).toFixed(1)} MB</td>
                        <td className="px-6 py-4 text-[#999996] text-sm">{new Date(file.createdAt).toISOString().slice(0, 10)}</td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDelete(file.publicId)}
                            className="p-2 hover:bg-red-500/10 rounded-lg text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-[#999996] text-sm">Showing {filteredMedia.length} of {media.length} files</p>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-[#bcbdb9] hover:border-[#EB7416] transition-colors">
            Previous
          </button>
          <button className="px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-[#bcbdb9] hover:border-[#EB7416] transition-colors">
            Next
          </button>
        </div>
      </div>

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Media"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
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
