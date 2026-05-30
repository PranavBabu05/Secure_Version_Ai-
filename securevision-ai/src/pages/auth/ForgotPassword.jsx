import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Loader2 } from 'lucide-react';
import { validateEmail } from '../../utils/helpers';
import AlertBanner from '../../components/AlertBanner';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!validateEmail(email)) return setError('Please enter a valid email address');

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => navigate('/verify-otp'), 2000);
    }, 1500);
  };

  return (
    <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Link to="/login" className="inline-flex items-center gap-2 text-sm text-text-gray hover:text-text-white mb-4 transition-colors">
        <ArrowLeft size={16} /> Back to login
      </Link>
      <h2 className="text-2xl font-bold text-text-white mb-2">Forgot Password</h2>
      <p className="text-text-gray text-sm mb-6">Enter your email and we'll send you a verification code</p>

      {error && <AlertBanner type="error" message={error} onClose={() => setError('')} visible={!!error} />}
      {success && <AlertBanner type="success" message="Verification code sent to your email!" visible={success} />}

      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        <div>
          <label className="text-sm font-medium text-text-gray mb-1.5 block">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-gray" size={18} />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field pl-10" placeholder="admin@securevision.ai" required />
          </div>
        </div>
        <button type="submit" disabled={loading || success} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading ? <Loader2 size={20} className="animate-spin" /> : 'Send Verification Code'}
        </button>
      </form>
    </motion.div>
  );
};

export default ForgotPassword;
