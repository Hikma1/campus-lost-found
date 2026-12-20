import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, CheckCircle2, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import AuthShell from '../components/ui/AuthShell.jsx';
import FormField from '../components/ui/FormField.jsx';
import Alert from '../components/ui/Alert.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import api, { ApiError } from '../lib/api.js';

const passwordRules = [
  { test: (p) => p.length >= 8,   label: 'At least 8 characters' },
  { test: (p) => /[A-Z]/.test(p), label: 'One uppercase letter'  },
  { test: (p) => /[0-9]/.test(p), label: 'One number'            },
];

export default function ResetPasswordPage() {
  const [params]   = useSearchParams();
  const navigate   = useNavigate();
  const token      = params.get('token');

  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');
  const [done,     setDone]     = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token)    return setError('Invalid reset link. Please request a new one.');
    if (!password) return setError('Please enter a new password.');
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/reset-password', { token, password });
      setDone(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <AuthShell title="Password updated" subtitle="You're all set">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center text-center gap-5 py-4"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
            <CheckCircle2 size={32} className="text-success" />
          </div>
          <div>
            <h3 className="font-bold text-text-primary text-lg mb-2">Password reset!</h3>
            <p className="text-sm text-text-secondary">You can now sign in with your new password.</p>
          </div>
          <button onClick={() => navigate('/login')} className="btn-primary w-full justify-center">
            Sign in now
          </button>
        </motion.div>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Set new password" subtitle="Choose a strong password for your account">
      <form onSubmit={handleSubmit} className="space-y-5">
        <Alert message={error} type="error" onDismiss={() => setError('')} />

        <FormField label="New password" required>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              placeholder="Create a strong password"
              className="input pl-10 pr-10"
              autoFocus
            />
            <button type="button" onClick={() => setShowPass((s) => !s)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors">
              {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {password && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
              {passwordRules.map(({ test, label }) => (
                <span key={label} className={`text-[11px] flex items-center gap-1 ${test(password) ? 'text-success' : 'text-text-secondary'}`}>
                  <span className="font-bold">{test(password) ? '✓' : '·'}</span> {label}
                </span>
              ))}
            </div>
          )}
        </FormField>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
          {loading ? <LoadingSpinner size="sm" /> : 'Update password'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors">
          <ArrowLeft size={14} /> Back to sign in
        </Link>
      </div>
    </AuthShell>
  );
}
