import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../api';
import { User, EyeOff, Eye, AlertCircle, Lock } from 'lucide-react';
import { SmokeyBackground } from '../components/ui/SmokeyBackground';

const GOOGLE_SCRIPT_PORTAL_URL = 'https://script.google.com/macros/s/AKfycbxs9qYo-ZGGq9NW-Y5yKIfnRXJw-e5J4pUpiiLYX885U51as9tWBYgqaVPqr5r29L0r/exec';

const Login = () => {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (role === 'admin') {
      try {
        const response = await authAPI.login(email, password, role);
        if (response.data.success) {
          localStorage.setItem('userRole', 'admin');
          localStorage.setItem('userUid', response.data.user.uid);
          navigate('/dashboard', { state: { role: 'admin', uid: response.data.user.uid } });
        } else {
          setError(response.data.message || 'Invalid Admin Access Key or Password.');
        }
      } catch (err) {
        console.error('Admin Login Error:', err);
        if (!err.response) {
          setError('Server is offline. Please start the backend.');
        } else {
          setError(err.response.data?.message || 'Invalid Admin Access Key or Password.');
        }
      }
      setLoading(false);
      return;
    }

    const portalUrl = new URL(GOOGLE_SCRIPT_PORTAL_URL);
    portalUrl.searchParams.set('studentId', email.trim());
    portalUrl.searchParams.set('passcode', password);
    window.location.href = portalUrl.toString();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 relative">
      <SmokeyBackground className="absolute inset-0" color="#ba0f16" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl z-10 mx-4"
      >
        {/* Role tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-black/20 backdrop-blur-sm p-1 rounded-full border border-white/10">
            <button
              type="button"
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${role === 'student' ? 'bg-[#800020] text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              onClick={() => { setRole('student'); setError(''); }}
            >
              Student / Parent
            </button>
            <button
              type="button"
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${role === 'admin' ? 'bg-[#800020] text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              onClick={() => { setRole('admin'); setError(''); }}
            >
              Admin
            </button>
          </div>
        </div>

        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold text-white">Login</h1>
          <p className="text-sm text-gray-300">
            {role === 'student' ? 'Welcome back! Please login to your account.' : 'Administrator Access System'}
          </p>
        </div>

        {error && (
          <div className="flex items-center justify-center gap-2 text-red-400 mb-3">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        <form className="space-y-6 mt-6" onSubmit={handleEmailLogin}>
          <div className="relative z-0">
            <input
              type="text"
              id="floating_email"
              className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-red-500 peer"
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label
              htmlFor="floating_email"
              className="absolute text-sm text-gray-300 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-red-400 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              <User className="inline-block mr-2 -mt-1" size={16} />
              {role === 'student' ? 'Student ID (e.g., Yazhstudent001)' : 'Admin Access Key'}
            </label>
          </div>

          <div className="relative z-0">
            <input
              type={showPassword ? 'text' : 'password'}
              id="floating_password"
              className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-red-500 peer pr-10"
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label
              htmlFor="floating_password"
              className="absolute text-sm text-gray-300 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-red-400 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              <Lock className="inline-block mr-2 -mt-1" size={16} />
              Password
            </label>
            <div
              className="absolute right-0 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-400 hover:text-white transition"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center text-gray-300">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="mr-2 rounded text-primary-maroon focus:ring-primary-maroon"
              />
              Remember me
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-accent-gold text-white py-2 rounded-md hover:bg-primary-maroon transition disabled:opacity-50 flex items-center justify-center"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <img src="/Buffering.png" alt="" className="w-5 h-5" aria-hidden="true" />
                Logging in...
              </span>
            ) : (
              'Login'
            )}
          </button>
        </form>

        <div className="text-center mt-4 text-gray-400 text-sm">
          Yazh Silambam Academy · <span className="text-gold">{role === 'admin' ? 'Admin Portal' : 'Student Portal'}</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
