import React from 'react';
import { Palette, Heart, ShieldCheck, Sparkles } from 'lucide-react';

export const Footer: React.FC<{ onOpenReport: () => void }> = ({ onOpenReport }) => {
  return (
    <footer className="bg-[#2D4A3E] text-[#FAF8F5] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#3D6354]">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#FAF8F5] text-[#2D4A3E] rounded-xl flex items-center justify-center font-bold">
                <Palette className="w-5 h-5" />
              </div>
              <span className="text-xl font-serif font-bold">Smart Wall Paint</span>
            </div>
            <p className="text-sm text-[#D1C7BD] leading-relaxed">
              Empowering homeowners and interior designers to virtually experiment with room paint colours, custom palettes, and realistic wall finishes before painting.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C29B38] mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-[#D1C7BD]">
              <li><a href="#features" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#colors" className="hover:text-white transition-colors">Colour Library</a></li>
              <li><a href="#inspiration" className="hover:text-white transition-colors">Room Inspiration</a></li>
              <li><button onClick={onOpenReport} className="hover:text-white transition-colors text-left">Project Report & Docs</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C29B38] mb-4">Paint Finishes</h4>
            <ul className="space-y-2.5 text-sm text-[#D1C7BD]">
              <li>Matte Finish (Low Sheen)</li>
              <li>Glossy Finish (High Reflection)</li>
              <li>Satin Finish (Velvety Smooth)</li>
              <li>Dual-Tone Wall Designs</li>
              <li>Textured Wallpaper Patterns</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C29B38] mb-4">Internship Project</h4>
            <p className="text-sm text-[#D1C7BD] leading-relaxed mb-4">
              Built as a comprehensive full-stack web application showcasing advanced HTML5 Canvas masking, RESTful APIs, JWT authentication, and MongoDB persistence.
            </p>
            <div className="flex items-center space-x-2 text-xs text-[#C29B38] bg-[#3D6354] px-3 py-2 rounded-xl">
              <ShieldCheck className="w-4 h-4" />
              <span>Production Ready & Secure</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-[#D1C7BD]">
          <p>&copy; {new Date().getFullYear()} Smart Wall Paint Visualizer. All rights reserved.</p>
          <p className="flex items-center space-x-1 mt-4 sm:mt-0">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#E76F51] fill-current" />
            <span>for Interior Design Excellence</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
