import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { pageVariants } from '../animations/variants';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-background cyber-grid flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <Link to="/" className="flex items-center justify-center gap-3 mb-8">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary to-cyan">
            <ShieldCheck size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text-white">SecureVision AI</h1>
            <p className="text-xs text-cyan font-medium tracking-wider uppercase">Cloud Security Platform</p>
          </div>
        </Link>

        <motion.div variants={pageVariants} initial="initial" animate="animate">
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;
