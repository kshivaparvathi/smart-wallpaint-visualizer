import React, { useEffect, useState } from 'react';
import { Layers, Trash2, Edit3, Download, Copy, Eye, Sparkles, ArrowRight } from 'lucide-react';
import { Project } from '../types';
import { api } from '../services/api';

interface SavedDesignsProps {
  onOpenProject: (project: Project) => void;
  onStartNew: () => void;
}

export const SavedDesigns: React.FC<SavedDesignsProps> = ({ onOpenProject, onStartNew }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await api.projects.list();
      setProjects(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this saved design?')) return;
    try {
      await api.projects.delete(id);
      setProjects(projects.filter(p => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDuplicate = async (project: Project) => {
    try {
      const newProj = await api.projects.create({
        projectName: `${project.projectName} (Copy)`,
        originalImage: project.originalImage,
        finalImage: project.finalImage,
        wallSelections: project.wallSelections,
        appliedColors: project.appliedColors,
        finishSettings: project.finishSettings
      });
      setProjects([newProj, ...projects]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#EAE4DC] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-[#2D4A3E]/10 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#2D4A3E]">
              <Sparkles className="w-3.5 h-3.5 text-[#C29B38]" />
              <span>Project Archive</span>
            </div>
            <h1 className="text-3xl font-serif font-bold text-[#2D4A3E]">Saved Room Designs</h1>
            <p className="text-sm text-[#7C6F64]">Manage, reopen, duplicate or download all your virtual room paint visualisations.</p>
          </div>

          <button
            onClick={onStartNew}
            className="px-6 py-3.5 bg-[#2D4A3E] text-white rounded-2xl font-semibold hover:bg-[#233a30] shadow-md flex items-center space-x-2"
          >
            <Layers className="w-5 h-5" />
            <span>Create New Design</span>
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-[#7C6F64]">Loading your projects...</div>
        ) : projects.length === 0 ? (
          <div className="bg-white p-16 rounded-3xl border border-[#EAE4DC] text-center space-y-4">
            <div className="w-16 h-16 bg-[#FAF8F5] text-[#7C6F64] rounded-2xl flex items-center justify-center mx-auto shadow-xs">
              <Layers className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#2D4A3E]">No Saved Designs Found</h3>
            <p className="text-sm text-[#7C6F64] max-w-md mx-auto">
              You haven't saved any room paint projects yet. Start visualizing your rooms today.
            </p>
            <button
              onClick={onStartNew}
              className="px-6 py-3 bg-[#2D4A3E] text-white rounded-xl font-semibold text-sm hover:bg-[#233a30]"
            >
              Start First Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project._id}
                className="bg-white rounded-3xl overflow-hidden border border-[#EAE4DC] shadow-sm hover:shadow-lg transition-all group flex flex-col"
              >
                <div className="relative aspect-w-16 aspect-h-10 overflow-hidden bg-[#FAF8F5]">
                  <img
                    src={project.finalImage || project.originalImage}
                    alt={project.projectName}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-semibold text-[#2D4A3E] shadow-sm">
                    {project.wallSelections?.length || 0} walls painted
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-serif font-bold text-lg text-[#2D4A3E] truncate">{project.projectName}</h3>
                    <p className="text-xs text-[#7C6F64]">Created: {new Date(project.createdAt).toLocaleDateString()}</p>
                  </div>

                  <div className="pt-4 border-t border-[#EAE4DC] flex justify-between items-center">
                    <button
                      onClick={() => onOpenProject(project)}
                      className="px-4 py-2 bg-[#2D4A3E] text-white rounded-xl text-xs font-semibold hover:bg-[#233a30] flex items-center space-x-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Open Studio</span>
                    </button>

                    <div className="flex items-center space-x-1 text-[#7C6F64]">
                      <button
                        onClick={() => handleDuplicate(project)}
                        className="p-2 hover:text-[#2D4A3E] rounded-lg hover:bg-[#FAF8F5]"
                        title="Duplicate Project"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(project._id)}
                        className="p-2 hover:text-[#C0392B] rounded-lg hover:bg-[#FAF8F5]"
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
  );
};
