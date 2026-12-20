import { Link } from 'react-router-dom';

/**
 * Campus Lost & Found logo.
 *
 * Symbol concept: an open book whose pages form a subtle "C" arc,
 * with a small circular marker above — representing a campus record
 * and the act of locating something. Clean, minimal, distinctive.
 *
 * Props:
 *   light  — white wordmark (for dark backgrounds)
 *   size   — 'sm' | 'md' (default 'md')
 */
export default function Logo({ light = false, size = 'md' }) {
  const isSmall = size === 'sm';

  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 flex-shrink-0 group"
      aria-label="Campus Lost & Found — home"
    >
      {/* ── Symbol mark ─────────────────────────────────── */}
      <div className={`flex-shrink-0 ${isSmall ? 'w-7 h-7' : 'w-8 h-8'}`}>
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-hidden="true"
        >
          {/* Background square — warm navy */}
          <rect width="36" height="36" rx="8" fill="#202C48" />

          {/* Open book pages — two mirrored arcs */}
          {/* Left page */}
          <path
            d="M18 26 C18 26 10 24 9 15"
            stroke="#C5B8E2"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Right page */}
          <path
            d="M18 26 C18 26 26 24 27 15"
            stroke="#C5B8E2"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Spine line */}
          <path
            d="M18 26 L18 14"
            stroke="#8298C7"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Orbit arc — the locating element */}
          <path
            d="M12 10 A7 7 0 0 1 24 10"
            stroke="#D6A76C"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Central dot — the found point */}
          <circle cx="18" cy="10" r="2" fill="#D6A76C" />
        </svg>
      </div>

      {/* ── Wordmark ─────────────────────────────────────── */}
      <div className="leading-none select-none">
        <span
          className={`block font-semibold tracking-tight transition-colors duration-200 ${
            isSmall ? 'text-[13px]' : 'text-sm'
          } ${light ? 'text-white' : 'text-navy'}`}
          style={{ fontFamily: "'Lora', Georgia, serif", letterSpacing: '-0.01em' }}
        >
          Campus Lost &amp; Found
        </span>
        <span
          className={`block mt-0.5 font-sans font-medium tracking-wide ${
            isSmall ? 'text-[9px]' : 'text-[10px]'
          } ${light ? 'text-white/45' : 'text-text-secondary'}`}
          style={{ letterSpacing: '0.08em' }}
        >
          ADDIS ABABA UNIVERSITY
        </span>
      </div>
    </Link>
  );
}
