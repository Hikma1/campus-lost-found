import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const variants = {
  error:   { bg: 'bg-red-50 border-red-100',   text: 'text-error',   icon: AlertCircle,     iconColor: 'text-error' },
  success: { bg: 'bg-emerald-50 border-emerald-100', text: 'text-success', icon: CheckCircle2, iconColor: 'text-success' },
  info:    { bg: 'bg-blue-50 border-blue-100',  text: 'text-blue-700', icon: Info,           iconColor: 'text-blue-500' },
};

export default function Alert({ type = 'error', message, onDismiss }) {
  if (!message) return null;
  const { bg, text, icon: Icon, iconColor } = variants[type] || variants.error;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2 }}
        className={`flex items-start gap-3 px-4 py-3 rounded-xl border ${bg}`}
      >
        <Icon size={16} className={`${iconColor} flex-shrink-0 mt-0.5`} />
        <p className={`text-sm font-medium flex-1 ${text}`}>{message}</p>
        {onDismiss && (
          <button onClick={onDismiss} className={`${text} opacity-60 hover:opacity-100 transition-opacity`}>
            <X size={14} />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
