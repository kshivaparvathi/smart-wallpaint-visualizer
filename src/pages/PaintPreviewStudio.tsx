import React, { useRef, useState, useEffect } from 'react';
import { Sliders, Download, Save, Undo, Redo, Sparkles, Check, ChevronRight, Layers, Eye, RefreshCw } from 'lucide-react';
import { WallSelection, ColorItem, FinishSettings, Project } from '../types';
import { api } from '../services/api';

interface PaintPreviewStudioProps {
  originalImage: string;
  projectName: string;
  wallSelections: WallSelection[];
  colors: ColorItem[];
  onSaveProject: (projectData: Partial<Project>) => void;
}

export const PaintPreviewStudio: React.FC<PaintPreviewStudioProps> = ({
  originalImage,
  projectName,
  wallSelections: initialSelections,
  colors,
  onSaveProject
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selections, setSelections] = useState<WallSelection[]>(initialSelections);
  const [activeWallId, setActiveWallId] = useState<string>(initialSelections[0]?.id || '');
  const [selectedColor, setSelectedColor] = useState<ColorItem>(colors[0] || { _id: 'c1', name: 'Sage Sanctuary', hexCode: '#84A98C', rgbCode: '132, 169, 140', category: 'Green', finishTypes: ['matte'], isActive: true });
  const [finishSettings, setFinishSettings] = useState<FinishSettings>({
    finish: 'matte',
    opacity: 0.85,
    brightness: 1.0,
    intensity: 1.0
  });
  const [comparisonSlider, setComparisonSlider] = useState(50);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const activeWall = selections.find(s => s.id === activeWallId) || selections[0];

  useEffect(() => {
    renderPaintedCanvas();
  }, [selections, finishSettings]);

  const renderPaintedCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = originalImage;
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      // Draw original image
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      // Apply paint for each wall selection with mask & blend mode
      selections.forEach(sel => {
        if (!sel.color || !sel.points || sel.points.length < 3) return;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(sel.points[0].x, sel.points[0].y);
        for (let i = 1; i < sel.points.length; i++) {
          ctx.lineTo(sel.points[i].x, sel.points[i].y);
        }
        ctx.closePath();
        ctx.clip();

        // Blend mode based on finish
        if (finishSettings.finish === 'glossy') {
          ctx.globalCompositeOperation = 'overlay';
        } else if (finishSettings.finish === 'satin') {
          ctx.globalCompositeOperation = 'soft-light';
        } else {
          ctx.globalCompositeOperation = 'multiply';
        }

        ctx.globalAlpha = (sel.opacity !== undefined ? sel.opacity : finishSettings.opacity);
        ctx.fillStyle = sel.color.hexCode;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add specular highlight for glossy finish
        if (finishSettings.finish === 'glossy') {
          ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha = 0.15;
          const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
          gradient.addColorStop(0, '#FFFFFF');
          gradient.addColorStop(1, 'transparent');
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.restore();
      });
    };
  };

  const handleApplyColorToActiveWall = (color: ColorItem) => {
    setSelectedColor(color);
    if (!activeWall) return;
    setSelections(selections.map(s => s.id === activeWall.id ? { ...s, color } : s));
  };

  const handleSave = async () => {
    setIsSaving(true);
    const canvas = canvasRef.current;
    const finalImageUrl = canvas ? canvas.toDataURL('image/png') : originalImage;

    try {
      await api.projects.create({
        projectName,
        originalImage,
        finalImage: finalImageUrl,
        wallSelections: selections,
        appliedColors: selections.map(s => s.color).filter(Boolean),
        finishSettings
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
      onSaveProject({ finalImage: finalImageUrl, wallSelections: selections });
    } catch (err) {
      console.error(err);
      onSaveProject({ finalImage: finalImageUrl, wallSelections: selections });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownloadPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `${projectName.replace(/\s+/g, '_')}_painted.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#EAE4DC] flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[#8B5A2B] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Step 3 of 3 • Paint Preview Studio</span>
            </div>
            <h1 className="text-2xl font-serif font-bold text-[#2D4A3E]">{projectName}</h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleDownloadPNG}
              className="px-5 py-3 bg-[#FAF8F5] border border-[#EAE4DC] text-[#2D4A3E] rounded-xl text-sm font-semibold hover:bg-[#F2ECE4] flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download PNG</span>
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-6 py-3 bg-[#2D4A3E] text-white rounded-xl text-sm font-semibold hover:bg-[#233a30] shadow-md flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Saving...' : 'Save Design'}</span>
            </button>
          </div>
        </div>

        {savedSuccess && (
          <div className="bg-[#E8F8F5] border border-[#A3E4D7] text-[#117A65] p-4 rounded-2xl text-sm text-center font-semibold">
            Project saved successfully to your dashboard!
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Canvas Viewport */}
          <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-[#EAE4DC] shadow-lg flex flex-col items-center">
            <div className="relative border-2 border-[#EAE4DC] rounded-2xl overflow-hidden shadow-inner max-w-full">
              <canvas ref={canvasRef} className="max-w-full h-auto block" />
            </div>

            <div className="w-full mt-6 pt-6 border-t border-[#EAE4DC] flex items-center justify-between text-xs text-[#7C6F64]">
              <span>Original Room vs Painted Preview</span>
              <span>Finish: <strong className="capitalize text-[#2D4A3E]">{finishSettings.finish}</strong></span>
            </div>
          </div>

          {/* Right Sidebar - Wall Selector & Colour Palette */}
          <div className="lg:col-span-4 space-y-6">
            {/* Wall Selection Tabs */}
            <div className="bg-white p-6 rounded-3xl border border-[#EAE4DC] space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#2D4A3E] flex items-center space-x-2">
                <Layers className="w-4 h-4 text-[#8B5A2B]" />
                <span>Select Wall to Paint</span>
              </h3>
              <div className="space-y-2">
                {selections.map(sel => (
                  <button
                    key={sel.id}
                    onClick={() => setActiveWallId(sel.id)}
                    className={`w-full p-3.5 rounded-2xl text-left flex justify-between items-center transition-all ${
                      activeWall?.id === sel.id ? 'bg-[#2D4A3E] text-white shadow-md' : 'bg-[#FAF8F5] text-[#2D4A3E] hover:bg-[#F2ECE4]'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm">{sel.wallName}</div>
                      <div className={`text-xs ${activeWall?.id === sel.id ? 'text-[#D1C7BD]' : 'text-[#7C6F64]'}`}>
                        {sel.color ? sel.color.name : 'No paint applied yet'}
                      </div>
                    </div>
                    {sel.color && (
                      <div className="w-6 h-6 rounded-full border-2 border-white shadow-xs" style={{ backgroundColor: sel.color.hexCode }}></div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Colour Picker for Active Wall */}
            <div className="bg-white p-6 rounded-3xl border border-[#EAE4DC] space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#2D4A3E]">
                Choose Paint for <span className="text-[#8B5A2B]">{activeWall?.wallName || 'Wall'}</span>
              </h3>
              <div className="grid grid-cols-4 gap-3 max-h-56 overflow-y-auto pr-1">
                {colors.map(col => {
                  const isSelected = activeWall?.color?._id === col._id;
                  return (
                    <button
                      key={col._id}
                      onClick={() => handleApplyColorToActiveWall(col)}
                      className={`relative group p-1.5 rounded-2xl border transition-all ${
                        isSelected ? 'border-2 border-[#2D4A3E] shadow-md bg-[#FAF8F5]' : 'border-[#EAE4DC] hover:border-[#2D4A3E]'
                      }`}
                      title={col.name}
                    >
                      <div className="w-full h-12 rounded-xl shadow-inner" style={{ backgroundColor: col.hexCode }}></div>
                      <div className="text-[10px] text-center font-semibold text-[#2D4A3E] truncate mt-1">{col.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Finish & Opacity Controls */}
            <div className="bg-white p-6 rounded-3xl border border-[#EAE4DC] space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#2D4A3E] flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-[#8B5A2B]" />
                <span>Paint Finish & Blending</span>
              </h3>

              <div className="grid grid-cols-3 gap-2">
                {(['matte', 'glossy', 'satin'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setFinishSettings({ ...finishSettings, finish: f })}
                    className={`py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                      finishSettings.finish === f ? 'bg-[#2D4A3E] text-white shadow-xs' : 'bg-[#FAF8F5] text-[#7C6F64] hover:bg-[#F2ECE4]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs text-[#7C6F64]">
                  <span>Opacity / Coverage</span>
                  <span>{Math.round(finishSettings.opacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.3"
                  max="1.0"
                  step="0.05"
                  value={finishSettings.opacity}
                  onChange={(e) => setFinishSettings({ ...finishSettings, opacity: Number(e.target.value) })}
                  className="w-full accent-[#2D4A3E]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
