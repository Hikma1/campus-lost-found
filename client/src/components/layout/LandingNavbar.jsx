import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function LandingNavbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-surface/96 backdrop-blur-md border-b border-border shadow-card'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16">

          {/* Wordmark only — no symbol */}
          <Link
            to="/"
            className="font-sans font-bold text-sm transition-colors duration-200 tracking-wide"
            style={{
              color: scrolled ? '#202C48' : 'rgba(255,255,255,0.90)',
              letterSpacing: '0.01em',
            }}
          >
            Campus Lost &amp; Found
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-2">
            <Link
              to="/login"
              className={`px-4 py-2 rounded-lg text-sm font-semibold font-sans transition-colors duration-150 ${
                scrolled
                  ? 'text-text-secondary hover:text-text-primary hover:bg-background'
                  : 'text-white/75 hover:text-white hover:bg-white/10'
              }`}
            >
              Log In
            </Link>
            <Link
              to="/register"
              className={`px-5 py-2.5 rounded-lg text-sm font-bold font-sans transition-all duration-150 ${
                scrolled
                  ? 'bg-navy text-white hover:bg-navy-800'
                  : 'bg-white text-navy hover:bg-white/92'
              }`}
            >
              Create Account
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className={`md:hidden p-2 rounded-lg transition-colors duration-150 ${
              scrolled ? 'hover:bg-background text-text-primary' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-surface border-t border-border overflow-hidden"
          >
            <div className="px-5 py-4 flex flex-col gap-2">
              <Link to="/login"    onClick={() => setMobileOpen(false)} className="btn-secondary w-full justify-center">Log In</Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary w-full justify-center">Create Account</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
