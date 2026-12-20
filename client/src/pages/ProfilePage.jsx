import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, IdCard, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import FormField from '../components/ui/FormField.jsx';
import Alert from '../components/ui/Alert.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import api, { ApiError } from '../lib/api.js';
import { getInitials } from '../lib/utils.js';

const passwordRules = [
  { test: (p) => p.length >= 8, label: 'At least 8 characters' },
  { test: (p) => /[A-Z]/.test(p), label: 'One uppercase letter' },
  { test: (p) => /[0-9]/.test(p), label: 'One number' },
];

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();

  const [profile, setProfile] = useState({
    fullName: user?.fullName || '',
    phoneNumber: user?.phoneNumber || '',
  });
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState(false);

  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [passLoading, setPassLoading] = useState(false);
  const [passError, setPassError] = useState('');
  const [passSuccess, setPassSuccess] = useState(false);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileError('');
    setProfileSuccess(false);
    try {
      await api.patch('/users/profile', {
        fullName: profile.fullName,
        phoneNumber: profile.phoneNumber || null,
      });
      await refreshUser();
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    } catch (err) {
      setProfileError(err instanceof ApiError ? err.message : 'Failed to update profile.');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPassLoading(true);
    setPassError('');
    setPassSuccess(false);
    try {
      await api.post('/users/change-password', passwords);
      setPassSuccess(true);
      setPasswords({ currentPassword: '', newPassword: '' });
      setTimeout(() => setPassSuccess(false), 4000);
    } catch (err) {
      setPassError(err instanceof ApiError ? err.message : 'Failed to change password.');
    } finally {
      setPassLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-text-primary mb-8">Profile Settings</h1>

        {/* Avatar + identity */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 mb-5"
        >
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
            <div className="w-16 h-16 rounded-2xl bg-navy flex items-center justify-center flex-shrink-0">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.fullName} className="w-16 h-16 rounded-2xl object-cover" />
              ) : (
                <span className="text-xl font-bold text-white">{getInitials(user?.fullName)}</span>
              )}
            </div>
            <div>
              <h2 className="font-bold text-text-primary">{user?.fullName}</h2>
              <p className="text-sm text-text-secondary">{user?.email}</p>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[11px] font-semibold capitalize">
                {user?.userType?.replace('_', ' ')}
              </span>
            </div>
          </div>

          {/* Read-only fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="label text-xs flex items-center gap-1.5">
                <Mail size={12} className="text-text-secondary" /> Email
              </label>
              <div className="input bg-background text-text-secondary text-sm">{user?.email}</div>
            </div>
            {user?.aauId && (
              <div>
                <label className="label text-xs flex items-center gap-1.5">
                  <IdCard size={12} className="text-text-secondary" /> AAU ID
                </label>
                <div className="input bg-background text-text-secondary text-sm">{user.aauId}</div>
              </div>
            )}
          </div>

          {/* Editable fields */}
          <form onSubmit={handleProfileSave} className="space-y-4">
            <Alert message={profileError} type="error" onDismiss={() => setProfileError('')} />
            {profileSuccess && (
              <Alert type="success" message="Profile updated successfully." />
            )}

            <FormField label="Full name" required>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
                <input
                  type="text"
                  value={profile.fullName}
                  onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
                  className="input pl-10"
                  maxLength={100}
                />
              </div>
            </FormField>

            <FormField label="Phone number" hint="Optional">
              <div className="relative">
                <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
                <input
                  type="tel"
                  value={profile.phoneNumber}
                  onChange={(e) => setProfile((p) => ({ ...p, phoneNumber: e.target.value }))}
                  placeholder="+251 9XX XXX XXX"
                  className="input pl-10"
                />
              </div>
            </FormField>

            <button type="submit" disabled={profileLoading} className="btn-primary">
              {profileLoading ? <LoadingSpinner size="sm" /> : 'Save changes'}
            </button>
          </form>
        </motion.div>

        {/* Change password */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-6"
        >
          <h3 className="font-semibold text-text-primary mb-1 flex items-center gap-2">
            <Lock size={16} className="text-text-secondary" /> Change Password
          </h3>
          <p className="text-xs text-text-secondary mb-5">
            Choose a strong password that you don't use elsewhere.
          </p>

          <form onSubmit={handlePasswordChange} className="space-y-4">
            <Alert message={passError} type="error" onDismiss={() => setPassError('')} />
            {passSuccess && (
              <Alert type="success" message="Password changed successfully." />
            )}

            <FormField label="Current password" required>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
                <input
                  type={showCurrent ? 'text' : 'password'}
                  value={passwords.currentPassword}
                  onChange={(e) => setPasswords((p) => ({ ...p, currentPassword: e.target.value }))}
                  className="input pl-10 pr-10"
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowCurrent((s) => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors">
                  {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </FormField>

            <FormField label="New password" required>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
                <input
                  type={showNew ? 'text' : 'password'}
                  value={passwords.newPassword}
                  onChange={(e) => setPasswords((p) => ({ ...p, newPassword: e.target.value }))}
                  className="input pl-10 pr-10"
                  autoComplete="new-password"
                />
                <button type="button" onClick={() => setShowNew((s) => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors">
                  {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {passwords.newPassword && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5">
                  {passwordRules.map(({ test, label }) => (
                    <span key={label} className={`text-[11px] flex items-center gap-1 ${test(passwords.newPassword) ? 'text-success' : 'text-text-secondary'}`}>
                      <span>{test(passwords.newPassword) ? '✓' : '·'}</span> {label}
                    </span>
                  ))}
                </div>
              )}
            </FormField>

            <button type="submit" disabled={passLoading} className="btn-primary">
              {passLoading ? <LoadingSpinner size="sm" /> : 'Update password'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
