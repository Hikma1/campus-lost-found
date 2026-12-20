import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye, EyeOff, Mail, Lock, User, Phone, IdCard,
  CheckCircle2, ArrowRight, GraduationCap, UserCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext.jsx';
import AuthShell from '../components/ui/AuthShell.jsx';
import FormField from '../components/ui/FormField.jsx';
import Alert from '../components/ui/Alert.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { ApiError } from '../lib/api.js';
import { AAU_EMAIL_DOMAIN } from '../lib/constants.js';

const passwordRules = [
  { test: (p) => p.length >= 8,   label: 'At least 8 characters' },
  { test: (p) => /[A-Z]/.test(p), label: 'One uppercase letter'  },
  { test: (p) => /[0-9]/.test(p), label: 'One number'            },
];

/* ─────────────────────────────────────────────────────────────
   Step 0 — Account type selector
───────────────────────────────────────────────────────────── */
function AccountTypeSelector() {
  const navigate = useNavigate();
  return (
    <AuthShell
      title="Create your account"
      subtitle="Choose the type of account that fits you"
    >
      <div className="space-y-3">
        {/* AAU Member */}
        <button
          onClick={() => navigate('/register', { state: { step: 'form' } })}
          className="w-full text-left p-5 rounded-xl border-2 border-border bg-surface hover:border-navy hover:bg-navy/[0.02] transition-all duration-150 group"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: 'rgba(32,44,72,0.08)' }}>
              <GraduationCap size={18} style={{ color: '#202C48' }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-text-primary font-sans text-sm mb-0.5">
                AAU Community Member
              </p>
              <p className="text-xs text-text-secondary font-sans leading-relaxed">
                Students, teachers, and university staff with an{' '}
                <span className="font-semibold text-text-primary">@{AAU_EMAIL_DOMAIN}</span> email address.
              </p>
            </div>
            <ArrowRight size={16} className="text-text-secondary group-hover:text-navy transition-colors mt-1 flex-shrink-0" />
          </div>
        </button>

        {/* Campus Guest */}
        <button
          onClick={() => navigate('/register/guest')}
          className="w-full text-left p-5 rounded-xl border-2 border-border bg-surface hover:border-navy hover:bg-navy/[0.02] transition-all duration-150 group"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: 'rgba(214,167,108,0.12)' }}>
              <UserCircle size={18} style={{ color: '#D6A76C' }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-text-primary font-sans text-sm mb-0.5">
                Campus Guest
              </p>
              <p className="text-xs text-text-secondary font-sans leading-relaxed">
                Visitors and others without an AAU email. Any valid email address accepted.
                A phone number is required.
              </p>
            </div>
            <ArrowRight size={16} className="text-text-secondary group-hover:text-navy transition-colors mt-1 flex-shrink-0" />
          </div>
        </button>
      </div>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
        <div className="relative flex justify-center">
          <span className="bg-background px-3 text-xs text-text-secondary font-sans">Already registered?</span>
        </div>
      </div>
      <Link to="/login" className="btn-secondary w-full justify-center text-sm">
        Sign in to your account
      </Link>
    </AuthShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   Step 1 — AAU Member form
───────────────────────────────────────────────────────────── */
function MemberForm() {
  const { register } = useAuth();
  const navigate     = useNavigate();

  const [form, setForm] = useState({ email: '', fullName: '', password: '', aauId: '', phoneNumber: '' });
  const [showPass,    setShowPass]    = useState(false);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [success,     setSuccess]     = useState(false);

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setFieldErrors((e) => ({ ...e, [key]: '' }));
    setError('');
  };

  const emailDomainError =
    form.email && form.email.includes('@') && !form.email.endsWith(`@${AAU_EMAIL_DOMAIN}`)
      ? `Only @${AAU_EMAIL_DOMAIN} addresses are accepted`
      : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setLoading(true);
    try {
      await register({ ...form, aauId: form.aauId || null, phoneNumber: form.phoneNumber || null });
      setSuccess(true);
    } catch (err) {
      if (err instanceof ApiError && err.errors?.length) {
        const fe = {};
        err.errors.forEach(({ field, message }) => { fe[field] = message; });
        setFieldErrors(fe);
      } else {
        setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <AuthShell title="Check your email" subtitle="Almost there">
        <SuccessBanner email={form.email} onRetry={() => setSuccess(false)} onLogin={() => navigate('/login')} />
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="AAU Community Member"
      subtitle={`Register with your @${AAU_EMAIL_DOMAIN} institutional email`}
      wide
    >
      {/* Back link */}
      <button
        onClick={() => navigate('/register')}
        className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary mb-6 font-sans transition-colors"
      >
        ← Choose a different account type
      </button>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Alert message={error} type="error" onDismiss={() => setError('')} />

        <FormField label="Full name" error={fieldErrors.fullName} required>
          <div className="relative">
            <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            <input type="text" value={form.fullName} onChange={(e) => set('fullName', e.target.value)}
              placeholder="Abebe Kebede" className={`input pl-10 ${fieldErrors.fullName ? 'border-error' : ''}`}
              autoComplete="name" autoFocus />
          </div>
        </FormField>

        <FormField
          label="Institutional email"
          error={fieldErrors.email || emailDomainError}
          hint={!fieldErrors.email && !emailDomainError ? `Must end with @${AAU_EMAIL_DOMAIN}` : ''}
          required
        >
          <div className="relative">
            <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)}
              placeholder={`yourname@${AAU_EMAIL_DOMAIN}`}
              className={`input pl-10 ${(fieldErrors.email || emailDomainError) ? 'border-error' : ''}`}
              autoComplete="email" />
          </div>
        </FormField>

        <FormField label="Password" error={fieldErrors.password} required>
          <PasswordInput value={form.password} onChange={(v) => set('password', v)}
            showPass={showPass} onToggle={() => setShowPass((s) => !s)}
            error={!!fieldErrors.password} />
        </FormField>

        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label="AAU ID" error={fieldErrors.aauId} hint="Optional">
            <div className="relative">
              <IdCard size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
              <input type="text" value={form.aauId} onChange={(e) => set('aauId', e.target.value)}
                placeholder="UGR/XXXX/XX" className={`input pl-10 ${fieldErrors.aauId ? 'border-error' : ''}`} />
            </div>
          </FormField>
          <FormField label="Phone number" error={fieldErrors.phoneNumber} hint="Optional">
            <div className="relative">
              <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
              <input type="tel" value={form.phoneNumber} onChange={(e) => set('phoneNumber', e.target.value)}
                placeholder="+251 9XX XXX XXX" className={`input pl-10 ${fieldErrors.phoneNumber ? 'border-error' : ''}`}
                autoComplete="tel" />
            </div>
          </FormField>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 mt-1 gap-2">
          {loading ? <LoadingSpinner size="sm" /> : <><span>Create account</span><ArrowRight size={15} /></>}
        </button>
        <p className="text-center text-xs text-text-secondary font-sans">
          By registering you agree to use this platform responsibly.
        </p>
      </form>

      <Divider />
      <Link to="/login" className="btn-secondary w-full justify-center text-sm">Sign in to your account</Link>
    </AuthShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main export — selector or member form depending on state
───────────────────────────────────────────────────────────── */
export default function RegisterPage() {
  const [showForm, setShowForm] = useState(false);

  if (showForm) return <MemberForm />;

  return (
    <AuthShell
      title="Create your account"
      subtitle="Choose the type of account that fits you"
    >
      <div className="space-y-3">
        {/* AAU Member option */}
        <button
          onClick={() => setShowForm(true)}
          className="w-full text-left p-5 rounded-xl border-2 border-border bg-surface hover:border-navy hover:bg-navy/[0.02] transition-all duration-150 group"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: 'rgba(32,44,72,0.08)' }}>
              <GraduationCap size={18} style={{ color: '#202C48' }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-text-primary font-sans text-sm mb-0.5">
                AAU Community Member
              </p>
              <p className="text-xs text-text-secondary font-sans leading-relaxed">
                Students, teachers, and university staff with an{' '}
                <span className="font-semibold text-text-primary">@{AAU_EMAIL_DOMAIN}</span> email address.
              </p>
            </div>
            <ArrowRight size={16} className="text-text-secondary group-hover:text-navy transition-colors mt-1 flex-shrink-0" />
          </div>
        </button>

        {/* Campus Guest option */}
        <Link
          to="/register/guest"
          className="block w-full text-left p-5 rounded-xl border-2 border-border bg-surface hover:border-gold hover:bg-gold/[0.02] transition-all duration-150 group"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: 'rgba(214,167,108,0.12)' }}>
              <UserCircle size={18} style={{ color: '#D6A76C' }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-text-primary font-sans text-sm mb-0.5">Campus Guest</p>
              <p className="text-xs text-text-secondary font-sans leading-relaxed">
                Visitors and others without an AAU email. Any valid email accepted.
                A phone number is required.
              </p>
            </div>
            <ArrowRight size={16} className="text-text-secondary group-hover:text-gold transition-colors mt-1 flex-shrink-0" />
          </div>
        </Link>
      </div>

      <Divider />
      <Link to="/login" className="btn-secondary w-full justify-center text-sm">
        Sign in to your account
      </Link>
    </AuthShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   Shared sub-components
───────────────────────────────────────────────────────────── */
export function PasswordInput({ value, onChange, showPass, onToggle, error }) {
  return (
    <div>
      <div className="relative">
        <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
        <input
          type={showPass ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Create a strong password"
          className={`input pl-10 pr-10 ${error ? 'border-error' : ''}`}
          autoComplete="new-password"
        />
        <button type="button" onClick={onToggle}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors">
          {showPass
            ? <EyeOff size={15} />
            : <Eye size={15} />}
        </button>
      </div>
      {value && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
          {passwordRules.map(({ test, label }) => (
            <span key={label}
              className={`text-[11px] flex items-center gap-1 transition-colors font-sans ${test(value) ? 'text-success' : 'text-text-secondary'}`}>
              <span className="font-bold">{test(value) ? '✓' : '·'}</span> {label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function SuccessBanner({ email, onRetry, onLogin }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center text-center gap-5 py-4"
    >
      <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
        <CheckCircle2 size={32} className="text-success" />
      </div>
      <div>
        <h3 className="font-semibold text-text-primary text-lg mb-2 font-serif">
          Registration successful!
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed max-w-sm font-sans">
          We sent a verification link to{' '}
          <strong className="text-text-primary">{email}</strong>.
          Click it to activate your account.
        </p>
      </div>
      <button onClick={onLogin} className="btn-primary w-full justify-center gap-2">
        Go to sign in <ArrowRight size={15} />
      </button>
      <p className="text-xs text-text-secondary font-sans">
        Didn't receive it?{' '}
        <button className="text-muted-blue-300 font-medium hover:text-muted-blue-400 transition-colors" onClick={onRetry}>
          Try again
        </button>
      </p>
    </motion.div>
  );
}

export function Divider() {
  return (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
      <div className="relative flex justify-center">
        <span className="bg-background px-3 text-xs text-text-secondary font-sans">Already registered?</span>
      </div>
    </div>
  );
}
