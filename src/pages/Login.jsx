import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../api';
import { User, EyeOff, Eye, AlertCircle } from 'lucide-react';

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
    <div className="min-h-screen flex items-center justify-center bg-black bg-opacity-70 relative">
      {/* Background image */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/YOUR_BACKGROUND.jpg')" }} />
      {/* Glass overlay */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-card w-full max-w-md mx-auto p-6 z-10"
      >
        {/* Role tabs */}
        <div className="flex justify-center mb-4 space-x-2">
          <button
            className={`px-4 py-2 rounded-t-md ${role === 'student' ? 'bg-primary-maroon text-white' : 'bg-gray-800 text-gray-300'}`}
            onClick={() => { setRole('student'); setError(''); }}
          >
            Student / Parent
          </button>
          <button
            className={`px-4 py-2 rounded-t-md ${role === 'admin' ? 'bg-primary-maroon text-white' : 'bg-gray-800 text-gray-300'}`}
            onClick={() => { setRole('admin'); setError(''); }}
          >
            Admin
          </button>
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

        <form className="space-y-4" onSubmit={handleEmailLogin}>
          <div className="relative">
            <input
              type="text"
              placeholder={role === 'student' ? 'Student ID (e.g., Yazhstudent001)' : 'Admin Access Key'}
              className="w-full bg-gray-800 bg-opacity-50 text-white rounded-md pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-maroon"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          </div>

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              className="w-full bg-gray-800 bg-opacity-50 text-white rounded-md pl-10 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-primary-maroon"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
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
          Yazh Silambam Academy · <span className="text-gold">Admin Portal</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
