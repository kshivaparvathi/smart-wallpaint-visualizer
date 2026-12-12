import React, { useState, useEffect } from 'react';
import { Search, Heart, Sparkles, Check, Plus, Palette as PaletteIcon } from 'lucide-react';
import { ColorItem } from '../types';
import { api, DEFAULT_COLORS } from '../services/api';

interface PaintColourStudioProps {
  onSelectColor?: (color: ColorItem) => void;
  selectedColorId?: string;
}

export const PaintColourStudio: React.FC<PaintColourStudioProps> = ({ onSelectColor, selectedColorId }) => {
  const [colors, setColors] = useState<ColorItem[]>(DEFAULT_COLORS);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [customHex, setCustomHex] = useState('#84A98C');
  const [customName, setCustomName] = useState('Custom Designer Shade');
  const [activeTab, setActiveTab] = useState<'library' | 'custom' | 'favorites'>('library');

  const categories = ['All', 'White', 'Cream', 'Beige', 'Blue', 'Green', 'Yellow', 'Pink', 'Grey', 'Red', 'Brown', 'Purple'];

  useEffect(() => {
    loadColors();
  }, []);

  const loadColors = async () => {
    try {
      const data = await api.colors.list();
      if (data && data.length > 0) setColors(data);
      const favData = await api.favorites.get().catch(() => ({ colorIds: [] }));
      if (favData && favData.colorIds) {
        setFavorites(favData.colorIds.map((c: any) => c._id || c));
      }
    } catch {
      // Use defaults
    }
  };

  const toggleFavorite = async (colorId: string) => {
    try {
      if (favorites.includes(colorId)) {
        await api.favorites.remove({ colorId });
        setFavorites(favorites.filter(id => id !== colorId));
      } else {
        await api.favorites.add({ colorId });
        setFavorites([...favorites, colorId]);
      }
    } catch {
      if (favorites.includes(colorId)) {
        setFavorites(favorites.filter(id => id !== colorId));
      } else {
        setFavorites([...favorites, colorId]);
      }
    }
  };

  const filteredColors = colors.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.hexCode.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesTab = activeTab !== 'favorites' || favorites.includes(c._id);
    return matchesSearch && matchesCategory && matchesTab;
  });

  const handleAddCustom = () => {
    const newColor: ColorItem = {
      _id: 'custom_' + Date.now(),
      name: customName,
      hexCode: customHex,
      rgbCode: '132, 169, 140',
      category: 'Custom',
      finishTypes: ['matte', 'glossy', 'satin'],
      isActive: true
    };
    setColors([newColor, ...colors]);
    if (onSelectColor) onSelectColor(newColor);
    alert(`Custom colour "${customName}" added successfully!`);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#EAE4DC] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-[#2D4A3E]/10 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#2D4A3E]">
              <Sparkles className="w-3.5 h-3.5 text-[#C29B38]" />
              <span>Designer Colour Studio</span>
            </div>
            <h1 className="text-3xl font-serif font-bold text-[#2D4A3E]">Paint Colour Library</h1>
            <p className="text-sm text-[#7C6F64]">Explore 100+ curated residential shades, custom HEX pickers, and favourite collections.</p>
          </div>

          <div className="flex bg-[#FAF8F5] p-1.5 rounded-2xl border border-[#EAE4DC]">
            <button
              onClick={() => setActiveTab('library')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'library' ? 'bg-[#2D4A3E] text-white shadow-xs' : 'text-[#2D4A3E] hover:bg-white'
              }`}
            >
              All Library
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'favorites' ? 'bg-[#2D4A3E] text-white shadow-xs' : 'text-[#2D4A3E] hover:bg-white'
              }`}
            >
              Favourites ({favorites.length})
            </button>
            <button
              onClick={() => setActiveTab('custom')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'custom' ? 'bg-[#2D4A3E] text-white shadow-xs' : 'text-[#2D4A3E] hover:bg-white'
              }`}
            >
              Custom Color Picker
            </button>
          </div>
        </div>

        {activeTab === 'custom' ? (
          <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl shadow-lg border border-[#EAE4DC] space-y-6">
            <h3 className="text-xl font-serif font-bold text-[#2D4A3E]">Create Custom Paint Shade</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7C6F64] mb-2">Shade Name</label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm font-semibold text-[#2D4A3E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7C6F64] mb-2">Colour Picker & HEX</label>
                <div className="flex items-center space-x-4">
                  <input
                    type="color"
                    value={customHex}
                    onChange={(e) => setCustomHex(e.target.value)}
                    className="w-16 h-16 rounded-2xl border-2 border-[#EAE4DC] cursor-pointer p-1 bg-white"
                  />
                  <input
                    type="text"
                    value={customHex}
                    onChange={(e) => setCustomHex(e.target.value)}
                    className="flex-1 px-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl font-mono text-sm uppercase text-[#2D4A3E]"
                  />
                </div>
              </div>

              <div
                className="w-full h-32 rounded-2xl shadow-inner border border-[#EAE4DC]"
                style={{ backgroundColor: customHex }}
              ></div>

              <button
                onClick={handleAddCustom}
                className="w-full py-3.5 bg-[#2D4A3E] text-white rounded-xl font-semibold hover:bg-[#233a30] shadow-md flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Save & Apply Custom Shade</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Search & Category Filter */}
            <div className="bg-white p-6 rounded-3xl shadow-xs border border-[#EAE4DC] flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="relative w-full md:w-96">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7C6F64]">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Search by colour name or HEX code..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-[#FAF8F5] border border-[#EAE4DC] rounded-xl text-sm text-[#2D4A3E] focus:outline-none focus:border-[#2D4A3E]"
                />
              </div>

              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      selectedCategory === cat ? 'bg-[#2D4A3E] text-white shadow-xs' : 'bg-[#FAF8F5] text-[#7C6F64] hover:bg-[#F2ECE4]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Colour Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredColors.map((color) => {
                const isFav = favorites.includes(color._id);
                const isSelected = selectedColorId === color._id;
                return (
                  <div
                    key={color._id}
                    className={`bg-white p-5 rounded-3xl border transition-all shadow-xs group ${
                      isSelected ? 'border-2 border-[#2D4A3E] shadow-md' : 'border-[#EAE4DC] hover:border-[#2D4A3E]'
                    }`}
                  >
                    <div
                      className="w-full h-36 rounded-2xl mb-4 shadow-inner relative group-hover:scale-105 transition-transform"
                      style={{ backgroundColor: color.hexCode }}
                    >
                      <button
                        onClick={() => toggleFavorite(color._id)}
                        className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md shadow-md transition-all ${
                          isFav ? 'bg-white text-[#C0392B]' : 'bg-white/80 text-[#7C6F64] hover:text-[#C0392B]'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-[#2D4A3E] text-base">{color.name}</h3>
                        <span className="text-xs font-mono font-semibold text-[#7C6F64]">{color.hexCode}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs text-[#7C6F64]">
                        <span className="bg-[#FAF8F5] px-2.5 py-1 rounded-full">{color.category}</span>
                        <span>RGB: {color.rgbCode}</span>
                      </div>

                      {onSelectColor && (
                        <button
                          onClick={() => onSelectColor(color)}
                          className={`w-full mt-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
                            isSelected ? 'bg-[#2D4A3E] text-white' : 'bg-[#FAF8F5] text-[#2D4A3E] hover:bg-[#F2ECE4]'
                          }`}
                        >
                          <Check className="w-4 h-4" />
                          <span>{isSelected ? 'Applied to Wall' : 'Select Colour'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
