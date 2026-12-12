import React from 'react';
import { X, BookOpen, ShieldCheck, Database, Server, Code, CheckCircle2 } from 'lucide-react';

interface ProjectReportModalProps {
  onClose: () => void;
}

export const ProjectReportModal: React.FC<ProjectReportModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl border border-[#EAE4DC] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 bg-[#2D4A3E] text-white flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <BookOpen className="w-6 h-6 text-[#C29B38]" />
            <div>
              <h2 className="text-xl font-serif font-bold">Project Report & Documentation</h2>
              <p className="text-xs text-[#D1C7BD]">Smart Wall Paint Visualizer • Internship Final Submission</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-8 overflow-y-auto space-y-8 text-[#2D4A3E] text-sm leading-relaxed">
          {/* Abstract */}
          <section className="space-y-3">
            <h3 className="text-lg font-serif font-bold text-[#2D4A3E] border-b border-[#EAE4DC] pb-2 flex items-center space-x-2">
              <span>1. Abstract & Introduction</span>
            </h3>
            <p>
              Smart Wall Paint Visualizer is a full-stack web application developed to bridge the gap between imagination and reality in interior home decoration. Homeowners and interior designers often face costly repainting mistakes due to unpredictable lighting and inaccurate colour visualization. This platform allows users to upload room photographs, manually select walls using HTML5 Canvas polygon and brush tools, experiment with 100+ designer paint shades, and preview matte, glossy, or satin finishes instantly.
            </p>
          </section>

          {/* Architecture & Tech Stack */}
          <section className="space-y-3">
            <h3 className="text-lg font-serif font-bold text-[#2D4A3E] border-b border-[#EAE4DC] pb-2 flex items-center space-x-2">
              <Code className="w-5 h-5 text-[#8B5A2B]" />
              <span>2. Technology Stack & Architecture</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#EAE4DC]">
                <h4 className="font-bold mb-1 text-[#2D4A3E]">Frontend</h4>
                <p className="text-xs text-[#7C6F64]">React (Angular structure inspired), TypeScript, Tailwind CSS, Lucide Icons, HTML5 Canvas API for masking & blending.</p>
              </div>
              <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#EAE4DC]">
                <h4 className="font-bold mb-1 text-[#2D4A3E]">Backend</h4>
                <p className="text-xs text-[#7C6F64]">Node.js, Express.js RESTful API endpoints, JWT Authentication, bcrypt password hashing, Multer file upload storage.</p>
              </div>
              <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#EAE4DC]">
                <h4 className="font-bold mb-1 text-[#2D4A3E]">Database</h4>
                <p className="text-xs text-[#7C6F64]">MongoDB Atlas with Mongoose ORM schemas for Users, Projects, Colors, Patterns, and Favorites.</p>
              </div>
            </div>
          </section>

          {/* Database Design */}
          <section className="space-y-3">
            <h3 className="text-lg font-serif font-bold text-[#2D4A3E] border-b border-[#EAE4DC] pb-2 flex items-center space-x-2">
              <Database className="w-5 h-5 text-[#8B5A2B]" />
              <span>3. MongoDB Schema Architecture</span>
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-xs text-[#7C6F64] font-mono">
              <li><strong>Users:</strong> name, email, passwordHash, role (user/admin), isActive, createdAt</li>
              <li><strong>Projects:</strong> userId, projectName, originalImage, finalImage, wallSelections, appliedColors, finishSettings, patterns, createdAt</li>
              <li><strong>Colors:</strong> name, hexCode, rgbCode, category, finishTypes, isActive</li>
              <li><strong>Favorites:</strong> userId, colorIds[], patternIds[]</li>
            </ul>
          </section>

          {/* API Endpoints */}
          <section className="space-y-3">
            <h3 className="text-lg font-serif font-bold text-[#2D4A3E] border-b border-[#EAE4DC] pb-2 flex items-center space-x-2">
              <Server className="w-5 h-5 text-[#8B5A2B]" />
              <span>4. RESTful API Endpoints</span>
            </h3>
            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#EAE4DC] font-mono text-xs space-y-1">
              <div>POST /api/auth/register &bull; POST /api/auth/login &bull; GET /api/auth/me</div>
              <div>GET/POST /api/projects &bull; GET/PUT/DELETE /api/projects/:id</div>
              <div>GET/POST /api/colors &bull; GET/POST /api/patterns &bull; GET/POST/DELETE /api/favorites</div>
              <div>GET /api/admin/dashboard &bull; GET /api/admin/users &bull; POST /api/uploads/room</div>
            </div>
          </section>

          {/* Deployment & GitHub */}
          <section className="space-y-3">
            <h3 className="text-lg font-serif font-bold text-[#2D4A3E] border-b border-[#EAE4DC] pb-2 flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-[#8B5A2B]" />
              <span>5. Deployment & GitHub Instructions</span>
            </h3>
            <p className="text-xs">
              To publish this repository to GitHub and deploy on Render (backend) and Vercel/Netlify (frontend):
            </p>
            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#EAE4DC] font-mono text-xs space-y-1">
              <div>git init</div>
              <div>git add .</div>
              <div>git commit -m "Initial Smart Wall Paint Visualizer implementation"</div>
              <div>git branch -M main</div>
              <div>git remote add origin YOUR_GITHUB_REPOSITORY_URL</div>
              <div>git push -u origin main</div>
            </div>
          </section>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#FAF8F5] border-t border-[#EAE4DC] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#2D4A3E] text-white rounded-xl text-xs font-semibold hover:bg-[#233a30]"
          >
            Close Documentation
          </button>
        </div>
      </div>
    </div>
  );
};
