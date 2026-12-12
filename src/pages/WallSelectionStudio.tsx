import React, { useRef, useState, useEffect } from 'react';
import { Undo, Redo, ZoomIn, ZoomOut, RotateCcw, Check, Sparkles, Trash2, Layers, Paintbrush, MousePointer, Eraser } from 'lucide-react';
import { WallSelection } from '../types';

interface WallSelectionStudioProps {
  originalImage: string;
  projectName: string;
  existingSelections: WallSelection[];
  onSaveSelections: (selections: WallSelection[]) => void;
  onBack: () => void;
}

export const WallSelectionStudio: React.FC<WallSelectionStudioProps> = ({
  originalImage,
  projectName,
  existingSelections,
  onSaveSelections,
  onBack
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<'polygon' | 'brush' | 'eraser'>('polygon');
  const [brushSize, setBrushSize] = useState(25);
  const [currentPoints, setCurrentPoints] = useState<{ x: number; y: number }[]>([]);
  const [selections, setSelections] = useState<WallSelection[]>(existingSelections || []);
  const [selectedWallName, setSelectedWallName] = useState('Wall A (Main Wall)');
  const [zoom, setZoom] = useState(1);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushMasks, setBrushMasks] = useState<{ x: number; y: number; size: number }[]>([]);

  const [imgElement, setImgElement] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = originalImage;
    img.onload = () => {
      setImgElement(img);
      redrawCanvas(img);
    };
  }, [originalImage, selections, currentPoints, brushMasks, zoom]);

  const redrawCanvas = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = img.width;
    canvas.height = img.height;

    // Draw background image
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);

    // Draw previous completed selections (polygons)
    selections.forEach((sel, idx) => {
      if (sel.points && sel.points.length > 2) {
        ctx.beginPath();
        ctx.moveTo(sel.points[0].x, sel.points[0].y);
        for (let i = 1; i < sel.points.length; i++) {
          ctx.lineTo(sel.points[i].x, sel.points[i].y);
        }
        ctx.closePath();
        ctx.fillStyle = idx % 2 === 0 ? 'rgba(45, 74, 62, 0.35)' : 'rgba(139, 90, 43, 0.35)';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = idx % 2 === 0 ? '#2D4A3E' : '#8B5A2B';
        ctx.stroke();

        // Draw label
        if (sel.points[0]) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(sel.points[0].x, sel.points[0].y - 28, 120, 24);
          ctx.fillStyle = '#2D4A3E';
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText(sel.wallName, sel.points[0].x + 6, sel.points[0].y - 12);
        }
      }
    });

    // Draw current polygon points being constructed
    if (currentPoints.length > 0) {
      ctx.beginPath();
      ctx.moveTo(currentPoints[0].x, currentPoints[0].y);
      for (let i = 1; i < currentPoints.length; i++) {
        ctx.lineTo(currentPoints[i].x, currentPoints[i].y);
      }
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#C29B38';
      ctx.stroke();

      currentPoints.forEach((pt, i) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = i === 0 ? '#117A65' : '#C29B38';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();
      });
    }

    // Draw brush strokes
    brushMasks.forEach(bm => {
      ctx.beginPath();
      ctx.arc(bm.x, bm.y, bm.size / 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(132, 169, 140, 0.4)';
      ctx.fill();
    });
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    if (tool === 'polygon') {
      setCurrentPoints([...currentPoints, { x, y }]);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (tool === 'brush' || tool === 'eraser') {
      setIsDrawing(true);
      handleBrushMove(e);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDrawing && (tool === 'brush' || tool === 'eraser')) {
      handleBrushMove(e);
    }
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const handleBrushMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    if (tool === 'brush') {
      setBrushMasks(prev => [...prev, { x, y, size: brushSize }]);
    } else if (tool === 'eraser') {
      setBrushMasks(prev => prev.filter(bm => Math.hypot(bm.x - x, bm.y - y) > brushSize));
    }
  };

  const closePolygon = () => {
    if (currentPoints.length < 3) {
      alert('A polygon wall selection requires at least 3 points.');
      return;
    }
    const newSelection: WallSelection = {
      id: 'wall_' + Date.now(),
      wallName: selectedWallName,
      points: currentPoints,
      opacity: 1,
      brightness: 1,
      finish: 'matte'
    };
    setSelections([...selections, newSelection]);
    setCurrentPoints([]);
    setSelectedWallName(`Wall ${String.fromCharCode(65 + selections.length + 1)}`);
  };

  const handleUndo = () => {
    if (currentPoints.length > 0) {
      setCurrentPoints(currentPoints.slice(0, -1));
    } else if (selections.length > 0) {
      setSelections(selections.slice(0, -1));
    }
  };

  const handleClear = () => {
    setCurrentPoints([]);
    setSelections([]);
    setBrushMasks([]);
  };

  const handleProceed = () => {
    if (selections.length === 0 && brushMasks.length === 0 && currentPoints.length < 3) {
      alert('Please select at least one wall before proceeding to the paint preview studio.');
      return;
    }
    let finalSelections = [...selections];
    if (brushMasks.length > 0 && finalSelections.length === 0) {
      // Convert brush masks into a pseudo polygon or keep selections
      finalSelections.push({
        id: 'wall_brush_1',
        wallName: 'Brush Selected Wall',
        points: brushMasks.map(bm => ({ x: bm.x, y: bm.y })),
        opacity: 1,
        brightness: 1,
        finish: 'matte'
      });
    }
    onSaveSelections(finalSelections);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header & Controls Bar */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#EAE4DC] flex flex-col lg:flex-row justify-between items-center gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[#8B5A2B] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Step 2 of 3 • Wall Selection Studio</span>
            </div>
            <h1 className="text-2xl font-serif font-bold text-[#2D4A3E]">{projectName}</h1>
          </div>

          {/* Tools Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-[#FAF8F5] p-1.5 rounded-2xl border border-[#EAE4DC] flex items-center space-x-1">
              <button
                onClick={() => setTool('polygon')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  tool === 'polygon' ? 'bg-[#2D4A3E] text-white shadow-xs' : 'text-[#2D4A3E] hover:bg-white'
                }`}
              >
                <MousePointer className="w-4 h-4" />
                <span>Polygon Points</span>
              </button>
              <button
                onClick={() => setTool('brush')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  tool === 'brush' ? 'bg-[#2D4A3E] text-white shadow-xs' : 'text-[#2D4A3E] hover:bg-white'
                }`}
              >
                <Paintbrush className="w-4 h-4" />
                <span>Brush</span>
              </button>
              <button
                onClick={() => setTool('eraser')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  tool === 'eraser' ? 'bg-[#2D4A3E] text-white shadow-xs' : 'text-[#2D4A3E] hover:bg-white'
                }`}
              >
                <Eraser className="w-4 h-4" />
                <span>Eraser</span>
              </button>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={handleUndo}
                className="p-2.5 bg-white border border-[#EAE4DC] rounded-xl text-[#2D4A3E] hover:bg-[#FAF8F5]"
                title="Undo last point"
              >
                <Undo className="w-4 h-4" />
              </button>
              <button
                onClick={handleClear}
                className="p-2.5 bg-white border border-[#EAE4DC] rounded-xl text-[#C0392B] hover:bg-[#FDEDEC]"
                title="Clear all selections"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleProceed}
              className="px-6 py-3 bg-[#2D4A3E] text-white rounded-xl text-sm font-semibold hover:bg-[#233a30] shadow-md flex items-center space-x-2"
            >
              <span>Continue to Paint Studio</span>
              <Check className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Canvas Area */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Canvas Viewport */}
          <div className="lg:col-span-3 bg-white p-6 rounded-3xl border border-[#EAE4DC] shadow-lg flex flex-col items-center overflow-auto">
            <div className="text-xs text-[#7C6F64] mb-3">
              {tool === 'polygon' ? 'Click around the wall corners to create a polygon. Click "Close Polygon" when finished.' : 'Click and drag over walls to paint the selection mask.'}
            </div>
            <div className="relative border-2 border-[#EAE4DC] rounded-2xl overflow-hidden shadow-inner max-w-full">
              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                className="cursor-crosshair max-w-full h-auto block"
              />
            </div>
            {currentPoints.length > 2 && tool === 'polygon' && (
              <div className="mt-4">
                <button
                  onClick={closePolygon}
                  className="px-6 py-2.5 bg-[#8B5A2B] text-white rounded-xl text-sm font-semibold hover:bg-[#724822] shadow-md"
                >
                  Close & Save Polygon ({selectedWallName})
                </button>
              </div>
            )}
          </div>

          {/* Sidebar - Wall List & Settings */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-[#EAE4DC] space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#2D4A3E] flex items-center space-x-2">
                <Layers className="w-4 h-4 text-[#8B5A2B]" />
                <span>Selected Walls ({selections.length})</span>
              </h3>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {selections.length === 0 ? (
                  <p className="text-xs text-[#7C6F64] italic">No walls selected yet. Click points on the image to define a wall.</p>
                ) : (
                  selections.map((sel, idx) => (
                    <div key={sel.id} className="p-3 bg-[#FAF8F5] rounded-2xl border border-[#EAE4DC] flex justify-between items-center">
                      <div>
                        <div className="text-xs font-bold text-[#2D4A3E]">{sel.wallName}</div>
                        <div className="text-[10px] text-[#7C6F64]">{sel.points?.length || 0} vertices</div>
                      </div>
                      <button
                        onClick={() => setSelections(selections.filter(s => s.id !== sel.id))}
                        className="text-[#C0392B] hover:bg-white p-1 rounded-lg"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="pt-4 border-t border-[#EAE4DC] space-y-3">
                <label className="block text-xs font-semibold text-[#7C6F64]">Current Wall Name</label>
                <input
                  type="text"
                  value={selectedWallName}
                  onChange={(e) => setSelectedWallName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-xs font-semibold text-[#2D4A3E]"
                />
              </div>

              {(tool === 'brush' || tool === 'eraser') && (
                <div className="pt-4 border-t border-[#EAE4DC] space-y-2">
                  <div className="flex justify-between text-xs text-[#7C6F64]">
                    <span>Brush Size</span>
                    <span>{brushSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="80"
                    value={brushSize}
                    onChange={(e) => setBrushSize(Number(e.target.value))}
                    className="w-full accent-[#2D4A3E]"
                  />
                </div>
              )}
            </div>

            <button
              onClick={onBack}
              className="w-full py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-2xl text-xs font-semibold text-[#7C6F64] hover:bg-[#F2ECE4]"
            >
              Back to Room Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
