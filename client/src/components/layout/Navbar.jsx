import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, LayoutDashboard, User, LogOut, Plus, Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { getInitials } from '../../lib/utils.js';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled,     setScrolled]     = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    setUserMenuOpen(false);
    setMobileOpen(false);
    await logout();
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold font-sans transition-colors duration-150 ${
      isActive
        ? 'text-navy border-b-2 border-gold pb-0.5'
        : 'text-text-secondary hover:text-text-primary'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-surface/97 backdrop-blur-sm border-b border-border shadow-card'
          : 'bg-surface border-b border-border'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16 gap-6">
          {/* Wordmark — no symbol */}
          <Link
            to="/"
            className="font-sans font-bold text-sm text-navy tracking-wide hover:opacity-80 transition-opacity"
            style={{ letterSpacing: '0.01em' }}
          >
            Campus Lost &amp; Found
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            <NavLink to="/browse"    className={navLinkClass}>Browse</NavLink>
            <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
          </nav>

          {/* Desktop right */}
          <div className="hidden md:flex items-center gap-2 ml-auto">
            <Link to="/browse" className="btn-ghost px-3 py-2" aria-label="Search">
              <Search size={15} />
            </Link>
            <Link to="/report" className="btn-primary text-xs px-4 py-2.5 gap-1.5">
              <Plus size={14} /> Report
            </Link>

            {/* User dropdown */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen((o) => !o)}
                className="flex items-center gap-2 pl-1 pr-3 py-1.5 rounded-lg hover:bg-background transition-colors duration-150"
              >
                <Avatar user={user} size={28} />
                <span className="text-sm font-semibold text-text-primary max-w-[88px] truncate font-sans">
                  {user?.fullName?.split(' ')[0]}
                </span>
                <ChevronDown size={12} className="text-text-secondary" />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.13 }}
                    className="absolute right-0 top-full mt-2 w-56 bg-surface rounded-xl border border-border shadow-modal overflow-hidden z-50"
                  >
                    <div className="px-4 py-3 border-b border-border">
                      <p className="text-sm font-semibold text-text-primary truncate font-sans">{user?.fullName}</p>
                      <p className="text-xs text-text-secondary truncate font-sans mt-0.5">{user?.email}</p>
                    </div>
                    <div className="p-1.5 space-y-0.5">
                      <MenuLink to="/dashboard" icon={LayoutDashboard} onClick={() => setUserMenuOpen(false)}>Dashboard</MenuLink>
                      <MenuLink to="/profile"   icon={User}            onClick={() => setUserMenuOpen(false)}>Profile</MenuLink>
                    </div>
                    <div className="p-1.5 border-t border-border">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-error hover:bg-red-50 transition-colors font-sans font-medium"
                      >
                        <LogOut size={14} /> Sign out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden p-2 rounded-lg hover:bg-background transition-colors ml-auto"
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
            className="md:hidden border-t border-border bg-surface overflow-hidden"
          >
            <div className="px-5 py-4 space-y-1">
              <div className="flex items-center gap-3 pb-3 mb-2 border-b border-border">
                <Avatar user={user} size={36} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-text-primary truncate font-sans">{user?.fullName}</p>
                  <p className="text-xs text-text-secondary truncate font-sans">{user?.email}</p>
                </div>
              </div>
              <MobileNavLink to="/browse"    onClick={() => setMobileOpen(false)}>Browse Items</MobileNavLink>
              <MobileNavLink to="/dashboard" onClick={() => setMobileOpen(false)}>Dashboard</MobileNavLink>
              <MobileNavLink to="/profile"   onClick={() => setMobileOpen(false)}>Profile</MobileNavLink>
              <div className="pt-3 mt-2 border-t border-border flex flex-col gap-2">
                <Link to="/report" onClick={() => setMobileOpen(false)} className="btn-primary w-full justify-center">
                  <Plus size={15} /> Report Item
                </Link>
                <button onClick={handleLogout} className="w-full text-sm font-semibold text-error py-2.5 text-center hover:bg-red-50 rounded-lg transition-colors font-sans">
                  Sign out
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {userMenuOpen && <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />}
    </header>
  );
}

function Avatar({ user, size }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full bg-navy flex items-center justify-center flex-shrink-0 overflow-hidden"
    >
      {user?.avatarUrl
        ? <img src={user.avatarUrl} alt={user.fullName} className="w-full h-full object-cover" />
        : <span style={{ fontSize: size * 0.38 }} className="font-bold text-lavender font-sans">{getInitials(user?.fullName)}</span>
      }
    </div>
  );
}

function MenuLink({ to, icon: Icon, onClick, children }) {
  return (
    <Link to={to} onClick={onClick}
      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-text-primary hover:bg-background transition-colors font-sans">
      <Icon size={14} className="text-text-secondary" /> {children}
    </Link>
  );
}

function MobileNavLink({ to, children, onClick }) {
  return (
    <NavLink to={to} onClick={onClick}
      className={({ isActive }) =>
        `block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors font-sans ${
          isActive ? 'bg-navy/8 text-navy' : 'text-text-secondary hover:bg-background hover:text-text-primary'
        }`
      }
    >
      {children}
    </NavLink>
  );
}
