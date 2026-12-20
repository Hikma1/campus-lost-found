import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md"
      >
        <div className="text-8xl mb-6 select-none">🔍</div>
        <h1 className="text-4xl font-bold text-text-primary mb-3">404</h1>
        <h2 className="text-xl font-semibold text-text-primary mb-3">Page not found</h2>
        <p className="text-text-secondary text-sm leading-relaxed mb-8">
          Looks like this page got lost too. Let's get you back to finding things.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="btn-primary px-7">Go home</Link>
          <Link to="/browse" className="btn-secondary px-7">Browse items</Link>
        </div>
      </motion.div>
    </div>
  );
}
