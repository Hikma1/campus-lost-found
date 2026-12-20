import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import AuthShell from '../components/ui/AuthShell.jsx';
import FormField from '../components/ui/FormField.jsx';
import Alert from '../components/ui/Alert.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import api, { ApiError } from '../lib/api.js';

export default function ForgotPasswordPage() {
  const [email,   setEmail]   = useState('');
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [sent,    setSent]    = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return setError('Please enter your email address.');
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/forgot-password', { email });
      setSent(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <AuthShell title="Check your inbox" subtitle="Reset link sent">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center text-center gap-5 py-4"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
            <CheckCircle2 size={32} className="text-success" />
          </div>
          <div>
            <h3 className="font-bold text-text-primary text-lg mb-2">Email sent!</h3>
            <p className="text-sm text-text-secondary leading-relaxed max-w-sm">
              If <strong className="text-text-primary">{email}</strong> is registered,
              you'll receive a reset link shortly. Check your spam folder too.
            </p>
          </div>
          <Link to="/login" className="btn-secondary w-full justify-center gap-2">
            <ArrowLeft size={15} /> Back to sign in
          </Link>
        </motion.div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your AAU email and we'll send a reset link"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Alert message={error} type="error" onDismiss={() => setError('')} />

        <FormField label="Email address" required>
          <div className="relative">
            <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              placeholder="yourname@aau.edu.et"
              className="input pl-10"
              autoFocus
            />
          </div>
        </FormField>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
          {loading ? <LoadingSpinner size="sm" /> : 'Send reset link'}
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
