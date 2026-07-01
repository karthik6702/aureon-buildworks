import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_DATA } from '../data';
import { 
  X, ChevronLeft, ChevronRight, Eye, Grid, Maximize2, MoveLeft
} from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { label: 'All Media', value: 'all' },
    { label: 'Luxury Villas', value: 'villas' },
    { label: 'Commercial Towers', value: 'commercial' },
    { label: 'Industrial Facilities', value: 'industrial' },
    { label: 'Interior Finishes', value: 'interiors' },
    { label: 'Construction Progress', value: 'progress' },
    { label: 'Architecture Details', value: 'details' },
  ];

  const filteredGallery = GALLERY_DATA.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  // Handle Lightbox Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length);
  };

  return (
    <div id="gallery-page-container" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Hero Banner */}
      <section className="relative py-20 bg-neutral-900 border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
            alt="Beautiful architectural details"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 z-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-500">
            AUREON VISUAL ARCHIVES
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white uppercase">
            Visual Media Gallery
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-2xl mx-auto leading-relaxed">
            A curated high-definition archive capturing luxury villas, commercial towers, structural framing, and intricate material joinery details.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-10 bg-neutral-950 border-b border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => {
                  setActiveFilter(cat.value);
                  setLightboxIndex(null);
                }}
                className={`text-[10px] font-bold uppercase tracking-wider py-3 px-5 border transition duration-300 cursor-pointer focus:outline-none ${
                  activeFilter === cat.value
                    ? 'bg-amber-500 border-amber-500 text-neutral-950 shadow-lg'
                    : 'bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredGallery.map((item, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="break-inside-avoid relative overflow-hidden bg-neutral-900 border border-neutral-800 group cursor-pointer"
            >
              <div className="relative overflow-hidden bg-neutral-950">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-103 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Hover overlay details */}
                <div className="absolute inset-0 bg-neutral-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  <div className="flex justify-end">
                    <span className="p-2 bg-neutral-900 border border-neutral-800 text-amber-500">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-500 block mb-1">
                      {item.category}
                    </span>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-neutral-400 leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 bg-neutral-950/98 z-50 flex flex-col justify-between p-4 md:p-8">
            
            {/* Lightbox Header */}
            <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-amber-500">
                  {filteredGallery[lightboxIndex].category}
                </span>
                <span className="text-xs font-bold text-neutral-100 uppercase tracking-wide">
                  {filteredGallery[lightboxIndex].title}
                </span>
              </div>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2.5 bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-neutral-300 hover:text-white transition cursor-pointer focus:outline-none"
                title="Close Gallery (ESC)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Image and Navigation Container */}
            <div className="relative flex-1 flex items-center justify-center p-4">
              
              {/* Prev Arrow */}
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3 bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-850 text-neutral-400 hover:text-white transition cursor-pointer focus:outline-none"
                title="Previous Image (Left Arrow)"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="max-h-[60vh] max-w-[90vw] overflow-hidden border border-neutral-800 shadow-2xl">
                <img
                  src={filteredGallery[lightboxIndex].url}
                  alt={filteredGallery[lightboxIndex].title}
                  className="max-h-[60vh] max-w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Next Arrow */}
              <button
                onClick={handleNext}
                className="absolute right-4 p-3 bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-850 text-neutral-400 hover:text-white transition cursor-pointer focus:outline-none"
                title="Next Image (Right Arrow)"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

            </div>

            {/* Lightbox Footer Descriptions */}
            <div className="border-t border-neutral-900 pt-4 flex flex-col md:flex-row items-center justify-between text-[11px] text-neutral-500 gap-4">
              <p className="max-w-xl text-neutral-400 leading-relaxed italic">
                "{filteredGallery[lightboxIndex].description}"
              </p>
              <span>
                Asset {lightboxIndex + 1} of {filteredGallery.length} • Keyboard Controls Enabled
              </span>
            </div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
