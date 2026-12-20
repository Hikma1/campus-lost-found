import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Calendar, Tag } from 'lucide-react';
import { categoryLabels, categoryIcons, timeAgo, truncate } from '../../lib/utils.js';

export default function ItemCard({ item, index = 0 }) {
  const isLost = item.type === 'lost';
  const isResolved = item.status === 'resolved';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link
        to={`/items/${item.id}`}
        className="card flex flex-col overflow-hidden hover:shadow-card-hover transition-shadow duration-200 group"
      >
        {/* Image / placeholder */}
        <div className="relative h-44 bg-gradient-to-br from-navy-50 to-blue-50 overflow-hidden">
          {item.imageUrls?.[0] ? (
            <img
              src={item.imageUrls[0]}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-5xl opacity-40 select-none">
                {categoryIcons[item.category] || '📦'}
              </span>
            </div>
          )}

          {/* Type badge */}
          <div className="absolute top-3 left-3">
            {isResolved ? (
              <span className="badge-resolved">✓ Resolved</span>
            ) : isLost ? (
              <span className="badge-lost">Lost</span>
            ) : (
              <span className="badge-found">Found</span>
            )}
          </div>

          {/* Category pill */}
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/90 backdrop-blur-sm rounded-lg text-[11px] font-medium text-text-secondary border border-white/60">
              {categoryIcons[item.category]} {categoryLabels[item.category]}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1 gap-2.5">
          <h3 className="font-semibold text-text-primary text-sm leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors duration-150">
            {item.title}
          </h3>

          <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 flex-1">
            {truncate(item.description, 90)}
          </p>

          <div className="flex flex-col gap-1.5 pt-1 border-t border-border mt-auto">
            <div className="flex items-center gap-1.5 text-xs text-text-secondary">
              <MapPin size={11} className="flex-shrink-0 text-navy-300" />
              <span className="truncate">{item.location}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                <Calendar size={11} className="flex-shrink-0 text-navy-300" />
                <span>{timeAgo(item.createdAt)}</span>
              </div>
              {item.reportedBy && (
                <span className="text-[11px] text-text-secondary truncate max-w-[100px]">
                  by {item.reportedBy.fullName.split(' ')[0]}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
