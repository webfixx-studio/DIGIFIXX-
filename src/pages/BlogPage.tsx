import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileText,
  Search,
  Clock,
  User,
  ArrowRight,
  Sparkles,
  Share2,
  ChevronLeft,
} from 'lucide-react';
import type { BlogPost } from '../types';

export const BlogPage: React.FC = () => {
  const { blogPosts, currentSlug, setCurrentPage } = useApp();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // If a slug is active, display the Full Article Reader
  const activePost = currentSlug ? blogPosts.find((b) => b.slug === currentSlug) : null;

  const categories = ['All', ...Array.from(new Set(blogPosts.map((b) => b.category)))];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  if (activePost) {
    return (
      <div className="pt-32 pb-24 min-h-screen">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <button
            onClick={() => setCurrentPage('blog')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-amber-300 uppercase tracking-wider mb-8 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Engineering Journal</span>
          </button>

          {/* Article Header */}
          <div className="space-y-4 mb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
              <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 font-semibold uppercase">
                {activePost.category}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                {activePost.read_time}
              </span>
              <span>•</span>
              <span>Published {new Date(activePost.published_at || activePost.created_at).toLocaleDateString()}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white leading-tight">
              {activePost.title}
            </h1>

            <p className="text-base md:text-lg text-zinc-300 leading-relaxed font-light">
              {activePost.excerpt}
            </p>

            {/* Author Profile */}
            <div className="flex items-center justify-between pt-4 border-y border-white/[0.08] py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 font-bold text-sm">
                  {activePost.author_name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{activePost.author_name}</div>
                  <div className="text-xs text-zinc-400">{activePost.author_role}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {activePost.tags.map((t, i) => (
                  <span
                    key={i}
                    className="hidden sm:inline-block px-2.5 py-1 rounded-md text-[10px] bg-white/[0.04] text-zinc-400 border border-white/[0.06]"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Cover Image */}
          <div className="aspect-[16/9] rounded-3xl overflow-hidden bg-zinc-900 mb-10 border border-white/10 shadow-2xl">
            <img
              src={activePost.cover_image_url}
              alt={activePost.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Body */}
          <div className="glass-panel p-8 md:p-12 rounded-3xl space-y-6 text-zinc-300 text-sm md:text-base leading-relaxed">
            {activePost.content.split('\n\n').map((paragraph, pIdx) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={pIdx} className="text-2xl md:text-3xl font-heading font-bold text-white pt-4">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={pIdx} className="text-xl font-heading font-bold text-amber-300 pt-2">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              return <p key={pIdx}>{paragraph}</p>;
            })}
          </div>

          {/* Bottom Article CTA */}
          <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-amber-950/30 to-[#0e0f18] border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-lg font-heading font-bold text-white">Need this architecture engineered?</h4>
              <p className="text-xs text-zinc-400 mt-1">Talk to DIGIFIXX technical leads to evaluate your project.</p>
            </div>
            <button
              onClick={() => setCurrentPage('get-quote')}
              className="px-6 py-3 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition-colors shrink-0"
            >
              Request Technical Consultation
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <FileText className="w-3.5 h-3.5" />
            <span>Engineering Insights & Design Systems</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight">
            DIGIFIXX <span className="text-metallic-silver">JOURNAL</span> <br />
            <span className="text-metallic-gold">& TECH DISPATCHES</span>
          </h1>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            In-depth architectural analysis, edge performance paradigms, and modern UI design methodologies authored by DIGIFIXX engineers.
          </p>

          {/* Search & Category Filter */}
          <div className="pt-6 space-y-4">
            <div className="relative max-w-md mx-auto">
              <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles or topics..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-500 focus:outline-none focus:border-amber-500/40"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                    selectedCategory === cat
                      ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                      : 'bg-white/[0.04] text-zinc-400 border border-white/10 hover:text-white hover:bg-white/[0.08]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => setCurrentPage('blog-detail', post.slug)}
              className="glass-panel glass-panel-hover rounded-3xl overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-zinc-900">
                  <img
                    src={post.cover_image_url}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                <div className="p-6 md:p-8 space-y-3">
                  <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 font-semibold uppercase">
                      {post.category}
                    </span>
                    <span>•</span>
                    <span>{post.read_time}</span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-white group-hover:text-amber-300 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 md:p-8 pt-0 border-t border-white/[0.04] flex items-center justify-between text-xs font-semibold text-amber-400 mt-4">
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
