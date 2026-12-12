import React, { useEffect, useState } from 'react';
import { Plus, Layers, Sparkles, User as UserIcon, ArrowRight, Trash2, Edit3, Download, Eye, Settings } from 'lucide-react';
import { User, Project, ColorItem } from '../types';
import { api } from '../services/api';

interface DashboardProps {
  currentUser: User;
  onStartNewDesign: () => void;
  onViewProjects: () => void;
  onOpenProject: (project: Project) => void;
  onViewColors: () => void;
  onOpenProfile: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ currentUser, onStartNewDesign, onViewProjects, onOpenProject, onViewColors, onOpenProfile }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [favorites, setFavorites] = useState<{ colorIds: ColorItem[] }>({ colorIds: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [projData, favData] = await Promise.all([
        api.projects.list(),
        api.favorites.get().catch(() => ({ colorIds: [] }))
      ]);
      setProjects(projData);
      setFavorites(favData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      await api.projects.delete(id);
      setProjects(projects.filter(p => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Welcome Header */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#EAE4DC] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-[#2D4A3E] text-white flex items-center justify-center font-bold text-2xl shadow-md">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#8B5A2B]">Welcome back,</div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D4A3E]">{currentUser.name}</h1>
              <p className="text-sm text-[#7C6F64]">{currentUser.email} • <span className="capitalize">{currentUser.role} Account</span></p>
            </div>
          </div>
          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button
              onClick={onOpenProfile}
              className="px-5 py-3.5 bg-[#FAF8F5] border border-[#EAE4DC] text-[#2D4A3E] rounded-2xl font-semibold hover:bg-[#F2ECE4] flex items-center space-x-2 transition-all"
            >
              <Settings className="w-4 h-4" />
              <span>Profile Settings</span>
            </button>
            <button
              onClick={onStartNewDesign}
              className="flex-1 md:flex-none px-6 py-3.5 bg-[#2D4A3E] text-white rounded-2xl font-semibold hover:bg-[#233a30] shadow-md flex items-center justify-center space-x-2 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span>Create New Design</span>
            </button>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-[#EAE4DC] shadow-xs flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-[#2D4A3E]/10 text-[#2D4A3E] flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs text-[#7C6F64] uppercase font-semibold">Total Saved Designs</div>
              <div className="text-3xl font-serif font-bold text-[#2D4A3E]">{projects.length}</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EAE4DC] shadow-xs flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-[#8B5A2B]/10 text-[#8B5A2B] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs text-[#7C6F64] uppercase font-semibold">Favourite Colours</div>
              <div className="text-3xl font-serif font-bold text-[#2D4A3E]">{favorites.colorIds?.length || 0}</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EAE4DC] shadow-xs flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-[#117A65]/10 text-[#117A65] flex items-center justify-center">
              <UserIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs text-[#7C6F64] uppercase font-semibold">Account Status</div>
              <div className="text-xl font-serif font-bold text-[#2D4A3E] capitalize">Active & Secure</div>
            </div>
          </div>
        </div>

        {/* Recent Projects Section */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-serif font-bold text-[#2D4A3E]">Recent Room Projects</h2>
            <button
              onClick={onViewProjects}
              className="text-sm font-semibold text-[#8B5A2B] hover:underline flex items-center space-x-1"
            >
              <span>View All ({projects.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12 text-[#7C6F64]">Loading your projects...</div>
          ) : projects.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-[#EAE4DC] text-center space-y-4">
              <div className="w-16 h-16 bg-[#FAF8F5] text-[#7C6F64] rounded-full flex items-center justify-center mx-auto">
                <Layers className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#2D4A3E]">No Room Designs Yet</h3>
              <p className="text-sm text-[#7C6F64] max-w-md mx-auto">
                Upload a photograph of your room and start experimenting with different paint colours and wall finishes.
              </p>
              <button
                onClick={onStartNewDesign}
                className="px-6 py-3 bg-[#2D4A3E] text-white rounded-xl font-semibold text-sm hover:bg-[#233a30]"
              >
                Create First Design
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.slice(0, 3).map((project) => (
                <div
                  key={project._id}
                  onClick={() => onOpenProject(project)}
                  className="bg-white rounded-3xl overflow-hidden border border-[#EAE4DC] shadow-xs hover:shadow-lg transition-all cursor-pointer group"
                >
                  <div className="relative aspect-w-16 aspect-h-10 overflow-hidden bg-[#FAF8F5]">
                    <img
                      src={project.finalImage || project.originalImage}
                      alt={project.projectName}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-semibold text-[#2D4A3E]">
                      {project.wallSelections?.length || 0} walls
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-bold text-lg text-[#2D4A3E] truncate">{project.projectName}</h3>
                    <div className="flex justify-between items-center text-xs text-[#7C6F64]">
                      <span>Updated: {new Date(project.updatedAt).toLocaleDateString()}</span>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={(e) => handleDelete(e, project._id)}
                          className="p-1.5 hover:text-[#C0392B] rounded-lg hover:bg-[#FAF8F5]"
                          title="Delete Project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
