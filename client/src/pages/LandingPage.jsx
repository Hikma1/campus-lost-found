import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useInView } from 'motion/react';
import {
  ArrowRight, Shield, Zap, Smartphone, Users,
  CheckCircle2,
} from 'lucide-react';
import ClayStudent from '../components/illustrations/ClayStudent.jsx';
import {
  Step1Illustration, Step2Illustration,
  Step3Illustration, Step4Illustration,
} from '../components/illustrations/StepIllustrations.jsx';
import api from '../lib/api.js';

/* ─── animation helpers ─────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.22, 0.61, 0.36, 1] },
});

function ScrollReveal({ children, delay = 0, className = '' }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 0.61, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── animated counter ───────────────────────────────────── */
function AnimatedCount({ target, suffix = '' }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView || typeof target !== 'number') return;
    if (reduce) { setVal(target); return; }
    let start = 0;
    const duration = 1200;
    const step     = 16;
    const steps    = duration / step;
    const inc      = target / steps;
    const timer = setInterval(() => {
      start += inc;
      if (start >= target) { setVal(target); clearInterval(timer); }
      else setVal(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, target, reduce]);

  return <span ref={ref}>{val}{suffix}</span>;
}

/* ─── static data ────────────────────────────────────────── */
const STEPS = [
  {
    num: '01', title: 'Report',
    desc: 'Describe your lost or found item with photos, location, and details. Takes under 2 minutes.',
    Ill: Step1Illustration,
    bg: 'bg-[#F6F5F0]', border: 'border-[#E2E0D8]',
  },
  {
    num: '02', title: 'Discover',
    desc: "Browse community reports filtered by category, location, and date to find what you're looking for.",
    Ill: Step2Illustration,
    bg: 'bg-[#FBF8F3]', border: 'border-[#EDE7DC]',
  },
  {
    num: '03', title: 'Connect',
    desc: 'Submit a claim and message the reporter directly through our secure platform.',
    Ill: Step3Illustration,
    bg: 'bg-[#F4F3FA]', border: 'border-[#DDD9EF]',
  },
  {
    num: '04', title: 'Reunite',
    desc: 'Coordinate the handoff on campus and mark the item as resolved — another success story.',
    Ill: Step4Illustration,
    bg: 'bg-[#F0F7F4]', border: 'border-[#D5EAE2]',
  },
];

const FEATURES = [
  {
    icon: Shield, title: 'Verified community',
    desc: 'Only authenticated Addis Ababa University members can access the platform, keeping the community trustworthy.',
  },
  {
    icon: Zap, title: 'Fast reporting',
    desc: 'Report a lost or found item in under 2 minutes with our streamlined form.',
  },
  {
    icon: Smartphone, title: 'Works everywhere',
    desc: 'Fully responsive — use it on your phone between classes or at a desktop.',
  },
  {
    icon: Users, title: 'Direct connection',
    desc: 'No intermediaries. Connect directly with the person who found your item.',
  },
];

const MOCK_ITEMS = [
  { emoji: '🔑', title: 'Silver key ring, campus ID attached', loc: 'Main Library · 2h ago',      type: 'lost',  badgeCls: 'text-error bg-red-50 border-red-100'           },
  { emoji: '🎧', title: 'Black Sony headphones',               loc: 'Cafeteria · 5h ago',          type: 'found', badgeCls: 'text-success bg-emerald-50 border-emerald-100' },
  { emoji: '📒', title: 'Blue notebook, Calculus notes',       loc: 'Science Block C · 1d ago',    type: 'lost',  badgeCls: 'text-error bg-red-50 border-red-100'           },
];

/* ─── page component ─────────────────────────────────────── */
export default function LandingPage() {
  const [stats, setStats] = useState(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    api.get('/items/landing-stats')
      .then(({ data }) => setStats(data.data))
      .catch(() => {});
  }, []);

  return (
    <div className="bg-background overflow-x-hidden">

      {/* ══════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-[92vh] flex items-center overflow-hidden"
        style={{ backgroundColor: '#202C48' }}
      >
        {/* Background texture — muted blue radials instead of electric blue */}
        <div className="absolute inset-0" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                radial-gradient(circle at 15% 60%, rgba(130,152,199,0.20) 0%, transparent 55%),
                radial-gradient(circle at 85% 20%, rgba(197,184,226,0.12) 0%, transparent 50%),
                radial-gradient(circle at 50% 100%, rgba(20,28,48,0.70) 0%, transparent 60%)
              `,
            }}
          />
          {/* Subtle dot grid */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.035]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full py-24 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

            {/* ── Text side ─────────────────────────────── */}
            <div className="lg:py-28">
              {/* Eyebrow */}
              <motion.div
                {...fadeUp(0)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border mb-7 font-sans text-xs font-semibold tracking-wide"
                style={{
                  background: 'rgba(197,184,226,0.10)',
                  borderColor: 'rgba(197,184,226,0.25)',
                  color: '#C5B8E2',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#C5B8E2' }} />
                Addis Ababa University · 4 Kilo Campus
              </motion.div>

              {/* Headline — Lora serif */}
              <motion.h1
                {...fadeUp(0.08)}
                className="text-white mb-6"
                style={{
                  fontFamily: "'Lora', Georgia, serif",
                  fontSize:   'clamp(2.1rem, 4.5vw, 3.2rem)',
                  fontWeight: 600,
                  lineHeight: 1.12,
                  letterSpacing: '-0.02em',
                }}
              >
              One campus. One record.{' '}
              <em
              className="not-italic"
              style={{ color: '#C5B8E2' }}
              >
              Everything organized.
              </em>
              </motion.h1>

              {/* Sub-heading — Manrope */}
              <motion.p
                {...fadeUp(0.16)}
                className="font-sans text-lg leading-relaxed mb-9 max-w-lg"
                style={{ color: 'rgba(214,210,230,0.75)' }}
              >
                Lost and found information shouldn't be scattered across paper logs and Telegram groups.
Campus Lost & Found brings campus item records together in one organized, searchable platform.
              </motion.p>

              {/* CTAs */}
              <motion.div {...fadeUp(0.22)} className="flex flex-wrap gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-sans font-bold text-sm transition-all duration-150"
                  style={{ background: '#D6A76C', color: '#202C48' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#C89355'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = '#D6A76C'; }}
                >
                  Create Account <ArrowRight size={16} />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-sans font-semibold text-sm transition-all duration-150 backdrop-blur-sm"
                  style={{
                    background:   'rgba(255,255,255,0.08)',
                    border:       '1px solid rgba(255,255,255,0.18)',
                    color:        'rgba(255,255,255,0.88)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
                >
                  Sign in
                </Link>
              </motion.div>

              {/* Trust row */}
              <motion.div {...fadeUp(0.30)} className="flex items-center gap-3 mt-9">
                <div className="flex -space-x-2">
                  {['#8298C7', '#C5B8E2', '#D6A76C'].map((c, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full border-2 flex items-center justify-center font-sans text-xs font-bold text-white"
                      style={{ background: c, borderColor: '#202C48' }}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <p className="font-sans text-sm" style={{ color: 'rgba(197,184,226,0.65)' }}>
                 <span className="font-semibold" style={{ color: '#C5B8E2' }}>
                  Members & campus guests
                </span>
              {' '}· A shared campus community
                </p>
              </motion.div>
            </div>

            {/* ── Illustration side ──────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: reduce ? 0 : 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
              className="hidden lg:flex justify-center items-center"
            >
              <ClayStudent />
            </motion.div>
          </div>
        </div>

        {/* Bottom curve — matches new background token */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 56 L0 28 Q360 0 720 28 Q1080 56 1440 28 L1440 56 Z" fill="#F6F5F0" />
          </svg>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          STATS BAR
      ══════════════════════════════════════════════════════ */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-3 gap-4 sm:gap-8">
          {[
            { label: 'Active lost reports', value: stats?.totalLost,     numCls: 'text-error'        },
            { label: 'Found items waiting', value: stats?.totalFound,    numCls: 'text-success'      },
            { label: 'Items reunited',       value: stats?.totalResolved, numCls: 'text-muted-blue-300' },
          ].map(({ label, value, numCls }) => (
            <ScrollReveal
              key={label}
              className="card p-5 sm:p-7 text-center"
              style={{ borderColor: '#E2E0D8' }}
            >
              <div className={`text-3xl sm:text-4xl font-bold mb-1 font-sans ${numCls}`}>
                {typeof value === 'number'
                  ? <AnimatedCount target={value} suffix="+" />
                  : <span className="animate-pulse-soft text-text-secondary">—</span>
                }
              </div>
              <div className="text-xs sm:text-sm text-text-secondary font-sans font-medium leading-tight">
                {label}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════════════════ */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

          <ScrollReveal className="text-center mb-14">
            <span
              className="inline-block px-3.5 py-1 rounded-full border font-sans text-xs font-bold uppercase tracking-widest mb-5"
              style={{
                background:  'rgba(197,184,226,0.12)',
                borderColor: 'rgba(197,184,226,0.30)',
                color:       '#8298C7',
              }}
            >
              How it works
            </span>
            <h2
              className="text-text-primary mb-4"
              style={{ fontFamily: "'Lora', Georgia, serif", fontWeight: 600 }}
            >
              Four steps to reunion
            </h2>
            <p className="text-text-secondary font-sans text-base max-w-md mx-auto leading-relaxed">
              From reporting to reuniting, the whole process happens right here on campus.
            </p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {STEPS.map(({ num, title, desc, Ill, bg, border }, i) => (
              <ScrollReveal key={num} delay={i * 0.08}>
                <div
                  className={`rounded-xl border p-6 h-full flex flex-col gap-4 group hover:shadow-card-hover transition-shadow duration-200 ${bg} ${border}`}
                >
                  <div className="w-14 h-14 mx-auto">
                    <Ill />
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center font-sans text-[11px] font-bold flex-shrink-0"
                      style={{ background: '#202C48', color: '#C5B8E2' }}
                    >
                      {num}
                    </span>
                    <h3
                      className="text-text-primary"
                      style={{ fontFamily: "'Lora', Georgia, serif", fontWeight: 600, fontSize: '1rem' }}
                    >
                      {title}
                    </h3>
                  </div>
                  <p className="text-sm text-text-secondary font-sans leading-relaxed flex-1">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Step connector — desktop */}
          <div className="hidden lg:flex items-center justify-center mt-8" aria-hidden="true">
            {STEPS.map((_, i) => (
              <div key={i} className="flex items-center">
                <div
                  className="w-6 h-6 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: '#202C48', background: '#E2E0D8' }}
                >
                  <CheckCircle2 size={12} style={{ color: '#202C48' }} />
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className="w-[calc((100vw-10rem)/4)] max-w-[160px] h-px"
                    style={{ background: 'linear-gradient(to right, #202C48, #C5B8E2)' }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          WHY THIS PLATFORM
      ══════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28" style={{ background: '#F6F5F0' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Left — text */}
            <div>
              <ScrollReveal>
                <span
                  className="inline-block px-3.5 py-1 rounded-full border font-sans text-xs font-bold uppercase tracking-widest mb-5"
                  style={{
                    background:  'rgba(32,44,72,0.06)',
                    borderColor: 'rgba(32,44,72,0.12)',
                    color:       '#202C48',
                  }}
                >
                  Why choose us
                </span>
                <h2
                  className="text-text-primary mb-4"
                  style={{ fontFamily: "'Lora', Georgia, serif", fontWeight: 600 }}
                >
                  Built for the campus community
                </h2>
                <p className="text-text-secondary font-sans text-base leading-relaxed mb-9">
                  Every feature has been designed with one goal — making it effortless for
                  students, staff, and teachers at Addis Ababa University to report and
                  recover lost belongings on campus.
                </p>
              </ScrollReveal>

              <div className="grid sm:grid-cols-2 gap-4">
                {FEATURES.map(({ icon: Icon, title, desc }, i) => (
                  <ScrollReveal key={title} delay={i * 0.07}>
                    <div
                      className="flex gap-3.5 p-4 rounded-xl bg-surface border transition-all duration-200 hover:shadow-card"
                      style={{ borderColor: '#E2E0D8' }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(130,152,199,0.12)' }}
                      >
                        <Icon size={17} style={{ color: '#8298C7' }} />
                      </div>
                      <div>
                        <h4
                          className="text-text-primary mb-0.5"
                          style={{ fontFamily: "'Lora', Georgia, serif", fontWeight: 600, fontSize: '0.9rem' }}
                        >
                          {title}
                        </h4>
                        <p className="text-xs text-text-secondary font-sans leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Right — platform preview card */}
            <ScrollReveal delay={0.1}>
              <div className="relative">
                {/* Stacked card shadows */}
                <div
                  className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl"
                  style={{ background: 'rgba(32,44,72,0.06)', border: '1px solid rgba(32,44,72,0.08)' }}
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl"
                  style={{ background: 'rgba(32,44,72,0.09)', border: '1px solid rgba(32,44,72,0.10)' }}
                  aria-hidden="true"
                />

                {/* Main card */}
                <div
                  className="relative bg-surface rounded-2xl border overflow-hidden p-6"
                  style={{ borderColor: '#E2E0D8', boxShadow: '0 4px 20px rgba(32,44,72,0.09)' }}
                >
                  {/* Card header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: '#202C48' }}
                    >
                      <svg viewBox="0 0 20 20" fill="none" className="w-4.5 h-4.5">
                        <path d="M10 13 C10 13 5 11.5 4.5 7" stroke="#C5B8E2" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                        <path d="M10 13 C10 13 15 11.5 15.5 7" stroke="#C5B8E2" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                        <path d="M10 13 L10 7" stroke="#8298C7" strokeWidth="1.4" strokeLinecap="round" />
                        <path d="M6.5 5 A4 4 0 0 1 13.5 5" stroke="#D6A76C" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                        <circle cx="10" cy="5" r="1.2" fill="#D6A76C" />
                      </svg>
                    </div>
                    <div>
                      <p
                        className="text-sm text-text-primary"
                        style={{ fontFamily: "'Lora', Georgia, serif", fontWeight: 600 }}
                      >
                        Campus Lost &amp; Found
                      </p>
                      <p className="text-xs text-text-secondary font-sans mt-0.5">
                        4 Kilo Campus · Verified platform
                      </p>
                    </div>
                  </div>

                  {/* Mock item rows */}
                  {MOCK_ITEMS.map(({ emoji, title, loc, type, badgeCls }) => (
                    <div
                      key={title}
                      className="flex items-center gap-3 p-3 rounded-xl border mb-2.5 last:mb-0 transition-colors duration-150"
                      style={{ borderColor: '#E2E0D8' }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: '#F6F5F0' }}
                      >
                        {emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-text-primary truncate font-sans">{title}</p>
                        <p className="text-[11px] text-text-secondary truncate font-sans">{loc}</p>
                      </div>
                      <span className={`text-[10px] font-bold font-sans px-2 py-0.5 rounded-full border flex-shrink-0 capitalize ${badgeCls}`}>
                        {type}
                      </span>
                    </div>
                  ))}

                  <div className="mt-4 pt-4 border-t flex items-center justify-between" style={{ borderColor: '#E2E0D8' }}>
                    <p className="text-xs text-text-secondary font-sans">Sign in to view full details</p>
                    <div className="flex items-center gap-1 text-xs font-semibold font-sans" style={{ color: '#8298C7' }}>
                      Get access <ArrowRight size={12} />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════════════════ */}
      <section className="py-10 pb-24" style={{ background: '#F6F5F0' }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <ScrollReveal>
            <div
              className="relative overflow-hidden rounded-2xl px-8 py-14 md:px-14 md:py-16 text-center"
              style={{ background: '#202C48' }}
            >
              {/* Background glow — muted blue */}
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 50% 110%, #8298C7 0%, transparent 65%)' }}
                aria-hidden="true"
              />

              <div className="relative">
                <span
                  className="inline-block px-3.5 py-1 rounded-full border font-sans text-xs font-bold uppercase tracking-widest mb-6"
                  style={{
                    background:  'rgba(197,184,226,0.10)',
                    borderColor: 'rgba(197,184,226,0.22)',
                    color:       '#C5B8E2',
                  }}
                >
                  Join today
                </span>

                <h2
                  className="text-white mb-5 max-w-xl mx-auto"
                  style={{
                    fontFamily:    "'Lora', Georgia, serif",
                    fontWeight:    600,
                    fontSize:      'clamp(1.6rem, 3.5vw, 2.2rem)',
                    lineHeight:    1.2,
                    letterSpacing: '-0.02em',
                  }}
                >
                  Ready to help reunite your campus community?
                </h2>

                <p
                  className="font-sans text-base mb-9 max-w-lg mx-auto leading-relaxed"
                  style={{ color: 'rgba(197,184,226,0.70)' }}
                >
                  Create your free account using your institutional email and start
                  helping the community in minutes.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-sans font-bold text-sm transition-all duration-150"
                    style={{ background: '#D6A76C', color: '#202C48' }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#C89355'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#D6A76C'; }}
                  >
                    Create free account <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-sans font-semibold text-sm transition-all duration-150"
                    style={{
                      background:   'rgba(255,255,255,0.07)',
                      border:       '1px solid rgba(255,255,255,0.16)',
                      color:        'rgba(255,255,255,0.84)',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.13)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; }}
                  >
                    Already have an account? Sign in
                  </Link>
                </div>

                <p className="font-sans text-xs mt-6" style={{ color: 'rgba(130,152,199,0.55)' }}>
                  Requires an @aau.edu.et institutional email address
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
