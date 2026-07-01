import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data';
import { MapPin, Calendar, Ruler, ArrowRight, Construction } from 'lucide-react';

interface ProjectsProps {
  onNavigate: (page: string, params?: { id?: string; category?: string }) => void;
  initialFilter?: string;
}

export default function Projects({ onNavigate, initialFilter }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    if (initialFilter) {
      setActiveFilter(initialFilter);
    }
  }, [initialFilter]);

  const filters = [
    { label: 'All Projects', value: 'all' },
    { label: 'Residential', value: 'residential' },
    { label: 'Commercial', value: 'commercial' },
    { label: 'Industrial', value: 'industrial' },
    { label: 'Infrastructure', value: 'infrastructure' },
    { label: 'Renovation', value: 'renovation' },
    { label: 'Luxury Villas', value: 'luxury-villas' },
    { label: 'Corporate Offices', value: 'corporate-offices' },
  ];

  // Dynamically filter matching items
  const filteredProjects = PROJECTS_DATA.filter(project => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'residential') {
      // Mapped to residential or luxury-villas
      return project.category === 'residential' || project.category === 'luxury-villas';
    }
    return project.category === activeFilter;
  });

  return (
    <div id="projects-portfolio-container" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Projects Hero Banner */}
      <section className="relative py-20 bg-neutral-900 border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
            alt="Skyscraper architectural framework"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 z-10">
          <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500">
            AUREON GLOBAL PORTFOLIO
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tighter text-white uppercase leading-none">
            Our Signature <span className="font-serif italic text-amber-500 normal-case">Projects</span>
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Explore landmark residential, commercial, industrial and infrastructure projects completed with precision, sustainability, and architectural innovation.
          </p>
        </div>
      </section>

      {/* Filter Buttons Segment */}
      <section className="py-12 bg-neutral-950 border-b border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filters.map((filter) => {
              const isSelected = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`text-[10px] font-bold uppercase tracking-wider py-3 px-5 border transition duration-300 cursor-pointer focus:outline-none ${
                    isSelected
                      ? 'bg-amber-500 border-amber-500 text-neutral-950 shadow-xl'
                      : 'bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsive Masonry / Grid Layout with Premium Spacing */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                key={project.id}
                className="bg-neutral-900/40 border border-neutral-900/80 overflow-hidden flex flex-col justify-between group h-full shadow-lg"
              >
                <div>
                  {/* Cinematic Photo Frame */}
                  <div className="relative aspect-video overflow-hidden border-b border-neutral-900 bg-neutral-950">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-104 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-[9px] font-bold uppercase tracking-widest bg-neutral-950/90 text-amber-500 border border-neutral-800 py-1 px-2.5">
                        {project.category.replace('-', ' ')}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className={`text-[9px] font-bold uppercase tracking-widest py-1 px-2.5 border ${
                        project.status === 'Completed' 
                          ? 'bg-neutral-950/90 text-emerald-400 border-neutral-850' 
                          : 'bg-neutral-950/90 text-amber-500 border-neutral-850'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Body Specs Info */}
                  <div className="p-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-amber-500/80" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-amber-500/80" />
                        <span>Completed {project.year}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Ruler className="w-3.5 h-3.5 text-amber-500/80" />
                        <span>{project.size}</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-neutral-100 group-hover:text-amber-500 transition-colors duration-200">
                      {project.name}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-medium line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-between">
                    <span className="text-[10px] text-neutral-500 font-mono">ID: {project.id}</span>
                    <button
                      onClick={() => onNavigate('project-details', { id: project.id })}
                      className="group flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500 hover:text-white transition duration-300 cursor-pointer focus:outline-none"
                    >
                      <span>View Specifications</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="py-20 text-center space-y-4">
            <div className="inline-flex p-3 bg-neutral-900 rounded-full text-amber-500 border border-neutral-800">
              <Construction className="w-8 h-8 animate-bounce" />
            </div>
            <h3 className="text-lg font-bold">No structural developments matching this filter</h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto font-medium">
              We are currently drafting contracts in this sector. Select another filter category to view active and completed builds.
            </p>
          </div>
        )}
      </section>

    </div>
  );
}
