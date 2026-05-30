import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';
import AlertBanner from '../../components/AlertBanner';

const OTPVerification = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const code = otp.join('');
    if (code.length !== 6) return setError('Please enter the complete 6-digit code');

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/login');
    }, 1500);
  };

  return (
    <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Link to="/forgot-password" className="inline-flex items-center gap-2 text-sm text-text-gray hover:text-text-white mb-4 transition-colors">
        <ArrowLeft size={16} /> Back
      </Link>
      <h2 className="text-2xl font-bold text-text-white mb-2">Verify OTP</h2>
      <p className="text-text-gray text-sm mb-6">Enter the 6-digit code sent to your email</p>

      {error && <AlertBanner type="error" message={error} onClose={() => setError('')} visible={!!error} />}

      <form onSubmit={handleSubmit} className="space-y-6 mt-4">
        <div className="flex justify-center gap-3">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-12 h-14 text-center text-xl font-bold input-field !px-0"
            />
          ))}
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading ? <Loader2 size={20} className="animate-spin" /> : 'Verify Code'}
        </button>
        <p className="text-center text-sm text-text-gray">
          Didn't receive the code? <button type="button" className="text-primary hover:text-cyan font-medium">Resend</button>
        </p>
      </form>
    </motion.div>
  );
};

export default OTPVerification;
