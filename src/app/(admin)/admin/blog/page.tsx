"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Plus, Edit, Trash2, Search, X } from "lucide-react";
import { getAdminAuthHeaders } from "@/lib/admin/client";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ToastContainer, useToast } from "@/components/admin/Toast";

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  author?: { name?: string } | string;
  category: string;
  published: boolean;
  featured?: boolean;
  excerpt?: string;
  content?: string;
  coverImage?: string;
  tags?: string[];
  readTime?: number;
  seo?: { metaTitle?: string; metaDescription?: string; ogImage?: string };
  createdAt: string;
  publishedAt?: string | null;
}

interface CreateBlogForm {
  title: string;
  slug: string;
  author: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string;
  readTime: number;
  featured: boolean;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
}

const CATEGORIES = ["Technology", "AI & Machine Learning", "Backend Development", "Mobile Development", "Web Development", "Design"];

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<BlogPost | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { toasts, addToast, dismissToast } = useToast();

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"content" | "seo">("content");
  const [imageUploading, setImageUploading] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const editorImageInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState<CreateBlogForm>({
    title: "",
    slug: "",
    author: "Admin",
    category: "Technology",
    excerpt: "",
    content: "",
    coverImage: "",
    tags: "",
    readTime: 5,
    featured: false,
    published: false,
    seoTitle: "",
    seoDescription: "",
  });

  useEffect(() => {
    let active = true;

    const loadPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch("/api/admin/blog?limit=100", {
          headers: getAdminAuthHeaders(),
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.message || "Failed to load blog posts");
        }

        const payload = await response.json();
        if (!payload.success) {
          throw new Error(payload.message || "Failed to load blog posts");
        }

        if (active) {
          setPosts(payload.data?.items ?? []);
        }
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load blog posts");
          setPosts([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadPosts();

    return () => {
      active = false;
    };
  }, [refreshIndex]);

  const openCreateModal = () => {
    setEditingPost(null);
    setFormData({
      title: "",
      slug: "",
      author: "Admin",
      category: "Technology",
      excerpt: "",
      content: "",
      coverImage: "",
      tags: "",
      readTime: 5,
      featured: false,
      published: false,
      seoTitle: "",
      seoDescription: "",
    });
    setFormError(null);
    setActiveTab("content");
    setShowModal(true);
  };

  const openEditModal = (post: BlogPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      slug: post.slug,
      author: typeof post.author === "string" ? post.author : post.author?.name || "Admin",
      category: post.category,
      excerpt: post.excerpt || "",
      content: post.content || "",
      coverImage: post.coverImage || "",
      tags: Array.isArray(post.tags) ? post.tags.join(", ") : "",
      readTime: post.readTime || 5,
      featured: post.featured || false,
      published: post.published,
      seoTitle: post.seo?.metaTitle || "",
      seoDescription: post.seo?.metaDescription || "",
    });
    setFormError(null);
    setActiveTab("content");
    setShowModal(true);
  };

  // Set editor content when modal opens or when editing
  useEffect(() => {
    if (showModal && editorRef.current) {
      editorRef.current.innerHTML = formData.content;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showModal, editingPost]);

  const handleFormChange = (field: keyof CreateBlogForm, value: unknown) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      // Auto-generate slug from title
      if (field === "title" && !editingPost) {
        updated.slug = (value as string)
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-");
      }
      return updated;
    });
  };

  // --- Cover Image Upload ---
  const handleCoverImageUpload = async (file: File) => {
    setImageUploading(true);
    try {
      const uploadData = new FormData();
      uploadData.set("file", file);
      uploadData.set("category", "blog");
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
      setFormError("Failed to upload cover image");
    } finally {
      setImageUploading(false);
    }
  };

  // --- Rich Text Editor Commands ---
  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    syncEditorContent();
  };

  const syncEditorContent = () => {
    if (editorRef.current) {
      setFormData((prev) => ({ ...prev, content: editorRef.current?.innerHTML || "" }));
    }
  };

  const handleEditorImageInsert = async (file: File) => {
    try {
      const uploadData = new FormData();
      uploadData.set("file", file);
      uploadData.set("category", "blog");
      const response = await fetch("/api/admin/media", {
        method: "POST",
        headers: getAdminAuthHeaders(),
        body: uploadData,
      });
      if (!response.ok) throw new Error("Upload failed");
      const result = await response.json();
      const url = result.data.url;
      document.execCommand("insertHTML", false, `<img src="${url}" alt="Blog image" style="max-width:100%;height:auto;margin:8px 0;" />`);
      syncEditorContent();
    } catch {
      setFormError("Failed to upload image");
    }
  };

  const handleInsertLink = () => {
    const url = prompt("Enter URL:");
    if (url) {
      document.execCommand("createLink", false, url);
      syncEditorContent();
    }
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Sync content from editor
    if (editorRef.current) {
      formData.content = editorRef.current.innerHTML;
    }

    if (!formData.title.trim()) {
      setFormError("Title is required");
      return;
    }
    if (!formData.slug.trim()) {
      setFormError("Slug is required");
      return;
    }
    if (!formData.excerpt.trim()) {
      setFormError("Excerpt is required");
      return;
    }
    if (!formData.content.trim()) {
      setFormError("Content is required");
      return;
    }
    if (!formData.coverImage.trim()) {
      setFormError("Cover image is required");
      return;
    }

    setFormLoading(true);

    try {
      const url = editingPost ? `/api/admin/blog/${editingPost._id}` : "/api/admin/blog";
      const method = editingPost ? "PUT" : "POST";

      const payload = {
        title: formData.title,
        slug: formData.slug,
        category: formData.category,
        excerpt: formData.excerpt,
        content: formData.content,
        coverImage: formData.coverImage,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag),
        readTime: formData.readTime,
        featured: formData.featured,
        published: formData.published,
        publishedAt: formData.published ? new Date().toISOString() : null,
        seo: {
          metaTitle: formData.seoTitle || formData.title,
          metaDescription: formData.seoDescription || formData.excerpt,
          ogImage: formData.coverImage,
        },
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
        throw new Error(result.message || `Failed to ${editingPost ? "update" : "create"} blog post`);
      }

      setShowModal(false);
      setRefreshIndex((prev) => prev + 1);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "An error occurred");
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

  const filteredPosts = useMemo(
    () =>
      posts.filter((post) => {
        const query = searchTerm.toLowerCase();
        const authorName = typeof post.author === "string" ? post.author : post.author?.name || "";
        const matchesSearch =
          post.title.toLowerCase().includes(query) ||
          post.slug.toLowerCase().includes(query) ||
          authorName.toLowerCase().includes(query) ||
          post.category.toLowerCase().includes(query);
        const matchesStatus =
          statusFilter === "all" ||
          (statusFilter === "published" && post.published) ||
          (statusFilter === "draft" && !post.published);
        return matchesSearch && matchesStatus;
      }),
    [posts, searchTerm, statusFilter]
  );

  const handleDelete = (slug: string) => {
    const post = posts.find((p) => p.slug === slug);
    if (!post) return;
    setDeleteTarget(post);
  };

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      const response = await fetch(`/api/admin/blog/${deleteTarget._id}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || "Failed to delete blog post");
      }

      addToast("success", `"${deleteTarget.title}" has been deleted`);
      setDeleteTarget(null);
      setRefreshIndex((value) => value + 1);
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Failed to delete blog post");
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, addToast]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Blog Management</h2>
          <p className="text-[#999996] text-sm mt-1">Write and manage blog articles</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] transition-colors"
        >
          <Plus className="w-5 h-5" />
          New Post
        </button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-[#999996]" />
          <input
            type="text"
            placeholder="Search articles..."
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
            <div className="px-6 py-10 text-center text-[#999996]">Loading blog posts…</div>
          ) : error ? (
            <div className="px-6 py-10 text-center text-red-400">{error}</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#282926] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Title</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Author</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Category</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Status</th>
                  <th className="px-6 py-4 text-left text-[#bcbdb9] font-semibold">Published</th>
                  <th className="px-6 py-4 text-right text-[#bcbdb9] font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.length === 0 ? (
                  <tr>
                    <td className="px-6 py-10 text-center text-[#999996]" colSpan={6}>
                      No blog posts found.
                    </td>
                  </tr>
                ) : (
                  filteredPosts.map((post) => {
                    const authorName = typeof post.author === "string" ? post.author : post.author?.name || "Unknown";
                    return (
                      <tr key={post._id} className="border-b border-[#282926] hover:bg-[#1a1a1a] transition-colors">
                        <td className="px-6 py-4 text-white font-medium">{post.title}</td>
                        <td className="px-6 py-4 text-[#999996]">{authorName}</td>
                        <td className="px-6 py-4 text-[#999996]">{post.category}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              post.published ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                            }`}
                          >
                            {post.published ? "published" : "draft"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-[#999996] text-sm">
                          {post.publishedAt ? new Date(post.publishedAt).toISOString().slice(0, 10) : new Date(post.createdAt).toISOString().slice(0, 10)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEditModal(post)}
                              className="p-2 hover:bg-blue-500/10 rounded-lg text-blue-400 transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(post.slug)}
                              className="p-2 hover:bg-red-500/10 rounded-lg text-red-400 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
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
        <p className="text-[#999996] text-sm">Showing {filteredPosts.length} of {posts.length} articles</p>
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
            className="bg-[#0a0a0a] border border-[#282926] rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto admin-modal-scrollbar"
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
              .rich-editor [contenteditable] { outline: none; }
              .rich-editor [contenteditable] h1 { font-size: 2em; font-weight: bold; margin: 0.5em 0; }
              .rich-editor [contenteditable] h2 { font-size: 1.5em; font-weight: bold; margin: 0.5em 0; }
              .rich-editor [contenteditable] h3 { font-size: 1.25em; font-weight: bold; margin: 0.5em 0; }
              .rich-editor [contenteditable] blockquote { border-left: 3px solid #EB7416; padding-left: 12px; margin: 8px 0; color: #bcbdb9; }
              .rich-editor [contenteditable] pre { background: #1a1a1a; padding: 12px; border-radius: 6px; overflow-x: auto; font-family: monospace; }
              .rich-editor [contenteditable] ul { list-style: disc; padding-left: 20px; }
              .rich-editor [contenteditable] ol { list-style: decimal; padding-left: 20px; }
              .rich-editor [contenteditable] a { color: #EB7416; text-decoration: underline; }
              .rich-editor [contenteditable] img { max-width: 100%; height: auto; margin: 8px 0; border-radius: 4px; }
              .rich-editor [contenteditable] hr { border: none; border-top: 1px solid #282926; margin: 16px 0; }
            `}</style>

            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">{editingPost ? "Edit Blog Post" : "Create New Blog Post"}</h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 hover:bg-[#282926] rounded-lg transition-colors"
                disabled={formLoading}
              >
                <X className="w-5 h-5 text-[#999996]" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab("content")}
                className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                  activeTab === "content"
                    ? "bg-[#EB7416] text-black"
                    : "bg-[#1a1a1a] text-[#999996] hover:text-white"
                }`}
              >
                Content &amp; Metadata
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("seo")}
                className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                  activeTab === "seo"
                    ? "bg-[#EB7416] text-black"
                    : "bg-[#1a1a1a] text-[#999996] hover:text-white"
                }`}
              >
                SEO &amp; Social
              </button>
            </div>

            {formError && <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm">{formError}</div>}

            <form onSubmit={handleSaveBlog} className="space-y-4">
              {/* === Content & Metadata Tab === */}
              {activeTab === "content" && (
                <div className="space-y-4">
                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Title *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleFormChange("title", e.target.value)}
                      className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                      disabled={formLoading}
                      placeholder="Enter blog post title"
                    />
                  </div>

                  {/* Category & Status */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => handleFormChange("category", e.target.value)}
                        className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                        disabled={formLoading}
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Status</label>
                      <select
                        value={formData.published ? "published" : "draft"}
                        onChange={(e) => handleFormChange("published", e.target.value === "published")}
                        className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                        disabled={formLoading}
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                      </select>
                    </div>
                  </div>

                  {/* Excerpt */}
                  <div>
                    <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Excerpt * (Max 300 chars)</label>
                    <textarea
                      value={formData.excerpt}
                      onChange={(e) => {
                        if (e.target.value.length <= 300) {
                          handleFormChange("excerpt", e.target.value);
                        }
                      }}
                      className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] resize-none"
                      rows={2}
                      disabled={formLoading}
                      placeholder="Brief summary of your post"
                    />
                    <p className="mt-1 text-xs text-[#999996]">{formData.excerpt.length}/300</p>
                  </div>

                  {/* Cover Image */}
                  <div>
                    <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Cover Image *</label>
                    <div className="space-y-3">
                      {/* Upload Button */}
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
                        disabled={formLoading || imageUploading}
                        className="px-4 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-[#bcbdb9] hover:border-[#EB7416] transition-colors disabled:opacity-50"
                      >
                        {imageUploading ? "Uploading..." : "Upload Cover Image"}
                      </button>

                      {/* Image Preview */}
                      {formData.coverImage && (
                        <div className="relative w-full h-40 rounded-lg overflow-hidden border border-[#282926]">
                          <img
                            src={formData.coverImage}
                            alt="Cover preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      {/* Manual URL Input */}
                      <input
                        type="text"
                        value={formData.coverImage}
                        onChange={(e) => handleFormChange("coverImage", e.target.value)}
                        className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                        disabled={formLoading}
                        placeholder="Or paste image URL manually"
                      />
                    </div>
                  </div>

                  {/* Featured Toggle */}
                  <div className="flex items-center gap-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.featured}
                        onChange={(e) => handleFormChange("featured", e.target.checked)}
                        className="w-4 h-4 rounded"
                        disabled={formLoading}
                      />
                      <span className="text-sm text-[#bcbdb9]">Featured Post</span>
                    </label>
                  </div>

                  {/* Rich Text Content Editor */}
                  <div className="rich-editor">
                    <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Content *</label>
                    {/* Toolbar */}
                    <div className="flex flex-wrap gap-1 p-2 bg-[#1a1a1a] border border-[#282926] rounded-t-lg">
                      <button type="button" onClick={() => execCommand("bold")} className="px-2 py-1 text-xs font-bold text-[#bcbdb9] hover:bg-[#282926] rounded" title="Bold">B</button>
                      <button type="button" onClick={() => execCommand("italic")} className="px-2 py-1 text-xs italic text-[#bcbdb9] hover:bg-[#282926] rounded" title="Italic">I</button>
                      <button type="button" onClick={() => execCommand("underline")} className="px-2 py-1 text-xs underline text-[#bcbdb9] hover:bg-[#282926] rounded" title="Underline">U</button>
                      <button type="button" onClick={() => execCommand("strikeThrough")} className="px-2 py-1 text-xs line-through text-[#bcbdb9] hover:bg-[#282926] rounded" title="Strikethrough">S</button>
                      <span className="w-px h-6 bg-[#282926] mx-1 self-center" />
                      <button type="button" onClick={() => execCommand("formatBlock", "h1")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Heading 1">H1</button>
                      <button type="button" onClick={() => execCommand("formatBlock", "h2")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Heading 2">H2</button>
                      <button type="button" onClick={() => execCommand("formatBlock", "h3")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Heading 3">H3</button>
                      <span className="w-px h-6 bg-[#282926] mx-1 self-center" />
                      <button type="button" onClick={() => execCommand("insertUnorderedList")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Bullet List">• List</button>
                      <button type="button" onClick={() => execCommand("insertOrderedList")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Ordered List">1. List</button>
                      <button type="button" onClick={() => execCommand("formatBlock", "blockquote")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Blockquote">&ldquo; Quote</button>
                      <button type="button" onClick={() => execCommand("formatBlock", "pre")} className="px-2 py-1 text-xs font-mono text-[#bcbdb9] hover:bg-[#282926] rounded" title="Code Block">&lt;/&gt;</button>
                      <button type="button" onClick={() => execCommand("insertHorizontalRule")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Horizontal Rule">― HR</button>
                      <span className="w-px h-6 bg-[#282926] mx-1 self-center" />
                      <button type="button" onClick={handleInsertLink} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Insert Link">🔗</button>
                      <button
                        type="button"
                        onClick={() => editorImageInputRef.current?.click()}
                        className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded"
                        title="Insert Image"
                      >🖼️</button>
                      <input
                        ref={editorImageInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleEditorImageInsert(file);
                          e.target.value = "";
                        }}
                      />
                      <span className="w-px h-6 bg-[#282926] mx-1 self-center" />
                      <button type="button" onClick={() => execCommand("justifyLeft")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Align Left">⫷</button>
                      <button type="button" onClick={() => execCommand("justifyCenter")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Align Center">⫶</button>
                      <button type="button" onClick={() => execCommand("justifyRight")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Align Right">⫸</button>
                      <span className="w-px h-6 bg-[#282926] mx-1 self-center" />
                      <button type="button" onClick={() => execCommand("undo")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Undo">↩</button>
                      <button type="button" onClick={() => execCommand("redo")} className="px-2 py-1 text-xs text-[#bcbdb9] hover:bg-[#282926] rounded" title="Redo">↪</button>
                    </div>
                    {/* Editor Area */}
                    <div
                      ref={editorRef}
                      contentEditable
                      suppressContentEditableWarning
                      onInput={syncEditorContent}
                      onBlur={syncEditorContent}
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-t-0 border-[#282926] rounded-b-lg text-white focus:outline-none focus:border-[#EB7416] min-h-[300px] overflow-y-auto prose prose-invert max-w-none"
                      style={{ minHeight: "300px" }}
                    />
                  </div>
                </div>
              )}

              {/* === SEO & Social Tab === */}
              {activeTab === "seo" && (
                <div className="space-y-4">
                  {/* Slug */}
                  <div>
                    <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Slug (URL Path)</label>
                    <input
                      type="text"
                      value={formData.slug}
                      onChange={(e) => handleFormChange("slug", e.target.value)}
                      className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                      disabled={formLoading}
                      placeholder="auto-generated-from-title"
                    />
                    <p className="mt-1 text-xs text-[#999996]">Auto-generated from title. Edit to customize the URL path.</p>
                  </div>

                  {/* SEO Title Override */}
                  <div>
                    <label className="block text-sm font-medium text-[#bcbdb9] mb-2">SEO Title Override</label>
                    <input
                      type="text"
                      value={formData.seoTitle}
                      onChange={(e) => handleFormChange("seoTitle", e.target.value)}
                      className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                      disabled={formLoading}
                      placeholder={formData.title || "Uses post title if empty"}
                    />
                  </div>

                  {/* SEO Meta Description */}
                  <div>
                    <label className="block text-sm font-medium text-[#bcbdb9] mb-2">SEO Meta Description</label>
                    <textarea
                      value={formData.seoDescription}
                      onChange={(e) => handleFormChange("seoDescription", e.target.value)}
                      className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] resize-none"
                      rows={3}
                      disabled={formLoading}
                      placeholder="Optimized meta description for Google indexing..."
                    />
                  </div>

                  {/* Keywords / Tags */}
                  <div>
                    <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Keywords / Tags</label>
                    <input
                      type="text"
                      value={formData.tags}
                      onChange={(e) => handleFormChange("tags", e.target.value)}
                      className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                      disabled={formLoading}
                      placeholder="nextjs, typescript, react (comma-separated)"
                    />
                    <p className="mt-1 text-xs text-[#999996]">Comma-separated keywords for SEO and categorization.</p>
                  </div>

                  {/* Read Time */}
                  <div>
                    <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Read Time (minutes)</label>
                    <input
                      type="number"
                      min="1"
                      value={formData.readTime}
                      onChange={(e) => handleFormChange("readTime", Number(e.target.value) || 1)}
                      className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                      disabled={formLoading}
                    />
                  </div>
                </div>
              )}

              {/* Form Actions */}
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
                  {formLoading ? "Saving..." : editingPost ? "Update Post" : "Create Post"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Blog Post"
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
