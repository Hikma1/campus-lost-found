import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, User, Phone, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import AuthShell from '../components/ui/AuthShell.jsx';
import FormField from '../components/ui/FormField.jsx';
import Alert from '../components/ui/Alert.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { ApiError } from '../lib/api.js';
import { PasswordInput, SuccessBanner, Divider } from './RegisterPage.jsx';

export default function RegisterGuestPage() {
  const { registerGuest } = useAuth();
  const navigate          = useNavigate();

  const [form, setForm] = useState({ email: '', fullName: '', password: '', phoneNumber: '' });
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setLoading(true);
    try {
      await registerGuest(form);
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
      title="Campus Guest"
      subtitle="Register with any valid email address. A phone number is required."
      wide
    >
      {/* Back link */}
      <button
        onClick={() => navigate('/register')}
        className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary mb-6 font-sans transition-colors"
      >
        ← Choose a different account type
      </button>

      {/* Guest notice */}
      <div
        className="flex items-start gap-3 px-4 py-3 rounded-lg mb-5"
        style={{ background: 'rgba(214,167,108,0.10)', border: '1px solid rgba(214,167,108,0.25)' }}
      >
        <span className="text-base flex-shrink-0 mt-0.5">👋</span>
        <p className="text-xs text-text-secondary font-sans leading-relaxed">
          Campus guests have equal access to browse, report, and claim items.
          Your phone number helps the community reach you when your item is found.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Alert message={error} type="error" onDismiss={() => setError('')} />

        <FormField label="Full name" error={fieldErrors.fullName} required>
          <div className="relative">
            <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            <input type="text" value={form.fullName} onChange={(e) => set('fullName', e.target.value)}
              placeholder="Your full name"
              className={`input pl-10 ${fieldErrors.fullName ? 'border-error' : ''}`}
              autoComplete="name" autoFocus />
          </div>
        </FormField>

        <FormField
          label="Email address"
          error={fieldErrors.email}
          hint="Any valid email address is accepted"
          required
        >
          <div className="relative">
            <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)}
              placeholder="you@example.com"
              className={`input pl-10 ${fieldErrors.email ? 'border-error' : ''}`}
              autoComplete="email" />
          </div>
        </FormField>

        <FormField label="Phone number" error={fieldErrors.phoneNumber} required>
          <div className="relative">
            <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            <input type="tel" value={form.phoneNumber} onChange={(e) => set('phoneNumber', e.target.value)}
              placeholder="+251 9XX XXX XXX"
              className={`input pl-10 ${fieldErrors.phoneNumber ? 'border-error' : ''}`}
              autoComplete="tel" />
          </div>
        </FormField>

        <FormField label="Password" error={fieldErrors.password} required>
          <PasswordInput
            value={form.password}
            onChange={(v) => set('password', v)}
            showPass={showPass}
            onToggle={() => setShowPass((s) => !s)}
            error={!!fieldErrors.password}
          />
        </FormField>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 mt-1 gap-2">
          {loading ? <LoadingSpinner size="sm" /> : <><span>Create guest account</span><ArrowRight size={15} /></>}
        </button>
        <p className="text-center text-xs text-text-secondary font-sans">
          By registering you agree to use this platform responsibly.
        </p>
      </form>

      <Divider />
      <Link to="/login" className="btn-secondary w-full justify-center text-sm">
        Sign in to your account
      </Link>
    </AuthShell>
  );
}
