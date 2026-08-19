import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  fetchLeads,
  fetchQuotes,
  fetchVisitorLogs,
  updateLeadStatus,
  updateQuoteStatus,
  deleteLead,
} from '../../lib/api';
import type { ContactLead, QuoteRequest, VisitorLog } from '../../types';
import {
  Users,
  Sparkles,
  Eye,
  Mail,
  Phone,
  Building,
  Calendar,
  CheckCircle2,
  Trash2,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  X,
  FileText,
} from 'lucide-react';

export const LeadsVisitorsHub: React.FC = () => {
  const { token, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'quotes' | 'leads' | 'visitors'>('quotes');
  const [leadsList, setLeadsList] = useState<ContactLead[]>([]);
  const [quotesList, setQuotesList] = useState<QuoteRequest[]>([]);
  const [visitorLogs, setVisitorLogs] = useState<VisitorLog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);
  const [selectedLead, setSelectedLead] = useState<ContactLead | null>(null);

  const loadAllData = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [leadsRes, quotesRes, visitorsRes] = await Promise.all([
        fetchLeads(token),
        fetchQuotes(token),
        fetchVisitorLogs(token),
      ]);
      setLeadsList(leadsRes);
      setQuotesList(quotesRes);
      setVisitorLogs(visitorsRes);
    } catch (err) {
      console.error('Failed to load leads/visitors data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, [token]);

  const handleUpdateLeadStatus = async (id: string, status: string) => {
    if (!token) return;
    try {
      await updateLeadStatus(id, status, token);
      setLeadsList(leadsList.map((l) => (l.id === id ? { ...l, status: status as any } : l)));
      showToast(`Lead marked as ${status}`, 'success');
    } catch (err: any) {
      showToast(err.message || 'Status update failed', 'error');
    }
  };

  const handleUpdateQuoteStatus = async (id: string, status: string) => {
    if (!token) return;
    try {
      await updateQuoteStatus(id, status, token);
      setQuotesList(quotesList.map((q) => (q.id === id ? { ...q, status: status as any } : q)));
      showToast(`Quote request marked as ${status}`, 'success');
    } catch (err: any) {
      showToast(err.message || 'Status update failed', 'error');
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!token) return;
    if (!window.confirm('Are you sure you want to delete this lead from the database?')) return;
    try {
      await deleteLead(id, token);
      setLeadsList(leadsList.filter((l) => l.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
      showToast('Lead deleted from database', 'success');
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
            Hub 5: Client Intake & Telemetry
          </span>
          <h2 className="text-2xl font-heading font-extrabold text-white">
            Leads, Quote Requests & Visitors
          </h2>
          <p className="text-xs text-zinc-400">
            Real-time synchronization with all prospective client submissions and edge visitor telemetry.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadAllData}
            disabled={loading}
            className="p-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 hover:text-white transition-colors"
            title="Refresh Database Feed"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          {/* Sub-tab pills */}
          <div className="flex items-center gap-1.5 bg-black/50 p-1.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setActiveTab('quotes')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'quotes'
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Quotes ({quotesList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('leads')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'leads'
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Direct Leads ({leadsList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('visitors')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'visitors'
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Visitors ({visitorLogs.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* --- TAB 1: QUOTES --- */}
      {activeTab === 'quotes' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-heading font-bold text-white">
              Interactive Estimator Submissions
            </h3>
            <span className="text-xs text-zinc-500">Sorted by newest</span>
          </div>

          <div className="glass-panel rounded-3xl overflow-hidden border-white/10">
            {quotesList.length === 0 ? (
              <div className="p-12 text-center text-xs text-zinc-500">
                No quote estimator requests recorded yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white/[0.02] border-b border-white/[0.06] text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                    <tr>
                      <th className="p-4">Contact</th>
                      <th className="p-4">Project Type</th>
                      <th className="p-4">Budget Tier</th>
                      <th className="p-4">Timeline</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Date</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04]">
                    {quotesList.map((q) => (
                      <tr key={q.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-4">
                          <div className="font-bold text-white">{q.name}</div>
                          <div className="text-[11px] text-zinc-400">{q.email}</div>
                          {q.company && <div className="text-[10px] text-amber-300 font-mono">{q.company}</div>}
                        </td>
                        <td className="p-4">
                          <span className="font-semibold text-zinc-200">{q.project_type}</span>
                          <div className="text-[10px] text-zinc-500">
                            {q.features_needed?.length || 0} features selected
                          </div>
                        </td>
                        <td className="p-4 text-amber-300 font-medium">{q.budget_tier}</td>
                        <td className="p-4 text-zinc-300">{q.timeline}</td>
                        <td className="p-4">
                          <select
                            value={q.status}
                            onChange={(e) => handleUpdateQuoteStatus(q.id, e.target.value)}
                            className="bg-[#0b0c14] border border-white/10 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white focus:outline-none focus:border-amber-500/40"
                          >
                            <option value="pending">Pending</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="contacted">Contacted</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td className="p-4 text-zinc-500 font-mono">
                          {new Date(q.created_at).toLocaleDateString()}
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => setSelectedQuote(q)}
                            className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-amber-500 hover:text-black text-amber-400 text-[11px] font-semibold transition-colors"
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- TAB 2: DIRECT LEADS --- */}
      {activeTab === 'leads' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-heading font-bold text-white">
              Contact Form Inquiries
            </h3>
            <span className="text-xs text-zinc-500">Synchronized in real-time</span>
          </div>

          <div className="glass-panel rounded-3xl overflow-hidden border-white/10">
            {leadsList.length === 0 ? (
              <div className="p-12 text-center text-xs text-zinc-500">
                No contact form submissions recorded yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white/[0.02] border-b border-white/[0.06] text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                    <tr>
                      <th className="p-4">Prospect</th>
                      <th className="p-4">Service Interest</th>
                      <th className="p-4">Budget</th>
                      <th className="p-4">Message Snippet</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Date</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04]">
                    {leadsList.map((l) => (
                      <tr key={l.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-4">
                          <div className="font-bold text-white">{l.name}</div>
                          <div className="text-[11px] text-zinc-400">{l.email}</div>
                          {l.phone && <div className="text-[10px] text-zinc-500">{l.phone}</div>}
                        </td>
                        <td className="p-4 text-zinc-200">{l.service_interest || 'General Inquiry'}</td>
                        <td className="p-4 text-amber-300">{l.budget || 'N/A'}</td>
                        <td className="p-4 max-w-xs text-zinc-400 truncate">{l.message}</td>
                        <td className="p-4">
                          <select
                            value={l.status}
                            onChange={(e) => handleUpdateLeadStatus(l.id, e.target.value)}
                            className="bg-[#0b0c14] border border-white/10 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white focus:outline-none focus:border-amber-500/40"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="converted">Converted</option>
                            <option value="archived">Archived</option>
                          </select>
                        </td>
                        <td className="p-4 text-zinc-500 font-mono">
                          {new Date(l.created_at).toLocaleDateString()}
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setSelectedLead(l)}
                              className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 text-[11px]"
                            >
                              View
                            </button>
                            <button
                              onClick={() => handleDeleteLead(l.id)}
                              className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- TAB 3: VISITOR TELEMETRY --- */}
      {activeTab === 'visitors' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-heading font-bold text-white">
              Edge Traffic Logs & Page Telemetry
            </h3>
            <span className="text-xs font-mono text-emerald-400">Total Visits: {visitorLogs.length}</span>
          </div>

          <div className="glass-panel rounded-3xl overflow-hidden border-white/10">
            {visitorLogs.length === 0 ? (
              <div className="p-12 text-center text-xs text-zinc-500">
                No visitor traffic recorded yet.
              </div>
            ) : (
              <div className="overflow-x-auto max-h-[600px]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white/[0.02] border-b border-white/[0.06] text-[10px] font-bold text-zinc-400 uppercase tracking-wider sticky top-0 bg-[#0a0a10]">
                    <tr>
                      <th className="p-4">Timestamp</th>
                      <th className="p-4">Page Path</th>
                      <th className="p-4">Client IP</th>
                      <th className="p-4">Referrer</th>
                      <th className="p-4">User Agent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04] font-mono text-[11px]">
                    {visitorLogs.slice(0, 50).map((v) => (
                      <tr key={v.id} className="hover:bg-white/[0.02]">
                        <td className="p-4 text-zinc-500">
                          {new Date(v.created_at).toLocaleString()}
                        </td>
                        <td className="p-4 text-amber-300 font-semibold">{v.path}</td>
                        <td className="p-4 text-zinc-300">{v.ip}</td>
                        <td className="p-4 text-zinc-400">{v.referer || 'Direct'}</td>
                        <td className="p-4 text-zinc-500 max-w-xs truncate">{v.user_agent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- QUOTE DETAIL MODAL --- */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0d0e18] border border-amber-500/30 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  Reference: {selectedQuote.id}
                </span>
                <h3 className="text-xl font-heading font-bold text-white">
                  {selectedQuote.name} ({selectedQuote.company || 'Private Client'})
                </h3>
              </div>
              <button
                onClick={() => setSelectedQuote(null)}
                className="p-2 rounded-xl bg-white/[0.05] text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="text-zinc-500 uppercase text-[10px]">Email</div>
                <a href={`mailto:${selectedQuote.email}`} className="text-amber-300 font-semibold hover:underline">
                  {selectedQuote.email}
                </a>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="text-zinc-500 uppercase text-[10px]">Phone</div>
                <div className="text-white font-semibold">{selectedQuote.phone || 'Not provided'}</div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="text-zinc-500 uppercase text-[10px]">Budget Tier</div>
                <div className="text-emerald-400 font-semibold">{selectedQuote.budget_tier}</div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="text-zinc-500 uppercase text-[10px]">Timeline</div>
                <div className="text-white font-semibold">{selectedQuote.timeline}</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-metallic-gold">
                Requested Capabilities ({selectedQuote.features_needed?.length || 0}):
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedQuote.features_needed?.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-black/40 border border-white/[0.04] text-xs text-zinc-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-metallic-gold">
                Requirements Description:
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap">
                {selectedQuote.requirements}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- LEAD DETAIL MODAL --- */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#0d0e18] border border-amber-500/30 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  Inquiry ID: {selectedLead.id}
                </span>
                <h3 className="text-xl font-heading font-bold text-white">
                  {selectedLead.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="p-2 rounded-xl bg-white/[0.05] text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="text-zinc-500 text-[10px]">Email</div>
                  <a href={`mailto:${selectedLead.email}`} className="text-amber-300 font-semibold">
                    {selectedLead.email}
                  </a>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="text-zinc-500 text-[10px]">Company</div>
                  <div className="text-white font-semibold">{selectedLead.company || 'N/A'}</div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] font-bold text-metallic-gold uppercase">Inquiry Message:</div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-zinc-300 whitespace-pre-wrap leading-relaxed">
                  {selectedLead.message}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
