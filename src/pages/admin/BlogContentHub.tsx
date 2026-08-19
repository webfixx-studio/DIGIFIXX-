import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} from '../../lib/api';
import type { BlogPost } from '../../types';
import {
  FileText,
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
  CheckCircle2,
  X,
  Sparkles,
  Clock,
  User,
  Tag,
} from 'lucide-react';

export const BlogContentHub: React.FC = () => {
  const { blogPosts, token, setBlogPosts, showToast, setCurrentPage } = useApp();

  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Architecture',
    excerpt: '',
    content: '',
    cover_image_url: '',
    author_name: 'DIGIFIXX Architecture Lead',
    author_role: 'Senior Systems Architect',
    read_time: '4 min read',
    tags_raw: 'Architecture, Cloud, Edge, React',
    is_published: true,
  });

  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleOpenModal = (post?: BlogPost) => {
    if (post) {
      setEditingPost(post);
      setFormData({
        title: post.title,
        slug: post.slug,
        category: post.category,
        excerpt: post.excerpt,
        content: post.content,
        cover_image_url: post.cover_image_url,
        author_name: post.author_name,
        author_role: post.author_role,
        read_time: post.read_time,
        tags_raw: post.tags.join(', '),
        is_published: post.is_published,
      });
    } else {
      setEditingPost(null);
      setFormData({
        title: '',
        slug: '',
        category: 'Architecture',
        excerpt: '',
        content: '## Technical Overview\n\nEnter deep architectural breakdown here...\n\n### Key Principles\n\n1. Zero-latency edge compute\n2. Sub-second asset delivery\n3. Resilient database schemas',
        cover_image_url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
        author_name: 'DIGIFIXX Engineering Core',
        author_role: 'Principal Architect',
        read_time: '5 min read',
        tags_raw: 'Cloud, Edge, Architecture',
        is_published: true,
      });
    }
    setIsModalOpen(true);
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setSubmitting(true);
    try {
      const payload: Partial<BlogPost> = {
        title: formData.title,
        slug: formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: formData.category,
        excerpt: formData.excerpt,
        content: formData.content,
        cover_image_url: formData.cover_image_url,
        author_name: formData.author_name,
        author_role: formData.author_role,
        read_time: formData.read_time,
        tags: formData.tags_raw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        is_published: formData.is_published,
        published_at: formData.is_published ? new Date().toISOString() : undefined,
      };

      if (editingPost) {
        const updated = await updateBlogPost(editingPost.id, payload, token);
        setBlogPosts(blogPosts.map((p) => (p.id === updated.id ? updated : p)));
        showToast('Article updated in database!', 'success');
      } else {
        const created = await createBlogPost(payload, token);
        setBlogPosts([...blogPosts, created]);
        showToast('New article published to journal!', 'success');
      }
      setIsModalOpen(false);
    } catch (err: any) {
      showToast(err.message || 'Failed to save article', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePost = async (id: string, title: string) => {
    if (!token) return;
    if (!window.confirm(`Are you sure you want to delete "${title}" from the database?`)) return;

    try {
      await deleteBlogPost(id, token);
      setBlogPosts(blogPosts.filter((p) => p.id !== id));
      showToast('Article removed from database', 'success');
    } catch (err: any) {
      showToast(err.message || 'Delete failed', 'error');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-[#0e0f1a] border border-white/10">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-metallic-gold uppercase">
            Hub 4: Content Engine
          </span>
          <h2 className="text-2xl font-heading font-extrabold text-white">
            Engineering Journal & Editorial Hub
          </h2>
          <p className="text-xs text-zinc-400">
            Publish technical whitepapers, architecture insights, and design breakdowns with full markdown support.
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-amber-500/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Write New Article</span>
        </button>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <div
            key={post.id}
            className="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between border-white/10 hover:border-amber-500/30 transition-all group"
          >
            <div>
              <div className="aspect-[16/9] overflow-hidden bg-zinc-900 relative">
                <img
                  src={post.cover_image_url}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-black/60 backdrop-blur-md text-amber-300 border border-amber-500/30">
                  {post.category}
                </span>
                <span
                  className={`absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    post.is_published ? 'bg-emerald-500 text-black' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {post.is_published ? 'Live' : 'Draft'}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{post.read_time}</span>
                  <span>•</span>
                  <span>{post.author_name}</span>
                </div>

                <h4 className="text-lg font-heading font-bold text-white group-hover:text-amber-300 transition-colors">
                  {post.title}
                </h4>

                <p className="text-zinc-400 text-xs line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-white/[0.04] mt-3 flex items-center justify-between">
              <button
                onClick={() => setCurrentPage('blog-detail', post.slug)}
                className="text-xs text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>View Public Article</span>
                <ExternalLink className="w-3 h-3" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenModal(post)}
                  className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDeletePost(post.id, post.title)}
                  className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Editor Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#0d0e18] border border-amber-500/30 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-xl font-heading font-bold text-white">
                {editingPost ? 'Edit Journal Article' : 'Compose Technical Article'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-white/[0.05] text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePost} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Article Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Architecting Sub-50ms React Systems at the Global Edge"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Category</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="Architecture"
                    className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Read Time</label>
                  <input
                    type="text"
                    value={formData.read_time}
                    onChange={(e) => setFormData({ ...formData, read_time: e.target.value })}
                    placeholder="4 min read"
                    className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Author Name</label>
                  <input
                    type="text"
                    value={formData.author_name}
                    onChange={(e) => setFormData({ ...formData, author_name: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Cover Image URL *</label>
                <input
                  type="text"
                  required
                  value={formData.cover_image_url}
                  onChange={(e) => setFormData({ ...formData, cover_image_url: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Summary / Excerpt *</label>
                <textarea
                  rows={2}
                  required
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Short introductory hook for the article card..."
                  className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Full Article Content (Markdown format)</label>
                <textarea
                  rows={7}
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Tags (Comma separated)</label>
                <input
                  type="text"
                  value={formData.tags_raw}
                  onChange={(e) => setFormData({ ...formData, tags_raw: e.target.value })}
                  placeholder="Architecture, Edge, React, Performance"
                  className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="is_published"
                  checked={formData.is_published}
                  onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                  className="w-4 h-4 rounded text-amber-500"
                />
                <label htmlFor="is_published" className="text-xs text-white cursor-pointer font-semibold">
                  Publish to Public Journal Immediately
                </label>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/[0.05] text-zinc-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition-colors"
                >
                  {submitting ? 'Saving to Database...' : 'Save Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
