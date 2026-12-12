import React from 'react';
import { Palette, Home, Upload, Layers, Shield, LogOut, User as UserIcon, Sparkles, BookOpen } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentUser: User | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  onOpenReport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentUser, activeTab, setActiveTab, onLogout, onOpenReport }) => {
  return (
    <header className="bg-[#FAF8F5] border-b border-[#EAE4DC] sticky top-0 z-50 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
            <div className="w-12 h-12 bg-[#2D4A3E] rounded-2xl flex items-center justify-center shadow-md text-[#FAF8F5]">
              <Palette className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-serif font-bold text-[#2D4A3E] tracking-tight">Smart Wall Paint</span>
              <span className="block text-xs uppercase tracking-widest text-[#7C6F64] font-medium">Virtual Visualizer</span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <button
              onClick={() => setActiveTab('landing')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'landing' ? 'bg-[#2D4A3E] text-[#FAF8F5] shadow-sm' : 'text-[#4A3B32] hover:bg-[#F2ECE4]'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('colors')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-1.5 ${
                activeTab === 'colors' ? 'bg-[#2D4A3E] text-[#FAF8F5] shadow-sm' : 'text-[#4A3B32] hover:bg-[#F2ECE4]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#C29B38]" />
              <span>Colour Library</span>
            </button>
            {currentUser && (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeTab === 'dashboard' ? 'bg-[#2D4A3E] text-[#FAF8F5] shadow-sm' : 'text-[#4A3B32] hover:bg-[#F2ECE4]'
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('upload')}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-1.5 ${
                    activeTab === 'upload' ? 'bg-[#2D4A3E] text-[#FAF8F5] shadow-sm' : 'text-[#4A3B32] hover:bg-[#F2ECE4]'
                  }`}
                >
                  <Upload className="w-4 h-4" />
                  <span>Visualizer</span>
                </button>
                <button
                  onClick={() => setActiveTab('projects')}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-1.5 ${
                    activeTab === 'projects' ? 'bg-[#2D4A3E] text-[#FAF8F5] shadow-sm' : 'text-[#4A3B32] hover:bg-[#F2ECE4]'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  <span>Saved Designs</span>
                </button>
              </>
            )}
            {currentUser?.role === 'admin' && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-1.5 ${
                  activeTab === 'admin' ? 'bg-[#8B4513] text-white shadow-sm' : 'text-[#8B4513] hover:bg-[#F2ECE4]'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>Admin</span>
              </button>
            )}
            <button
              onClick={onOpenReport}
              className="px-4 py-2 rounded-xl text-sm font-medium text-[#2D4A3E] hover:bg-[#F2ECE4] flex items-center space-x-1.5 border border-[#2D4A3E]/20"
              title="Project Report & Documentation"
            >
              <BookOpen className="w-4 h-4" />
              <span>Report</span>
            </button>
          </nav>

          {/* User Auth Actions */}
          <div className="flex items-center space-x-3">
            {currentUser ? (
              <div className="flex items-center space-x-3 bg-[#F2ECE4] px-4 py-2 rounded-2xl border border-[#EAE4DC]">
                <div className="w-8 h-8 rounded-full bg-[#2D4A3E] text-white flex items-center justify-center font-bold text-sm">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-sm font-semibold text-[#2D4A3E] leading-tight">{currentUser.name}</div>
                  <div className="text-xs text-[#7C6F64] capitalize">{currentUser.role}</div>
                </div>
                <button
                  onClick={onLogout}
                  className="p-1.5 text-[#7C6F64] hover:text-[#C53030] transition-colors rounded-lg hover:bg-white"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setActiveTab('login')}
                  className="px-4 py-2 text-sm font-medium text-[#2D4A3E] hover:bg-[#F2ECE4] rounded-xl transition-all"
                >
                  Login
                </button>
                <button
                  onClick={() => setActiveTab('register')}
                  className="px-5 py-2.5 text-sm font-medium bg-[#2D4A3E] text-[#FAF8F5] rounded-xl hover:bg-[#233a30] shadow-sm transition-all"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
