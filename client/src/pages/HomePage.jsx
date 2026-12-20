import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Plus, ArrowRight, CheckCircle2, Users, Package } from 'lucide-react';
import { useStats } from '../hooks/useItems.js';
import { useAuth } from '../context/AuthContext.jsx';
import ItemCard from '../components/ui/ItemCard.jsx';
import { categoryLabels, categoryIcons } from '../lib/utils.js';

const CATEGORIES = Object.keys(categoryLabels);

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: [0.22, 0.61, 0.36, 1] },
});

export default function HomePage() {
  const { user } = useAuth();
  const { stats, loading: statsLoading } = useStats();

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-navy relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, #356AE6 0%, transparent 60%), radial-gradient(circle at 80% 20%, #356AE6 0%, transparent 50%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-2xl">
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                4 Kilo Campus · Addis Ababa University
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.08)} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">
              Reconnect lost{' '}
              <span className="text-blue-400">belongings</span>{' '}
              with their owners
            </motion.h1>

            <motion.p {...fadeUp(0.16)} className="text-navy-200 text-lg leading-relaxed mb-8 max-w-lg">
              The official lost and found platform for the AAU 4 Kilo Campus community.
              Report, discover, and claim lost items — all in one place.
            </motion.p>

            <motion.div {...fadeUp(0.22)} className="flex flex-wrap gap-3">
              <Link to="/browse" className="btn-primary py-3 px-6 text-sm">
                <Search size={16} />
                Browse Items
              </Link>
              <Link
                to={user ? '/report' : '/register'}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-all duration-150"
              >
                <Plus size={16} />
                Report an Item
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-background" style={{ clipPath: 'ellipse(55% 100% at 50% 100%)' }} />
      </section>

      {/* Stats bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-1 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="grid grid-cols-3 gap-4 max-w-xl"
        >
          {[
            { icon: Package, label: 'Lost', value: stats?.totalLost ?? '—', color: 'text-error' },
            { icon: Search, label: 'Found', value: stats?.totalFound ?? '—', color: 'text-success' },
            { icon: CheckCircle2, label: 'Resolved', value: stats?.totalResolved ?? '—', color: 'text-blue-500' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="card p-4 text-center">
              <Icon size={18} className={`${color} mx-auto mb-1`} />
              <div className={`text-2xl font-bold ${color}`}>
                {statsLoading ? <span className="animate-pulse">…</span> : value}
              </div>
              <div className="text-xs text-text-secondary font-medium">{label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-xl font-bold text-text-primary mb-6">Browse by category</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9 gap-3">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: i * 0.03 }}
              >
                <Link
                  to={`/browse?category=${cat}`}
                  className="card flex flex-col items-center gap-2 p-3.5 hover:shadow-card-hover hover:border-blue-200 transition-all duration-200 group"
                >
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                    {categoryIcons[cat]}
                  </span>
                  <span className="text-[11px] font-medium text-text-secondary text-center leading-tight group-hover:text-blue-600 transition-colors duration-150">
                    {categoryLabels[cat]}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Recent items */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-center justify-between mb-6">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl font-bold text-text-primary"
          >
            Recent reports
          </motion.h2>
          <Link to="/browse" className="flex items-center gap-1.5 text-sm text-blue-500 font-medium hover:text-blue-700 transition-colors">
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {statsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card h-64 animate-pulse bg-gradient-to-br from-background to-navy-50" />
            ))}
          </div>
        ) : stats?.recentItems?.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {stats.recentItems.map((item, i) => (
              <ItemCard key={item.id} item={item} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-text-secondary text-sm">No items reported yet.</p>
          </div>
        )}
      </section>

      {/* CTA banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-navy rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Found something? Let the owner know.
            </h2>
            <p className="text-navy-200 text-sm max-w-md leading-relaxed">
              A quick report can reunite someone with their valuables. It takes less than 2 minutes.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link to={user ? '/report' : '/register'} className="btn-primary px-7 py-3 whitespace-nowrap">
              <Plus size={16} /> Report now
            </Link>
            <Link to="/browse" className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-all duration-150 whitespace-nowrap">
              <Search size={16} /> Search lost items
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
