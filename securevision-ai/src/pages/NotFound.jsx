import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldOff, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background cyber-grid flex items-center justify-center p-4">
      <motion.div className="text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="inline-flex p-4 rounded-2xl bg-danger/10 mb-6">
          <ShieldOff size={48} className="text-danger" />
        </div>
        <h1 className="text-6xl font-bold text-text-white mb-2">404</h1>
        <h2 className="text-xl font-semibold text-text-gray mb-4">Page Not Found</h2>
        <p className="text-text-gray mb-8 max-w-md">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <Home size={18} /> Back to Home
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
