import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  MapPin, Calendar, Tag, User, ArrowLeft,
  CheckCircle2, MessageSquare, AlertCircle, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { useItem } from '../hooks/useItems.js';
import { useAuth } from '../context/AuthContext.jsx';
import { PageLoader } from '../components/ui/LoadingSpinner.jsx';
import Alert from '../components/ui/Alert.jsx';
import { categoryLabels, categoryIcons, formatDate, timeAgo, getInitials } from '../lib/utils.js';
import api, { ApiError } from '../lib/api.js';

export default function ItemDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { item, loading, error } = useItem(id);

  const [imgIndex, setImgIndex] = useState(0);
  const [claimMsg, setClaimMsg] = useState('');
  const [claimLoading, setClaimLoading] = useState(false);
  const [claimError, setClaimError] = useState('');
  const [claimSuccess, setClaimSuccess] = useState(false);

  if (loading) return <PageLoader />;
  if (error || !item) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-text-secondary">{error || 'Item not found.'}</p>
        <button onClick={() => navigate(-1)} className="btn-secondary mt-4">Go back</button>
      </div>
    );
  }

  const isOwner = user?.id === item.reportedBy?.id;
  const isLost = item.type === 'lost';
  const isResolved = item.status === 'resolved';
  const images = item.imageUrls?.length ? item.imageUrls : [];

  const handleClaim = async (e) => {
    e.preventDefault();
    if (!claimMsg.trim()) return setClaimError('Please describe why you believe this item belongs to you.');
    setClaimLoading(true);
    setClaimError('');
    try {
      await api.post(`/claims/items/${id}`, { message: claimMsg });
      setClaimSuccess(true);
      setClaimMsg('');
    } catch (err) {
      setClaimError(err instanceof ApiError ? err.message : 'Failed to submit claim.');
    } finally {
      setClaimLoading(false);
    }
  };

  const handleResolve = async () => {
    if (!confirm('Mark this item as resolved? This cannot be undone.')) return;
    try {
      await api.patch(`/items/${id}/resolve`);
      navigate('/dashboard');
    } catch (err) {
      alert(err instanceof ApiError ? err.message : 'Failed to mark as resolved.');
    }
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors mb-6"
        >
          <ArrowLeft size={15} /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left col: images + details */}
          <div className="lg:col-span-3 space-y-6">
            {/* Image gallery */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="card overflow-hidden"
            >
              <div className="relative h-72 md:h-96 bg-gradient-to-br from-navy-50 to-blue-50">
                {images.length > 0 ? (
                  <>
                    <img
                      src={images[imgIndex]}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    {images.length > 1 && (
                      <>
                        <button
                          onClick={() => setImgIndex((i) => Math.max(0, i - 1))}
                          disabled={imgIndex === 0}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow-card disabled:opacity-30 hover:bg-white transition-colors"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          onClick={() => setImgIndex((i) => Math.min(images.length - 1, i + 1))}
                          disabled={imgIndex === images.length - 1}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow-card disabled:opacity-30 hover:bg-white transition-colors"
                        >
                          <ChevronRight size={16} />
                        </button>
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                          {images.map((_, i) => (
                            <button
                              key={i}
                              onClick={() => setImgIndex(i)}
                              className={`w-2 h-2 rounded-full transition-all ${i === imgIndex ? 'bg-white' : 'bg-white/50'}`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-7xl opacity-30">{categoryIcons[item.category] || '📦'}</span>
                  </div>
                )}

                {/* Type badge */}
                <div className="absolute top-4 left-4">
                  {isResolved ? (
                    <span className="badge-resolved text-sm px-3 py-1.5">✓ Resolved</span>
                  ) : isLost ? (
                    <span className="badge-lost text-sm px-3 py-1.5">Lost</span>
                  ) : (
                    <span className="badge-found text-sm px-3 py-1.5">Found</span>
                  )}
                </div>
              </div>

              {/* Thumbnail strip */}
              {images.length > 1 && (
                <div className="flex gap-2 p-3 overflow-x-auto scrollbar-hide">
                  {images.map((url, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIndex(i)}
                      className={`flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                        i === imgIndex ? 'border-blue-500' : 'border-transparent'
                      }`}
                    >
                      <img src={url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Item info */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card p-6"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-xl font-bold text-text-primary leading-snug">{item.title}</h1>
                  <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary mt-1">
                    {categoryIcons[item.category]} {categoryLabels[item.category]}
                  </span>
                </div>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed mb-5">{item.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <InfoRow icon={MapPin} label="Location" value={item.location} />
                <InfoRow icon={Calendar} label="Date" value={formatDate(item.date)} />
                <InfoRow icon={User} label="Reported by" value={item.reportedBy?.fullName || '—'} />
                <InfoRow icon={Calendar} label="Posted" value={timeAgo(item.createdAt)} />
              </div>

              {item.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
                  {item.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 bg-background rounded-lg text-xs text-text-secondary border border-border">
                      <Tag size={10} /> {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Right col: actions */}
          <div className="lg:col-span-2 space-y-5">
            {/* Owner actions */}
            {isOwner && (
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="card p-5"
              >
                <h3 className="text-sm font-semibold text-text-primary mb-3">Your report</h3>
                <div className="flex flex-col gap-2">
                  <Link to={`/dashboard`} className="btn-secondary w-full justify-center text-sm">
                    View in dashboard
                  </Link>
                  {!isResolved && (
                    <button
                      onClick={handleResolve}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-success text-white font-semibold text-sm rounded-xl hover:bg-green-700 transition-colors duration-150"
                    >
                      <CheckCircle2 size={15} /> Mark as resolved
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* Claim form */}
            {!isOwner && !isResolved && user && (
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="card p-5"
              >
                <h3 className="text-sm font-semibold text-text-primary mb-1">
                  {isLost ? 'Did you find this item?' : 'Is this your item?'}
                </h3>
                <p className="text-xs text-text-secondary mb-4 leading-relaxed">
                  {isLost
                    ? 'If you found this item, submit a claim and the owner will review it.'
                    : 'If this belongs to you, describe how you can verify ownership.'}
                </p>

                {claimSuccess ? (
                  <Alert
                    type="success"
                    message="Claim submitted! The reporter will review and contact you."
                  />
                ) : (
                  <form onSubmit={handleClaim} className="space-y-3">
                    <Alert message={claimError} type="error" onDismiss={() => setClaimError('')} />
                    <textarea
                      value={claimMsg}
                      onChange={(e) => { setClaimMsg(e.target.value); setClaimError(''); }}
                      placeholder={
                        isLost
                          ? 'Describe where you found it and how to arrange return…'
                          : 'Describe identifying features that prove ownership…'
                      }
                      rows={4}
                      className="input resize-none text-sm"
                    />
                    <button
                      type="submit"
                      disabled={claimLoading}
                      className="btn-primary w-full justify-center"
                    >
                      <MessageSquare size={15} />
                      {claimLoading ? 'Submitting…' : 'Submit claim'}
                    </button>
                  </form>
                )}
              </motion.div>
            )}

            {/* Sign-in prompt */}
            {!user && !isResolved && (
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="card p-5 text-center"
              >
                <AlertCircle size={24} className="text-text-secondary mx-auto mb-3" />
                <h3 className="text-sm font-semibold text-text-primary mb-1">Sign in to claim</h3>
                <p className="text-xs text-text-secondary mb-4">
                  Create a free account to submit claims and contact reporters.
                </p>
                <div className="flex flex-col gap-2">
                  <Link to="/login" className="btn-primary w-full justify-center">Sign in</Link>
                  <Link to="/register" className="btn-secondary w-full justify-center">Create account</Link>
                </div>
              </motion.div>
            )}

            {/* Resolved notice */}
            {isResolved && (
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                className="card p-5 text-center bg-emerald-50 border-emerald-100"
              >
                <CheckCircle2 size={28} className="text-success mx-auto mb-2" />
                <h3 className="text-sm font-semibold text-success">Item resolved</h3>
                <p className="text-xs text-text-secondary mt-1">This item has been returned to its owner.</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon size={14} className="text-navy-300 flex-shrink-0 mt-0.5" />
      <div>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary block">{label}</span>
        <span className="text-sm text-text-primary">{value}</span>
      </div>
    </div>
  );
}
