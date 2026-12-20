import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, Loader2, ArrowRight } from 'lucide-react';
import AuthShell from '../components/ui/AuthShell.jsx';
import api, { ApiError } from '../lib/api.js';

export default function VerifyEmailPage() {
  const [params]  = useSearchParams();
  const token     = params.get('token');
  const [status,  setStatus]  = useState('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) { setStatus('error'); setMessage('No verification token found. Please use the link from your email.'); return; }

    api.get(`/auth/verify-email?token=${encodeURIComponent(token)}`)
      .then(({ data }) => { setStatus('success'); setMessage(data.message); })
      .catch((err)    => { setStatus('error');   setMessage(err instanceof ApiError ? err.message : 'Verification failed. Please try again.'); });
  }, [token]);

  return (
    <AuthShell title="Email Verification" subtitle="Verifying your account">
      <motion.div
        key={status}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col items-center text-center gap-5 py-4"
      >
        {status === 'loading' && (
          <>
            <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center">
              <Loader2 size={32} className="text-blue-500 animate-spin" />
            </div>
            <p className="text-sm text-text-secondary">Verifying your email address…</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
              <CheckCircle2 size={32} className="text-success" />
            </div>
            <div>
              <h3 className="font-bold text-text-primary text-lg mb-2">Email verified!</h3>
              <p className="text-sm text-text-secondary leading-relaxed max-w-sm">{message}</p>
            </div>
            <Link to="/login" className="btn-primary w-full justify-center gap-2">
              Sign in to your account <ArrowRight size={15} />
            </Link>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center">
              <XCircle size={32} className="text-error" />
            </div>
            <div>
              <h3 className="font-bold text-text-primary text-lg mb-2">Verification failed</h3>
              <p className="text-sm text-text-secondary leading-relaxed max-w-sm">{message}</p>
            </div>
            <div className="flex flex-col gap-2 w-full">
              <Link to="/register" className="btn-primary w-full justify-center">Register again</Link>
              <Link to="/login"    className="btn-secondary w-full justify-center">Sign in</Link>
            </div>
          </>
        )}
      </motion.div>
    </AuthShell>
  );
}
