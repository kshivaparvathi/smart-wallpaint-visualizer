import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Layers, Download, Sliders, Palette, Star, Play, Upload } from 'lucide-react';
import { ColorItem } from '../types';

interface LandingProps {
  onStart: () => void;
  colors: ColorItem[];
}

export const Landing: React.FC<LandingProps> = ({ onStart, colors }) => {
  const inspirationalRooms = [
    {
      title: 'Modern Minimalist Living Room',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800',
      tag: 'Sage Sanctuary'
    },
    {
      title: 'Cozy Scandinavian Bedroom',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800',
      tag: 'Pure Alabaster'
    },
    {
      title: 'Sophisticated Dining Space',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800',
      tag: 'Forest Canopy'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2D4A3E]">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32 bg-gradient-to-b from-[#F4EFE6] to-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-[#2D4A3E]/10 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#2D4A3E]">
                <Sparkles className="w-3.5 h-3.5 text-[#C29B38]" />
                <span>Next-Gen Interior Paint Visualizer</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#2D4A3E] leading-[1.15]">
                Visualize Your Dream Walls <span className="text-[#8B5A2B] italic">Before You Paint</span>
              </h1>
              <p className="text-lg text-[#6B5B52] leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Upload room photographs, manually select walls with precision polygon & brush controls, experiment with 100+ designer paint colours, and preview matte, glossy, or satin finishes instantly.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={onStart}
                  className="w-full sm:w-auto px-8 py-4 bg-[#2D4A3E] text-[#FAF8F5] rounded-2xl font-semibold hover:bg-[#233a30] shadow-lg shadow-[#2D4A3E]/20 flex items-center justify-center space-x-3 transition-all transform hover:-translate-y-0.5"
                >
                  <span>Start Visualizing Now</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={onStart}
                  className="w-full sm:w-auto px-8 py-4 bg-white text-[#2D4A3E] border border-[#EAE4DC] rounded-2xl font-semibold hover:bg-[#F2ECE4] flex items-center justify-center space-x-2 transition-all"
                >
                  <Play className="w-4 h-4 text-[#C29B38] fill-current" />
                  <span>Explore Gallery</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 grid grid-cols-3 gap-6 border-t border-[#EAE4DC] max-w-lg mx-auto lg:mx-0">
                <div>
                  <div className="text-2xl font-serif font-bold text-[#2D4A3E]">100%</div>
                  <div className="text-xs text-[#7C6F64]">Manual Wall Precision</div>
                </div>
                <div>
                  <div className="text-2xl font-serif font-bold text-[#2D4A3E]">Multiple</div>
                  <div className="text-xs text-[#7C6F64]">Wall Finishes & Tones</div>
                </div>
                <div>
                  <div className="text-2xl font-serif font-bold text-[#2D4A3E]">Zero</div>
                  <div className="text-xs text-[#7C6F64]">Repainting Mistakes</div>
                </div>
              </div>
            </div>

            {/* Hero Image Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-4 bg-gradient-to-tr from-[#8B5A2B]/20 to-[#2D4A3E]/20 rounded-3xl filter blur-xl transform rotate-2"></div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                  <img
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800"
                    alt="Interior Paint Visualizer Showcase"
                    className="w-full h-[460px] object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/40 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-[#8B5A2B]">Active Preview</div>
                      <div className="text-sm font-bold text-[#2D4A3E]">Sage Sanctuary (Satin Finish)</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#84A98C] border-2 border-white shadow-md"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#8B5A2B]">Simple 4-Step Process</h2>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D4A3E]">How Smart Wall Paint Works</h3>
            <p className="text-[#6B5B52]">Transform your space in minutes with our professional canvas selection and blending tools.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Upload Room Photo',
                desc: 'Upload any JPG, PNG or JPEG photograph of your living room, bedroom or kitchen.',
                icon: Upload
              },
              {
                step: '02',
                title: 'Select Walls',
                desc: 'Use polygon point-clicking or brush tools to precisely isolate wall areas.',
                icon: Layers
              },
              {
                step: '03',
                title: 'Choose Colour & Finish',
                desc: 'Pick from 100+ designer colours and adjust matte, glossy, or satin finishes.',
                icon: Palette
              },
              {
                step: '04',
                title: 'Compare & Save',
                desc: 'Use the before/after slider, save multiple designs, and download high-res PNGs.',
                icon: Download
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#FAF8F5] p-8 rounded-3xl border border-[#EAE4DC] relative group hover:border-[#2D4A3E] transition-all">
                <div className="text-4xl font-serif font-bold text-[#8B5A2B]/30 mb-4">{item.step}</div>
                <div className="w-12 h-12 bg-[#2D4A3E] text-white rounded-2xl flex items-center justify-center mb-6 shadow-md">
                  <item.icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-[#2D4A3E] mb-2">{item.title}</h4>
                <p className="text-sm text-[#6B5B52] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Paint Colours */}
      <section id="colors" className="py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#8B5A2B]">Curated Palette</h2>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D4A3E]">Trending Designer Colours</h3>
              <p className="text-[#6B5B52]">Hand-picked shades formulated for modern residential interiors.</p>
            </div>
            <button
              onClick={onStart}
              className="mt-6 md:mt-0 text-sm font-semibold text-[#2D4A3E] hover:text-[#8B5A2B] flex items-center space-x-1"
            >
              <span>Explore All 100+ Colours</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {colors.slice(0, 6).map((color) => (
              <div key={color._id} className="bg-white p-4 rounded-3xl border border-[#EAE4DC] shadow-xs group hover:shadow-md transition-all">
                <div
                  className="w-full h-32 rounded-2xl mb-4 shadow-inner transition-transform group-hover:scale-105"
                  style={{ backgroundColor: color.hexCode }}
                ></div>
                <h4 className="text-sm font-bold text-[#2D4A3E] truncate">{color.name}</h4>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-[#7C6F64] font-mono">{color.hexCode}</span>
                  <span className="text-[10px] bg-[#F2ECE4] text-[#2D4A3E] px-2 py-0.5 rounded-full font-medium">{color.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Inspiration Gallery */}
      <section id="inspiration" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#8B5A2B]">Design Portfolio</h2>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D4A3E]">Room Inspiration Gallery</h3>
            <p className="text-[#6B5B52]">Explore stunning transformations created by our community using Smart Wall Paint Visualizer.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {inspirationalRooms.map((room, idx) => (
              <div key={idx} className="group relative rounded-3xl overflow-hidden shadow-lg bg-white border border-[#EAE4DC]">
                <div className="aspect-w-16 aspect-h-12 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="text-xs uppercase tracking-wider text-[#C29B38] font-semibold mb-1">{room.tag}</span>
                  <h4 className="text-lg font-serif font-bold">{room.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#8B5A2B]">Testimonials</h2>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D4A3E]">Loved by Homeowners & Designers</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "Smart Wall Paint saved us from making a huge mistake with a dark charcoal color in our small living room. The preview was so accurate!",
                name: "Emily Watson",
                role: "Homeowner"
              },
              {
                quote: "As an interior designer, I use this platform with clients to showcase multiple paint options instantly before ordering samples.",
                name: "Marcus Vance",
                role: "Interior Architect"
              },
              {
                quote: "The manual wall selection and finish adjustments make it feel like professional software. Incredible tool!",
                name: "Priya Sharma",
                role: "DIY Renovation Enthusiast"
              }
            ].map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-[#EAE4DC] shadow-xs space-y-4">
                <div className="flex space-x-1 text-[#C29B38]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#6B5B52] leading-relaxed italic">"{t.quote}"</p>
                <div>
                  <div className="font-bold text-[#2D4A3E]">{t.name}</div>
                  <div className="text-xs text-[#7C6F64]">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
