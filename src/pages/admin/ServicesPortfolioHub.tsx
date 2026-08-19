import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  createService,
  updateService,
  deleteService,
  createPortfolioProject,
  updatePortfolioProject,
  deletePortfolioProject,
} from '../../lib/api';
import type { ServiceItem, PortfolioProject } from '../../types';
import {
  Layers,
  Briefcase,
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
  CheckCircle2,
  X,
  Sparkles,
  Search,
  Check,
} from 'lucide-react';

export const ServicesPortfolioHub: React.FC = () => {
  const { services, portfolio, token, setServices, setPortfolio, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'services' | 'portfolio'>('services');

  // Service Modal State
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState<boolean>(false);
  const [serviceFormData, setServiceFormData] = useState({
    title: '',
    slug: '',
    category: 'Web Application Development',
    icon: 'Code2',
    short_description: '',
    full_description: '',
    features_raw: '',
    tech_stack_raw: '',
    delivery_time: '2 - 4 Weeks',
    price_range: '$5,000+',
    is_active: true,
  });

  // Portfolio Modal State
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState<boolean>(false);
  const [projectFormData, setProjectFormData] = useState({
    title: '',
    slug: '',
    category: 'Web Application',
    client_name: '',
    short_description: '',
    full_description: '',
    preview_image_url: '',
    live_url: '',
    tech_stack_raw: '',
    deliverables_raw: '',
    is_featured: true,
  });

  const [submitting, setSubmitting] = useState<boolean>(false);

  // --- SERVICE ACTIONS ---
  const handleOpenServiceModal = (srv?: ServiceItem) => {
    if (srv) {
      setEditingService(srv);
      setServiceFormData({
        title: srv.title,
        slug: srv.slug,
        category: srv.category,
        icon: srv.icon,
        short_description: srv.short_description,
        full_description: srv.full_description || '',
        features_raw: srv.features.join('\n'),
        tech_stack_raw: srv.tech_stack.join(', '),
        delivery_time: srv.delivery_time || '2 - 4 Weeks',
        price_range: srv.price_range || '$5,000+',
        is_active: srv.is_active,
      });
    } else {
      setEditingService(null);
      setServiceFormData({
        title: '',
        slug: '',
        category: 'Web Application Development',
        icon: 'Code2',
        short_description: '',
        full_description: '',
        features_raw: 'Responsive Edge Architecture\nAutomated CI/CD Pipeline\nProduction Database Integration',
        tech_stack_raw: 'React, Node.js, TypeScript, Tailwind CSS',
        delivery_time: '2 - 4 Weeks',
        price_range: '$5,000+',
        is_active: true,
      });
    }
    setIsServiceModalOpen(true);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setSubmitting(true);
    try {
      const payload: Partial<ServiceItem> = {
        title: serviceFormData.title,
        slug: serviceFormData.slug || serviceFormData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: serviceFormData.category,
        icon: serviceFormData.icon,
        short_description: serviceFormData.short_description,
        full_description: serviceFormData.full_description,
        features: serviceFormData.features_raw
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        tech_stack: serviceFormData.tech_stack_raw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        delivery_time: serviceFormData.delivery_time,
        price_range: serviceFormData.price_range,
        is_active: serviceFormData.is_active,
      };

      if (editingService) {
        const updated = await updateService(editingService.id, payload, token);
        setServices(services.map((s) => (s.id === updated.id ? updated : s)));
        showToast('Service updated successfully in database!', 'success');
      } else {
        const created = await createService(payload, token);
        setServices([...services, created]);
        showToast('New service published to database!', 'success');
      }
      setIsServiceModalOpen(false);
    } catch (err: any) {
      showToast(err.message || 'Error saving service', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteService = async (id: string, title: string) => {
    if (!token) return;
    if (!window.confirm(`Are you sure you want to delete service "${title}" from the database?`)) return;

    try {
      await deleteService(id, token);
      setServices(services.filter((s) => s.id !== id));
      showToast('Service deleted from database', 'success');
    } catch (err: any) {
      showToast(err.message || 'Delete failed', 'error');
    }
  };

  // --- PORTFOLIO ACTIONS ---
  const handleOpenProjectModal = (proj?: PortfolioProject) => {
    if (proj) {
      setEditingProject(proj);
      setProjectFormData({
        title: proj.title,
        slug: proj.slug,
        category: proj.category,
        client_name: proj.client_name,
        short_description: proj.short_description,
        full_description: proj.full_description || '',
        preview_image_url: proj.preview_image_url,
        live_url: proj.live_url || '',
        tech_stack_raw: proj.tech_stack.join(', '),
        deliverables_raw: (proj.deliverables || []).join('\n'),
        is_featured: proj.is_featured,
      });
    } else {
      setEditingProject(null);
      setProjectFormData({
        title: '',
        slug: '',
        category: 'Web Application',
        client_name: '',
        short_description: '',
        full_description: '',
        preview_image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        live_url: 'https://example.com',
        tech_stack_raw: 'React, Node.js, Tailwind CSS, PostgreSQL',
        deliverables_raw: 'Edge Web Application\nDesign System\nCloud Deployment',
        is_featured: true,
      });
    }
    setIsProjectModalOpen(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setSubmitting(true);
    try {
      const payload: Partial<PortfolioProject> = {
        title: projectFormData.title,
        slug: projectFormData.slug || projectFormData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: projectFormData.category,
        client_name: projectFormData.client_name,
        short_description: projectFormData.short_description,
        full_description: projectFormData.full_description,
        preview_image_url: projectFormData.preview_image_url,
        live_url: projectFormData.live_url,
        tech_stack: projectFormData.tech_stack_raw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        deliverables: projectFormData.deliverables_raw
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        is_featured: projectFormData.is_featured,
      };

      if (editingProject) {
        const updated = await updatePortfolioProject(editingProject.id, payload, token);
        setPortfolio(portfolio.map((p) => (p.id === updated.id ? updated : p)));
        showToast('Portfolio project updated in database!', 'success');
      } else {
        const created = await createPortfolioProject(payload, token);
        setPortfolio([...portfolio, created]);
        showToast('New project created and published!', 'success');
      }
      setIsProjectModalOpen(false);
    } catch (err: any) {
      showToast(err.message || 'Error saving project', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProject = async (id: string, title: string) => {
    if (!token) return;
    if (!window.confirm(`Are you sure you want to delete "${title}" from the database?`)) return;

    try {
      await deletePortfolioProject(id, token);
      setPortfolio(portfolio.filter((p) => p.id !== id));
      showToast('Project deleted from database', 'success');
    } catch (err: any) {
      showToast(err.message || 'Delete failed', 'error');
    }
  };

  return (
    <div className="space-y-8">
      {/* Sub-Hub Navigation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-[#0e0f1a] border border-white/10">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-metallic-gold uppercase">
            Hub 3: Capabilities & Showcase
          </span>
          <h2 className="text-2xl font-heading font-extrabold text-white">
            Services & Portfolio Management
          </h2>
          <p className="text-xs text-zinc-400">
            Create, edit, and organize dynamic services and client case studies with instant database sync.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-2xl border border-white/10">
          <button
            onClick={() => setActiveTab('services')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'services'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Services ({services.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('portfolio')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'portfolio'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Portfolio ({portfolio.length})</span>
          </button>
        </div>
      </div>

      {/* --- TAB 1: SERVICES MANAGER --- */}
      {activeTab === 'services' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-heading font-bold text-white">Active Agency Services</h3>
            <button
              onClick={() => handleOpenServiceModal()}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-lg shadow-amber-500/20"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Service</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="glass-panel p-6 rounded-3xl flex flex-col justify-between space-y-4 group border-white/10 hover:border-amber-500/30 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      {srv.category}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                        srv.is_active
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-zinc-800 text-zinc-500'
                      }`}
                    >
                      {srv.is_active ? 'Active' : 'Disabled'}
                    </span>
                  </div>

                  <h4 className="text-xl font-heading font-bold text-white">{srv.title}</h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">{srv.short_description}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {srv.tech_stack.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs text-zinc-400">Timeline: {srv.delivery_time}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenServiceModal(srv)}
                      className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white transition-colors"
                      title="Edit Service"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteService(srv.id, srv.title)}
                      className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                      title="Delete Service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- TAB 2: PORTFOLIO MANAGER --- */}
      {activeTab === 'portfolio' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-heading font-bold text-white">Client Projects & Case Studies</h3>
            <button
              onClick={() => handleOpenProjectModal()}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-lg shadow-amber-500/20"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Project</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((proj) => (
              <div
                key={proj.id}
                className="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between border-white/10 group"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-zinc-900 relative">
                    <img
                      src={proj.preview_image_url}
                      alt={proj.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-black/60 backdrop-blur-md text-amber-300 border border-amber-500/30">
                      {proj.category}
                    </span>
                    {proj.is_featured && (
                      <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-black uppercase">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="text-[10px] font-semibold text-zinc-500 uppercase">
                      Client: {proj.client_name}
                    </div>
                    <h4 className="text-lg font-heading font-bold text-white">{proj.title}</h4>
                    <p className="text-zinc-400 text-xs line-clamp-2">{proj.short_description}</p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-white/[0.04] mt-3 flex items-center justify-between">
                  {proj.live_url ? (
                    <a
                      href={proj.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-amber-400 hover:underline flex items-center gap-1"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-xs text-zinc-500 italic">No link</span>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenProjectModal(proj)}
                      className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteProject(proj.id, proj.title)}
                      className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- SERVICE MODAL --- */}
      {isServiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0d0e18] border border-amber-500/30 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-xl font-heading font-bold text-white">
                {editingService ? 'Edit Service Specification' : 'Add New Agency Service'}
              </h3>
              <button
                onClick={() => setIsServiceModalOpen(false)}
                className="p-2 rounded-xl bg-white/[0.05] text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Service Title *</label>
                  <input
                    type="text"
                    required
                    value={serviceFormData.title}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, title: e.target.value })}
                    placeholder="e.g. Custom Web Application Development"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Category</label>
                  <input
                    type="text"
                    value={serviceFormData.category}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, category: e.target.value })}
                    placeholder="Web Application Development"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Short Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={serviceFormData.short_description}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, short_description: e.target.value })}
                  placeholder="Concise overview displayed on cards..."
                  className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Key Features / Deliverables (One per line)</label>
                <textarea
                  rows={3}
                  value={serviceFormData.features_raw}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, features_raw: e.target.value })}
                  placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                  className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Tech Stack Tags (Comma separated)</label>
                <input
                  type="text"
                  value={serviceFormData.tech_stack_raw}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, tech_stack_raw: e.target.value })}
                  placeholder="React, Node.js, TypeScript, PostgreSQL"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Delivery Time</label>
                  <input
                    type="text"
                    value={serviceFormData.delivery_time}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, delivery_time: e.target.value })}
                    placeholder="2 - 4 Weeks"
                    className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                  />
                </div>

                <div className="flex items-center gap-3 pt-6">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={serviceFormData.is_active}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, is_active: e.target.checked })}
                    className="w-4 h-4 rounded text-amber-500 focus:ring-0"
                  />
                  <label htmlFor="is_active" className="text-xs text-white cursor-pointer font-semibold">
                    Show as Active on Public Site
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsServiceModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/[0.05] text-zinc-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition-colors"
                >
                  {submitting ? 'Saving to Database...' : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- PORTFOLIO MODAL --- */}
      {isProjectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0d0e18] border border-amber-500/30 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-xl font-heading font-bold text-white">
                {editingProject ? 'Edit Portfolio Case Study' : 'Add New Portfolio Project'}
              </h3>
              <button
                onClick={() => setIsProjectModalOpen(false)}
                className="p-2 rounded-xl bg-white/[0.05] text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={projectFormData.title}
                    onChange={(e) => setProjectFormData({ ...projectFormData, title: e.target.value })}
                    placeholder="e.g. Apex Global Trading Platform"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Client / Brand Name *</label>
                  <input
                    type="text"
                    required
                    value={projectFormData.client_name}
                    onChange={(e) => setProjectFormData({ ...projectFormData, client_name: e.target.value })}
                    placeholder="e.g. Apex Capital LLC"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Category</label>
                  <input
                    type="text"
                    value={projectFormData.category}
                    onChange={(e) => setProjectFormData({ ...projectFormData, category: e.target.value })}
                    placeholder="Web Application"
                    className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-300">Live Website URL (Optional)</label>
                  <input
                    type="text"
                    value={projectFormData.live_url}
                    onChange={(e) => setProjectFormData({ ...projectFormData, live_url: e.target.value })}
                    placeholder="https://client-project.com"
                    className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Preview Image URL *</label>
                <input
                  type="text"
                  required
                  value={projectFormData.preview_image_url}
                  onChange={(e) => setProjectFormData({ ...projectFormData, preview_image_url: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Short Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={projectFormData.short_description}
                  onChange={(e) => setProjectFormData({ ...projectFormData, short_description: e.target.value })}
                  placeholder="Overview of deliverables and outcomes..."
                  className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Tech Stack Tags (Comma separated)</label>
                <input
                  type="text"
                  value={projectFormData.tech_stack_raw}
                  onChange={(e) => setProjectFormData({ ...projectFormData, tech_stack_raw: e.target.value })}
                  placeholder="React, TypeScript, Tailwind CSS, PostgreSQL"
                  className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">Engineered Deliverables (One per line)</label>
                <textarea
                  rows={2}
                  value={projectFormData.deliverables_raw}
                  onChange={(e) => setProjectFormData({ ...projectFormData, deliverables_raw: e.target.value })}
                  placeholder="Sub-50ms Global Edge Routing&#10;Real-Time WebSocket Stream&#10;Turnkey Cloud Deployment"
                  className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono resize-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="is_featured"
                  checked={projectFormData.is_featured}
                  onChange={(e) => setProjectFormData({ ...projectFormData, is_featured: e.target.checked })}
                  className="w-4 h-4 rounded text-amber-500"
                />
                <label htmlFor="is_featured" className="text-xs text-white cursor-pointer font-semibold">
                  Feature on Homepage Hero & Showcase
                </label>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsProjectModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/[0.05] text-zinc-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition-colors"
                >
                  {submitting ? 'Saving to Database...' : 'Save Case Study'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
