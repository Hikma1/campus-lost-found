import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import AuthShell from '../components/ui/AuthShell.jsx';
import FormField from '../components/ui/FormField.jsx';
import Alert from '../components/ui/Alert.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { ApiError } from '../lib/api.js';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const from      = location.state?.from?.pathname || '/dashboard';

  const [form,        setForm]        = useState({ email: '', password: '' });
  const [showPass,    setShowPass]    = useState(false);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setFieldErrors((e) => ({ ...e, [key]: '' }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    if (!form.email)    return setFieldErrors({ email: 'Email is required.' });
    if (!form.password) return setFieldErrors({ password: 'Password is required.' });

    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(from, { replace: true });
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

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to access the AAU Lost & Found platform"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Alert message={error} type="error" onDismiss={() => setError('')} />

        <FormField label="Email address" error={fieldErrors.email} required>
          <div className="relative">
            <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            <input
              type="email"
              value={form.email}
              onChange={(e) => set('email', e.target.value)}
              placeholder="yourname@aau.edu.et"
              className={`input pl-10 ${fieldErrors.email ? 'border-error focus:ring-error/20 focus:border-error' : ''}`}
              autoComplete="email"
              autoFocus
            />
          </div>
        </FormField>

        <FormField label="Password" error={fieldErrors.password} required>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            <input
              type={showPass ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => set('password', e.target.value)}
              placeholder="Enter your password"
              className={`input pl-10 pr-10 ${fieldErrors.password ? 'border-error' : ''}`}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPass((s) => !s)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
            >
              {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </FormField>

        <div className="flex justify-end -mt-2">
          <Link to="/forgot-password" className="text-xs text-blue-500 font-medium hover:text-blue-700 transition-colors">
            Forgot password?
          </Link>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 text-sm gap-2">
          {loading ? <LoadingSpinner size="sm" /> : <><span>Sign in</span><ArrowRight size={15} /></>}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
        <div className="relative flex justify-center"><span className="bg-background px-3 text-xs text-text-secondary">New to the platform?</span></div>
      </div>

      <Link to="/register" className="btn-secondary w-full justify-center text-sm">
        Create an account
      </Link>
    </AuthShell>
  );
}
