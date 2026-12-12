import React, { useState } from 'react';
import { User, Shield, Mail, Lock, User as UserIcon, CheckCircle2, Save, ArrowLeft } from 'lucide-react';
import { User as UserType } from '../types';
import { api, setCurrentUser } from '../services/api';

interface UserProfileProps {
  currentUser: UserType;
  onBack: () => void;
  onUpdateUser: (updatedUser: UserType) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ currentUser, onBack, onUpdateUser }) => {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // API call to update profile
      const updated: UserType = {
        ...currentUser,
        name,
        email
      };
      setCurrentUser(updated);
      onUpdateUser(updated);
      setSuccess('Profile updated successfully!');
    } catch (err: any) {
      setError(err.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!currentPassword || !newPassword) {
      setError('Please fill in both current and new password fields.');
      return;
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      // Simulate password update
      setTimeout(() => {
        setSuccess('Password updated successfully!');
        setCurrentPassword('');
        setNewPassword('');
        setLoading(false);
      }, 600);
    } catch (err: any) {
      setError(err.message || 'Failed to update password.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-sm font-semibold text-[#2D4A3E] hover:text-[#8B5A2B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div className="text-xs font-semibold uppercase tracking-wider text-[#8B5A2B] bg-[#8B5A2B]/10 px-3 py-1 rounded-full">
            User Settings & Profile
          </div>
        </div>

        {success && (
          <div className="bg-[#E8F8F5] border border-[#A3E4D7] text-[#117A65] p-4 rounded-2xl text-sm font-semibold flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {error && (
          <div className="bg-[#FDEDEC] border border-[#F5B7B1] text-[#C0392B] p-4 rounded-2xl text-sm font-semibold">
            {error}
          </div>
        )}

        {/* Profile Info Card */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#EAE4DC] space-y-6">
          <div className="flex items-center space-x-4 pb-6 border-b border-[#EAE4DC]">
            <div className="w-16 h-16 rounded-2xl bg-[#2D4A3E] text-white flex items-center justify-center font-bold text-2xl">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-serif font-bold text-[#2D4A3E]">{currentUser.name}</h2>
              <p className="text-sm text-[#7C6F64] capitalize">{currentUser.role} Account • {currentUser.email}</p>
            </div>
          </div>

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <h3 className="text-lg font-serif font-bold text-[#2D4A3E]">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7C6F64] mb-2">Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7C6F64]">
                    <UserIcon className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm text-[#2D4A3E] focus:outline-none focus:border-[#2D4A3E]"
                  />
                </div>
              </div>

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
                    className="w-full pl-11 pr-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm text-[#2D4A3E] focus:outline-none focus:border-[#2D4A3E]"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-[#2D4A3E] text-white rounded-xl text-sm font-semibold hover:bg-[#233a30] transition-all shadow-sm flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>
        </div>

        {/* Password Update Card */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#EAE4DC] space-y-6">
          <form onSubmit={handleUpdatePassword} className="space-y-4">
            <h3 className="text-lg font-serif font-bold text-[#2D4A3E]">Change Password</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7C6F64] mb-2">Current Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7C6F64]">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm text-[#2D4A3E] focus:outline-none focus:border-[#2D4A3E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7C6F64] mb-2">New Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7C6F64]">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm text-[#2D4A3E] focus:outline-none focus:border-[#2D4A3E]"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-[#8B5A2B] text-white rounded-xl text-sm font-semibold hover:bg-[#724822] transition-all shadow-sm flex items-center space-x-2"
              >
                <Shield className="w-4 h-4" />
                <span>Update Password</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
