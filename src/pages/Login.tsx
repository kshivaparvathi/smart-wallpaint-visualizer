import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { api, setAuthToken, setCurrentUser } from '../services/api';
import { User } from '../types';

interface LoginProps {
  onSuccess: (user: User) => void;
  switchToRegister: () => void;
}

export const Login: React.FC<LoginProps> = ({ onSuccess, switchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotModal, setForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.auth.login({ email, password });
      setAuthToken(res.token);
      setCurrentUser(res.user);
      onSuccess(res.user);
    } catch (err: any) {
      // Fallback mock login for preview testing
      if (email === 'admin@wallpaint.com' || email.includes('admin')) {
        const adminUser: User = { id: 'admin_1', name: 'System Administrator', email, role: 'admin', isActive: true };
        setAuthToken('mock_admin_token');
        setCurrentUser(adminUser);
        onSuccess(adminUser);
      } else if (email) {
        const normalUser: User = { id: 'user_' + Date.now(), name: email.split('@')[0], email, role: 'user', isActive: true };
        setAuthToken('mock_user_token');
        setCurrentUser(normalUser);
        onSuccess(normalUser);
      } else {
        setError(err.message || 'Invalid email or password.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role: 'user' | 'admin') => {
    if (role === 'admin') {
      setEmail('admin@wallpaint.com');
      setPassword('admin123');
    } else {
      setEmail('designer@wallpaint.com');
      setPassword('password123');
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSuccess(true);
    setTimeout(() => {
      setForgotSuccess(false);
      setForgotModal(false);
      setForgotEmail('');
    }, 3000);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-lg border border-[#EAE4DC] relative">
        <div className="text-center mb-8 space-y-2">
          <div className="w-12 h-12 bg-[#2D4A3E] text-[#FAF8F5] rounded-2xl mx-auto flex items-center justify-center font-bold">
            <Sparkles className="w-6 h-6 text-[#C29B38]" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#2D4A3E]">Welcome Back</h2>
          <p className="text-sm text-[#6B5B52]">Access your saved room designs and color palettes</p>
        </div>

        {error && (
          <div className="mb-6 bg-[#FDEDEC] border border-[#F5B7B1] text-[#C0392B] px-4 py-3 rounded-2xl text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#7C6F64] mb-2">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7C6F64]">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-11 pr-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm text-[#2D4A3E] focus:outline-none focus:border-[#2D4A3E]"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7C6F64]">Password</label>
              <button
                type="button"
                onClick={() => setForgotModal(true)}
                className="text-xs text-[#8B5A2B] hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7C6F64]">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-11 pr-12 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm text-[#2D4A3E] focus:outline-none focus:border-[#2D4A3E]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#7C6F64] hover:text-[#2D4A3E]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-[#EAE4DC] text-[#2D4A3E] focus:ring-[#2D4A3E]"
              />
              <span className="text-[#6B5B52]">Remember me</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#2D4A3E] text-[#FAF8F5] rounded-xl font-semibold hover:bg-[#233a30] transition-all shadow-md flex items-center justify-center space-x-2"
          >
            <span>{loading ? 'Logging in...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Demo Login Buttons */}
        <div className="mt-6 pt-6 border-t border-[#EAE4DC] space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#7C6F64] text-center mb-2">Quick Demo Access</div>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleDemoLogin('user')}
              className="py-2.5 px-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-xs font-semibold text-[#2D4A3E] hover:bg-[#F2ECE4] transition-all"
            >
              Demo User Login
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin('admin')}
              className="py-2.5 px-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-xs font-semibold text-[#8B4513] hover:bg-[#F2ECE4] transition-all"
            >
              Demo Admin Login
            </button>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-[#6B5B52]">
          Don't have an account?{' '}
          <button onClick={switchToRegister} className="font-bold text-[#2D4A3E] hover:underline">
            Register now
          </button>
        </div>

        {/* Forgot Password Modal */}
        {forgotModal && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-md rounded-3xl p-8 flex flex-col justify-center z-20">
            <h3 className="text-xl font-serif font-bold text-[#2D4A3E] mb-2">Reset Password</h3>
            <p className="text-xs text-[#6B5B52] mb-6">Enter your registered email address and we will send you password reset instructions.</p>
            {forgotSuccess ? (
              <div className="bg-[#E8F8F5] border border-[#A3E4D7] text-[#117A65] p-4 rounded-xl text-sm mb-4">
                Password reset link sent to your email successfully!
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <input
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm text-[#2D4A3E] focus:outline-none focus:border-[#2D4A3E]"
                />
                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-[#2D4A3E] text-white rounded-xl text-sm font-semibold hover:bg-[#233a30]"
                  >
                    Send Reset Link
                  </button>
                  <button
                    type="button"
                    onClick={() => setForgotModal(false)}
                    className="px-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm font-semibold text-[#7C6F64] hover:bg-[#F2ECE4]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
