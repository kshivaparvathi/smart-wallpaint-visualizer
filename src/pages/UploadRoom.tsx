import React, { useState } from 'react';
import { Upload, Image as ImageIcon, ArrowRight, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';

interface UploadRoomProps {
  onImageSelected: (imageUrl: string, projectName: string) => void;
}

export const UploadRoom: React.FC<UploadRoomProps> = ({ onImageSelected }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [projectName, setProjectName] = useState('My Living Room Design');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sampleRooms = [
    { name: 'Spacious Living Room', url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000' },
    { name: 'Modern Bedroom Interior', url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1000' },
    { name: 'Minimalist Dining Space', url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000' }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
        setError('Please upload a valid JPG, JPEG or PNG image file.');
        return;
      }
      setError('');
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setPreviewUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectSample = (url: string, name: string) => {
    setPreviewUrl(url);
    setSelectedFile(null);
    setProjectName(name);
    setError('');
  };

  const handleUploadSubmit = async () => {
    if (!previewUrl) {
      setError('Please upload or select a room photograph first.');
      return;
    }

    setLoading(true);
    try {
      let finalUrl = previewUrl;
      if (selectedFile) {
        const res = await api.uploads.room(selectedFile);
        finalUrl = res.imageUrl;
      }
      onImageSelected(finalUrl, projectName);
    } catch (err: any) {
      setError(err.message || 'Failed to upload room image.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] py-12 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 bg-[#2D4A3E]/10 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#2D4A3E]">
            <Sparkles className="w-3.5 h-3.5 text-[#C29B38]" />
            <span>Step 1 of 3</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D4A3E]">Upload Your Room Photograph</h1>
          <p className="text-[#6B5B52] max-w-xl mx-auto text-sm">
            Upload a clear, well-lit photo of the room you want to paint. Ensure walls are clearly visible for precise selection.
          </p>
        </div>

        {error && (
          <div className="bg-[#FDEDEC] border border-[#F5B7B1] text-[#C0392B] px-4 py-3 rounded-2xl text-sm text-center">
            {error}
          </div>
        )}

        <div className="bg-white p-8 rounded-3xl shadow-lg border border-[#EAE4DC] space-y-8">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#7C6F64] mb-2">Project Name</label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm font-semibold text-[#2D4A3E] focus:outline-none focus:border-[#2D4A3E]"
              placeholder="e.g. Master Bedroom Makeover"
            />
          </div>

          {!previewUrl ? (
            <div className="border-2 border-dashed border-[#D1C7BD] rounded-3xl p-12 text-center bg-[#FAF8F5] hover:bg-[#F2ECE4] transition-all relative">
              <input
                type="file"
                accept="image/png, image/jpeg, image/jpg"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="w-16 h-16 bg-[#2D4A3E] text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
                <Upload className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#2D4A3E] mb-1">Drag and drop your room photo here</h3>
              <p className="text-sm text-[#7C6F64] mb-4">Supports JPG, JPEG and PNG up to 10MB</p>
              <span className="inline-block px-6 py-2.5 bg-white text-[#2D4A3E] border border-[#EAE4DC] rounded-xl text-xs font-semibold shadow-xs">
                Browse Files
              </span>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-[#EAE4DC] shadow-md bg-black/5">
                <img src={previewUrl} alt="Room Preview" className="w-full h-96 object-cover" />
                <button
                  onClick={() => { setPreviewUrl(''); setSelectedFile(null); }}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white text-[#C0392B] p-2 rounded-full shadow-lg transition-all"
                  title="Remove Image"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#117A65] font-semibold flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Image ready for wall selection studio</span>
                </span>
                <button
                  onClick={() => { setPreviewUrl(''); setSelectedFile(null); }}
                  className="text-xs text-[#8B5A2B] hover:underline font-semibold"
                >
                  Choose Different Photo
                </button>
              </div>
            </div>
          )}

          {/* Sample Rooms */}
          <div className="pt-6 border-t border-[#EAE4DC]">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#7C6F64] mb-4">Or Try With Sample Room Photos</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {sampleRooms.map((room, idx) => (
                <div
                  key={idx}
                  onClick={() => handleSelectSample(room.url, room.name)}
                  className="group cursor-pointer rounded-2xl overflow-hidden border border-[#EAE4DC] bg-[#FAF8F5] p-2 hover:border-[#2D4A3E] transition-all"
                >
                  <img src={room.url} alt={room.name} className="w-full h-28 object-cover rounded-xl mb-2 group-hover:scale-105 transition-transform" />
                  <div className="text-xs font-bold text-[#2D4A3E] text-center truncate">{room.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 flex justify-end">
            <button
              onClick={handleUploadSubmit}
              disabled={loading || !previewUrl}
              className="px-8 py-4 bg-[#2D4A3E] text-white rounded-2xl font-semibold hover:bg-[#233a30] transition-all shadow-md flex items-center space-x-2 disabled:opacity-50"
            >
              <span>{loading ? 'Processing Image...' : 'Continue to Wall Selection Studio'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
