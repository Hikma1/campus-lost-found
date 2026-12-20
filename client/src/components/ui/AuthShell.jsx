import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { AuthIllustration } from '../illustrations/StepIllustrations.jsx';

export default function AuthShell({ children, title, subtitle, wide = false }) {
  return (
    <div className="min-h-screen bg-background flex">

      {/* ── Left panel — illustration + trust ───────────── */}
      <div className="hidden lg:flex lg:w-[42%] xl:w-[40%] flex-col bg-navy relative overflow-hidden flex-shrink-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 75%, rgba(197,184,226,0.12) 0%, transparent 50%), radial-gradient(circle at 85% 20%, rgba(130,152,199,0.10) 0%, transparent 50%)',
          }}
          aria-hidden="true"
        />
        <div className="relative flex flex-col h-full px-10 py-10">

          {/* Wordmark — no symbol */}
          <Link
            to="/"
            className="font-sans font-bold text-sm text-white/80 hover:text-white transition-colors tracking-wide self-start"
            style={{ letterSpacing: '0.01em' }}
          >
            Campus Lost &amp; Found
          </Link>

          <div className="flex-1 flex flex-col items-center justify-center gap-8">
            <div className="w-64 xl:w-72 opacity-90">
              <AuthIllustration />
            </div>

            <div className="text-center max-w-xs">
              <h3
                className="text-white font-semibold text-xl mb-2 leading-snug"
                style={{ fontFamily: "'Lora', Georgia, serif", letterSpacing: '-0.01em' }}
              >
                Your campus, reconnected
              </h3>
              <p className="text-navy-300 text-sm leading-relaxed font-sans">
                Report lost and found items, connect with the community,
                and reunite belongings with their owners.
              </p>
            </div>

            {/* Trust signals */}
            <div className="flex flex-col gap-2.5 w-full max-w-xs">
              {[
                'Restricted to @aau.edu.et institutional emails',
                'Email verification required for all accounts',
                'Secure JWT authentication with token rotation',
              ].map((t) => (
                <div key={t} className="flex items-start gap-2.5 text-xs text-navy-300 font-sans">
                  <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5 mt-0.5 flex-shrink-0">
                    <circle cx="7" cy="7" r="6.5" stroke="#8298C7" strokeWidth="1" />
                    <path d="M4 7 L6 9 L10 5" stroke="#C5B8E2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t}
                </div>
              ))}
            </div>
          </div>

          <p className="text-navy-600 text-xs text-center font-sans">
            © {new Date().getFullYear()} Campus Lost &amp; Found
          </p>
        </div>
      </div>

      {/* ── Right panel — form ───────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-y-auto bg-background">

        {/* Mobile header — wordmark only */}
        <div className="lg:hidden px-6 py-4 border-b border-border bg-surface">
          <Link
            to="/"
            className="font-sans font-bold text-sm text-navy tracking-wide hover:opacity-75 transition-opacity"
            style={{ letterSpacing: '0.01em' }}
          >
            Campus Lost &amp; Found
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-5 py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
            className={`w-full ${wide ? 'max-w-lg' : 'max-w-md'}`}
          >
            {/* Form header */}
            <div className="mb-8">
              <h1
                className="text-text-primary mb-2"
                style={{
                  fontFamily: "'Lora', Georgia, serif",
                  fontSize: 'clamp(1.5rem, 3vw, 1.9rem)',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.18,
                }}
              >
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-text-secondary leading-relaxed font-sans">{subtitle}</p>
              )}
            </div>

            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
