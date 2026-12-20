import { CATEGORY_LABELS, CATEGORY_ICONS } from './constants.js';

export { CATEGORY_LABELS as categoryLabels, CATEGORY_ICONS as categoryIcons };

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-ET', {
    year: 'numeric', month: 'short', day: 'numeric',
  }).format(new Date(date));
}

export function timeAgo(date) {
  const diff  = Date.now() - new Date(date).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);

  if (mins  < 1)  return 'just now';
  if (mins  < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days  < 7)  return `${days}d ago`;
  return formatDate(date);
}

export function clsx(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function truncate(str, max = 100) {
  if (!str) return '';
  return str.length > max ? str.slice(0, max) + '…' : str;
}

export function getInitials(name = '') {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? '')
    .join('');
}
