import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useItems } from '../hooks/useItems.js';
import ItemCard from '../components/ui/ItemCard.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { EmptyStateIllustration } from '../components/illustrations/StepIllustrations.jsx';
import { categoryLabels } from '../lib/utils.js';

const CATEGORIES = [{ value: '', label: 'All categories' }, ...Object.entries(categoryLabels).map(([v, l]) => ({ value: v, label: l }))];
const TYPES      = [{ value: '', label: 'All types' }, { value: 'lost', label: 'Lost' }, { value: 'found', label: 'Found' }];
const SORTS      = [{ value: 'newest', label: 'Newest first' }, { value: 'oldest', label: 'Oldest first' }];

export default function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    type:     searchParams.get('type')     || '',
    category: searchParams.get('category') || '',
    q:        searchParams.get('q')        || '',
    sort:     searchParams.get('sort')     || 'newest',
    page:     Number(searchParams.get('page')) || 1,
  });
  const [inputQ,      setInputQ]      = useState(filters.q);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { items, pagination, loading } = useItems({
    type:     filters.type     || undefined,
    category: filters.category || undefined,
    q:        filters.q        || undefined,
    sort:     filters.sort,
    page:     filters.page,
    limit:    12,
  });

  useEffect(() => {
    const params = {};
    if (filters.type)             params.type     = filters.type;
    if (filters.category)         params.category = filters.category;
    if (filters.q)                params.q        = filters.q;
    if (filters.sort !== 'newest')params.sort     = filters.sort;
    if (filters.page > 1)         params.page     = String(filters.page);
    setSearchParams(params, { replace: true });
  }, [filters]); // eslint-disable-line

  const setFilter    = (key, val) => setFilters((f) => ({ ...f, [key]: val, page: 1 }));
  const clearFilters = () => { setFilters({ type: '', category: '', q: '', sort: 'newest', page: 1 }); setInputQ(''); };
  const hasFilters   = filters.type || filters.category || filters.q;

  return (
    <div className="bg-background min-h-screen">
      {/* Page header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8">
          <h1 className="text-2xl font-bold text-text-primary mb-1">Browse Items</h1>
          <p className="text-sm text-text-secondary mb-6">Search reports from the AAU campus community</p>

          {/* Search + filter controls */}
          <form
            onSubmit={(e) => { e.preventDefault(); setFilter('q', inputQ.trim()); }}
            className="flex gap-2 max-w-2xl"
          >
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
              <input
                type="text"
                value={inputQ}
                onChange={(e) => setInputQ(e.target.value)}
                placeholder="Search by title, description, location…"
                className="input pl-10"
              />
            </div>
            <button type="submit" className="btn-primary px-5 text-sm">Search</button>
            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              className={`btn-secondary px-4 gap-2 text-sm ${filtersOpen ? 'bg-blue-50 border-blue-300 text-blue-600' : ''}`}
            >
              <SlidersHorizontal size={15} />
              <span className="hidden sm:inline">Filters</span>
              {hasFilters && <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />}
            </button>
          </form>

          {/* Expandable filter row */}
          {filtersOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 pt-4 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-3"
            >
              {[
                { label: 'Type',     val: filters.type,     key: 'type',     opts: TYPES      },
                { label: 'Category', val: filters.category, key: 'category', opts: CATEGORIES },
                { label: 'Sort',     val: filters.sort,     key: 'sort',     opts: SORTS      },
              ].map(({ label, val, key, opts }) => (
                <div key={key}>
                  <label className="label text-xs">{label}</label>
                  <select value={val} onChange={(e) => setFilter(key, e.target.value)} className="input text-sm">
                    {opts.map(({ value, label: l }) => <option key={value} value={value}>{l}</option>)}
                  </select>
                </div>
              ))}
              <div className="flex items-end">
                {hasFilters && (
                  <button onClick={clearFilters} className="btn-ghost text-xs gap-1.5 h-11">
                    <X size={12} /> Clear all
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* Active chips */}
          {hasFilters && (
            <div className="flex flex-wrap gap-2 mt-3">
              {filters.type     && <Chip label={`Type: ${filters.type}`}                              onRemove={() => setFilter('type', '')} />}
              {filters.category && <Chip label={`Category: ${categoryLabels[filters.category]}`}      onRemove={() => setFilter('category', '')} />}
              {filters.q        && <Chip label={`"${filters.q}"`}                                      onRemove={() => { setFilter('q', ''); setInputQ(''); }} />}
            </div>
          )}
        </div>
      </div>

      {/* Results grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8">
        {!loading && pagination && (
          <p className="text-sm text-text-secondary mb-5">
            {pagination.total === 0 ? 'No items found' : `${pagination.total.toLocaleString()} item${pagination.total !== 1 ? 's' : ''} found`}
          </p>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[...Array(12)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={<EmptyStateIllustration type={filters.type || 'lost'} />}
            title="No items found"
            description={hasFilters ? 'Try adjusting your filters.' : 'No reports yet — be the first to report.'}
            action={hasFilters ? <button onClick={clearFilters} className="btn-secondary">Clear filters</button> : null}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {items.map((item, i) => <ItemCard key={item.id} item={item} index={i} />)}
          </div>
        )}

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <PaginationBtn onClick={() => setFilters((f) => ({ ...f, page: f.page - 1 }))} disabled={filters.page <= 1}>
              <ChevronLeft size={16} />
            </PaginationBtn>

            {[...Array(pagination.totalPages)].map((_, i) => {
              const p    = i + 1;
              const near = Math.abs(p - filters.page) <= 1 || p === 1 || p === pagination.totalPages;
              const ellipsis = p === 2 || p === pagination.totalPages - 1;
              if (!near) return ellipsis ? <span key={p} className="text-text-secondary text-sm px-1">…</span> : null;
              return (
                <button
                  key={p}
                  onClick={() => setFilters((f) => ({ ...f, page: p }))}
                  className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all duration-150 ${
                    filters.page === p ? 'bg-navy text-white' : 'bg-white border border-border text-text-secondary hover:border-navy-200'
                  }`}
                >
                  {p}
                </button>
              );
            })}

            <PaginationBtn onClick={() => setFilters((f) => ({ ...f, page: f.page + 1 }))} disabled={filters.page >= pagination.totalPages}>
              <ChevronRight size={16} />
            </PaginationBtn>
          </div>
        )}
      </div>
    </div>
  );
}

function Chip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold">
      {label}
      <button onClick={onRemove} className="hover:bg-blue-100 rounded-full p-0.5 transition-colors"><X size={10} /></button>
    </span>
  );
}

function PaginationBtn({ children, ...props }) {
  return (
    <button {...props} className="w-9 h-9 rounded-xl bg-white border border-border text-text-secondary hover:border-navy-200 flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed">
      {children}
    </button>
  );
}

function SkeletonCard() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="h-44 bg-gradient-to-br from-background to-navy-50" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-background rounded-lg w-3/4" />
        <div className="h-3 bg-background rounded-lg w-full" />
        <div className="h-3 bg-background rounded-lg w-5/6" />
        <div className="h-3 bg-background rounded-lg w-1/2 mt-4" />
      </div>
    </div>
  );
}
