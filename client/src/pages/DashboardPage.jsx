import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Plus, MessageSquare, CheckCircle2, Clock,
  AlertCircle, Eye, Trash2, ChevronRight, TrendingUp,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useMyItems } from '../hooks/useItems.js';
import { useMyClaims } from '../hooks/useClaims.js';
import { PageLoader } from '../components/ui/LoadingSpinner.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { categoryLabels, categoryIcons, timeAgo } from '../lib/utils.js';
import api, { ApiError } from '../lib/api.js';

const TABS = ['My Reports', 'My Claims'];

export default function DashboardPage() {
  const { user }  = useAuth();
  const [tab, setTab] = useState(0);

  const { items,  loading: itemsLoading,  refetch: refetchItems } = useMyItems();
  const { claims, loading: claimsLoading }                         = useMyClaims();

  const active   = items.filter((i) => i.status === 'active').length;
  const resolved = items.filter((i) => i.status === 'resolved').length;
  const pending  = claims.filter((c) => c.status === 'pending').length;

  const handleDelete = async (id) => {
    if (!confirm('Delete this report? This cannot be undone.')) return;
    try { await api.delete(`/items/${id}`); refetchItems(); }
    catch (err) { alert(err instanceof ApiError ? err.message : 'Failed to delete.'); }
  };

  const handleResolve = async (id) => {
    if (!confirm('Mark as resolved?')) return;
    try { await api.patch(`/items/${id}/resolve`); refetchItems(); }
    catch (err) { alert(err instanceof ApiError ? err.message : 'Failed to update.'); }
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">
              Hello, {user?.fullName?.split(' ')[0]} 👋
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              Manage your reports and track your claims
            </p>
          </div>
          <Link to="/report" className="btn-primary self-start gap-1.5">
            <Plus size={15} /> New report
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Active reports',  value: active,         color: 'text-blue-500',  bg: 'bg-blue-50',    border: 'border-blue-100'    },
            { label: 'Resolved',        value: resolved,       color: 'text-success',   bg: 'bg-emerald-50', border: 'border-emerald-100' },
            { label: 'Claims sent',     value: claims.length,  color: 'text-warning',   bg: 'bg-amber-50',   border: 'border-amber-100'   },
            { label: 'Awaiting reply',  value: pending,        color: 'text-text-secondary', bg: 'bg-background', border: 'border-border' },
          ].map(({ label, value, color, bg, border }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`card border ${border} ${bg} px-5 py-4`}
            >
              <div className={`text-2xl font-bold ${color}`}>{value}</div>
              <div className="text-xs text-text-secondary font-medium mt-0.5">{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tab nav */}
        <div className="flex gap-1 p-1 bg-white border border-border rounded-xl w-fit mb-6">
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                tab === i
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-text-secondary hover:text-text-primary hover:bg-background'
              }`}
            >
              {t}
              <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
                tab === i ? 'bg-white/20 text-white' : 'bg-background text-text-secondary'
              }`}>
                {i === 0 ? items.length : claims.length}
              </span>
            </button>
          ))}
        </div>

        {/* My Reports */}
        {tab === 0 && (
          itemsLoading ? <PageLoader /> :
          items.length === 0 ? (
            <EmptyState
              icon="📋"
              title="No reports yet"
              description="When you report a lost or found item, it'll appear here."
              action={<Link to="/report" className="btn-primary">Report your first item</Link>}
            />
          ) : (
            <div className="space-y-3">
              {items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="card p-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-card-hover transition-shadow duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-background border border-border flex items-center justify-center flex-shrink-0 text-xl">
                    {categoryIcons[item.category] || '📦'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-sm text-text-primary truncate">{item.title}</h3>
                      <StatusBadge type={item.type} status={item.status} />
                    </div>
                    <p className="text-xs text-text-secondary mt-0.5">
                      {categoryLabels[item.category]} · {item.location} · {timeAgo(item.createdAt)}
                    </p>
                    {item._count?.claims > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs text-blue-500 mt-1 font-medium">
                        <MessageSquare size={11} /> {item._count.claims} claim{item._count.claims !== 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Link to={`/items/${item.id}`} className="p-2 rounded-lg text-text-secondary hover:bg-background hover:text-text-primary transition-colors" title="View">
                      <Eye size={15} />
                    </Link>
                    {item.status === 'active' && (
                      <button onClick={() => handleResolve(item.id)} className="p-2 rounded-lg text-text-secondary hover:bg-emerald-50 hover:text-success transition-colors" title="Mark resolved">
                        <CheckCircle2 size={15} />
                      </button>
                    )}
                    <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg text-text-secondary hover:bg-red-50 hover:text-error transition-colors" title="Delete">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )
        )}

        {/* My Claims */}
        {tab === 1 && (
          claimsLoading ? <PageLoader /> :
          claims.length === 0 ? (
            <EmptyState
              icon="🤝"
              title="No claims yet"
              description="When you claim a found item or offer to return a lost one, it'll appear here."
              action={<Link to="/browse" className="btn-primary">Browse items</Link>}
            />
          ) : (
            <div className="space-y-3">
              {claims.map((claim, i) => (
                <motion.div
                  key={claim.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="card p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-semibold text-sm text-text-primary truncate">{claim.item?.title}</h3>
                      <ClaimBadge status={claim.status} />
                    </div>
                    <p className="text-xs text-text-secondary">
                      {claim.item?.type === 'lost' ? 'Lost' : 'Found'} item · Submitted {timeAgo(claim.createdAt)}
                    </p>
                    <p className="text-xs text-text-primary/70 mt-1.5 line-clamp-1 italic">
                      &ldquo;{claim.message}&rdquo;
                    </p>
                  </div>
                  <Link
                    to={`/items/${claim.item?.id}`}
                    className="flex items-center gap-1 text-xs text-blue-500 font-semibold hover:text-blue-700 flex-shrink-0 transition-colors"
                  >
                    View item <ChevronRight size={13} />
                  </Link>
                </motion.div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}

function StatusBadge({ type, status }) {
  if (status === 'resolved') return <span className="badge-resolved">✓ Resolved</span>;
  if (type === 'lost')       return <span className="badge-lost">Lost</span>;
  return <span className="badge-found">Found</span>;
}

function ClaimBadge({ status }) {
  if (status === 'approved') return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-success text-[11px] font-bold">
      <CheckCircle2 size={10} /> Approved
    </span>
  );
  if (status === 'rejected') return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-50 border border-red-100 text-error text-[11px] font-bold">
      <AlertCircle size={10} /> Rejected
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-100 text-warning text-[11px] font-bold">
      <Clock size={10} /> Pending
    </span>
  );
}
