"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Edit, Trash2, Search, X } from "lucide-react";
import { getAdminAuthHeaders } from "@/lib/admin/client";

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
  tags?: string[];
  readTime?: number;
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
  tags: string;
  featured: boolean;
  published: boolean;
}

const CATEGORIES = ["Technology", "AI & Machine Learning", "Backend Development", "Mobile Development", "Web Development", "Design"];

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState<CreateBlogForm>({
    title: "",
    slug: "",
    author: "Admin",
    category: "Technology",
    excerpt: "",
    content: "",
    tags: "",
    featured: false,
    published: false,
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
          const fallback = await fetch("/api/admin/dev-seed");
          if (fallback.ok) {
            const fp = await fallback.json();
            setPosts(fp.data?.blog?.items ?? []);
            return;
          }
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
          try {
            const fallback = await fetch("/api/admin/dev-seed");
            if (fallback.ok) {
              const fp = await fallback.json();
              setPosts(fp.data?.blog?.items ?? []);
              setError(null);
            } else {
              setError(loadError instanceof Error ? loadError.message : "Failed to load blog posts");
              setPosts([]);
            }
          } catch {
            setError(loadError instanceof Error ? loadError.message : "Failed to load blog posts");
            setPosts([]);
          }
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
      tags: "",
      featured: false,
      published: false,
    });
    setFormError(null);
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
      tags: Array.isArray(post.tags) ? post.tags.join(", ") : "",
      featured: post.featured || false,
      published: post.published,
    });
    setFormError(null);
    setShowModal(true);
  };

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

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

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

    setFormLoading(true);

    try {
      const url = editingPost ? `/api/blog/${editingPost.slug}` : "/api/blog";
      const method = editingPost ? "PUT" : "POST";

      const payload = {
        title: formData.title,
        slug: formData.slug,
        author: formData.author,
        category: formData.category,
        excerpt: formData.excerpt,
        content: formData.content,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag),
        featured: formData.featured,
        published: formData.published,
        publishedAt: formData.published ? new Date().toISOString() : null,
      };

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...getAdminAuthHeaders(),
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

  const handleDelete = async (slug: string) => {
    const confirmed = window.confirm("Delete this blog post?");
    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(`/api/blog/${slug}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.message || "Failed to delete blog post");
      }

      setRefreshIndex((value) => value + 1);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete blog post");
    }
  };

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
                              onClick={() => void handleDelete(post.slug)}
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
            className="bg-[#0a0a0a] border border-[#282926] rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto admin-modal-scrollbar"
            style={{ WebkitOverflowScrolling: "touch", overscrollBehavior: "contain" as any }}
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
              <h3 className="text-xl font-bold text-white">{editingPost ? "Edit Blog Post" : "Create New Blog Post"}</h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 hover:bg-[#282926] rounded-lg transition-colors"
                disabled={formLoading}
              >
                <X className="w-5 h-5 text-[#999996]" />
              </button>
            </div>

            {formError && <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm">{formError}</div>}

            <form onSubmit={handleSaveBlog} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleFormChange("title", e.target.value)}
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Author</label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => handleFormChange("author", e.target.value)}
                    className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                    disabled={formLoading}
                  />
                </div>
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
              </div>

              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Excerpt (Max 200 chars)</label>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => {
                    if (e.target.value.length <= 200) {
                      handleFormChange("excerpt", e.target.value);
                    }
                  }}
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] resize-none"
                  rows={2}
                  disabled={formLoading}
                  placeholder="Brief summary of your post"
                />
                <p className="mt-1 text-xs text-[#999996]">
                  {formData.excerpt.length}/200
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Content *</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => handleFormChange("content", e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] resize-none"
                  rows={6}
                  disabled={formLoading}
                  placeholder="Full content of your blog post"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => handleFormChange("tags", e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
                  disabled={formLoading}
                  placeholder="e.g., nextjs, typescript, react"
                />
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
                    checked={formData.published}
                    onChange={(e) => handleFormChange("published", e.target.checked)}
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
                  {formLoading ? "Saving..." : editingPost ? "Update Post" : "Create Post"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
