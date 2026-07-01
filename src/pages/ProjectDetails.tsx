import { useEffect } from 'react';
import { PROJECTS_DATA } from '../data';
import { 
  MapPin, Calendar, Ruler, CheckCircle2, ChevronRight, ChevronLeft, 
  Layers, HardHat, FileText, ArrowRight, Star
} from 'lucide-react';

interface ProjectDetailsProps {
  projectId?: string;
  onNavigate: (page: string, params?: { id?: string; category?: string }) => void;
}

export default function ProjectDetails({ projectId, onNavigate }: ProjectDetailsProps) {
  const currentProject = PROJECTS_DATA.find(p => p.id === projectId) || PROJECTS_DATA[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [projectId]);

  // Handle Next and Previous Project Navigation
  const currentIndex = PROJECTS_DATA.findIndex(p => p.id === currentProject.id);
  const nextProject = PROJECTS_DATA[(currentIndex + 1) % PROJECTS_DATA.length];
  const prevProject = PROJECTS_DATA[(currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length];

  const handleNextProject = () => {
    onNavigate('project-details', { id: nextProject.id });
  };

  const handlePrevProject = () => {
    onNavigate('project-details', { id: prevProject.id });
  };

  // Find related projects (sharing the same category or location, excluding self)
  const relatedProjects = PROJECTS_DATA.filter(
    p => p.id !== currentProject.id && (p.category === currentProject.category || p.location !== '')
  ).slice(0, 2);

  return (
    <div id="project-details-container" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Cinematic Hero Header */}
      <section className="relative h-[60vh] sm:h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={currentProject.image}
            alt={currentProject.name}
            className="w-full h-full object-cover opacity-35"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 z-10 w-full">
          <div className="space-y-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-amber-500 text-neutral-950 px-3 py-1">
                {currentProject.category.replace('-', ' ')}
              </span>
              <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 border ${
                currentProject.status === 'Completed' ? 'border-emerald-500 text-emerald-400' : 'border-amber-500 text-amber-500'
              }`}>
                {currentProject.status}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white uppercase leading-tight">
              {currentProject.name}
            </h1>
            <p className="text-sm text-neutral-300 italic max-w-2xl">
              "{currentProject.tagline}"
            </p>

            {/* Quick Metrics Bar */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-6 border-t border-neutral-900 text-xs text-neutral-400 uppercase font-semibold">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>{currentProject.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-500" />
                <span>Year: {currentProject.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <Ruler className="w-4 h-4 text-amber-500" />
                <span>Size: {currentProject.size}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative & specifications */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Overview, Challenge, Solution, Materials */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Overview */}
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-amber-500 border-l border-amber-500 pl-3">
                Project Overview
              </h2>
              <p className="text-xs text-neutral-300 leading-relaxed font-medium">
                {currentProject.description}
              </p>
            </div>

            {/* Challenge & Solution Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-neutral-900">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-red-400">
                  <Layers className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">The Engineering Challenge</h4>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                  {currentProject.challenge}
                </p>
              </div>

              <div className="space-y-3 border-t sm:border-t-0 sm:border-l border-neutral-900 pt-6 sm:pt-0 sm:pl-8">
                <div className="flex items-center gap-2 text-emerald-400">
                  <HardHat className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">The Implemented Solution</h4>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                  {currentProject.solution}
                </p>
              </div>
            </div>

            {/* Materials Used */}
            <div className="space-y-4 pt-6 border-t border-neutral-900">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">
                Premium Sourced Materials
              </h4>
              <div className="flex flex-wrap gap-2">
                {currentProject.materials.map((mat, i) => (
                  <span key={i} className="text-[10px] font-bold uppercase tracking-wide bg-neutral-900 border border-neutral-800 text-neutral-300 py-2 px-4">
                    • {mat}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Timeline Process */}
            <div className="space-y-6 pt-6 border-t border-neutral-900">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">
                Structural Phase Timeline & Milestones
              </h4>
              <div className="space-y-3">
                {currentProject.timeline.map((phase, idx) => (
                  <div key={idx} className="bg-neutral-900 p-4 border border-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h5 className="text-xs font-bold text-neutral-200 uppercase tracking-wider">{phase.phase}</h5>
                      <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">Allocated: {phase.duration}</span>
                    </div>
                    <span className="text-[9px] uppercase tracking-widest font-bold border border-emerald-500 text-emerald-400 px-2 py-1 shrink-0 text-center">
                      {phase.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            {currentProject.testimonial && (
              <div className="bg-neutral-900/50 p-8 border border-neutral-900 mt-12 relative overflow-hidden">
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4.5 h-4.5 fill-current" />)}
                </div>
                <blockquote className="text-xs text-neutral-300 leading-relaxed italic font-medium mb-6">
                  "{currentProject.testimonial.quote}"
                </blockquote>
                <div className="border-t border-neutral-950 pt-4 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-neutral-200">{currentProject.testimonial.author}</h5>
                    <p className="text-[9px] text-neutral-500 uppercase tracking-wider">{currentProject.testimonial.role}</p>
                  </div>
                  <span className="text-[9px] text-amber-500 font-extrabold uppercase tracking-wider">Verified Endorsement</span>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Specifications & Documents Info */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Specs Panel */}
            <div className="bg-neutral-900 p-6 border border-neutral-900 space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b border-neutral-800 pb-3">
                Technical Specifications
              </h3>
              <div className="space-y-4">
                {currentProject.specifications.map((spec, i) => (
                  <div key={i} className="space-y-1">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold block">{spec.label}</span>
                    <span className="text-xs text-neutral-200 font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Document downloads placeholder */}
            <div className="bg-neutral-900/40 p-6 border border-neutral-900 space-y-4 text-center">
              <FileText className="w-8 h-8 text-amber-500 mx-auto" />
              <h4 className="text-xs font-bold uppercase text-neutral-200">Engineering Portfolio</h4>
              <p className="text-[10px] text-neutral-500 leading-relaxed">
                Download the technical specifications, structural schematics, and structural calculations booklet.
              </p>
              <button 
                onClick={() => alert('Structural blueprints downloading under NDA.')}
                className="w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 text-[10px] uppercase tracking-wider font-bold border border-neutral-800 transition cursor-pointer"
              >
                Download Blueprint Packet (PDF)
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Next/Prev Project Navigation */}
      <section className="py-12 border-y border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={handlePrevProject}
            className="group flex items-center gap-4 text-left p-3 hover:bg-neutral-900/60 transition duration-300 focus:outline-none cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-neutral-400 group-hover:text-amber-500 transition-colors" />
            <div>
              <span className="text-[9px] uppercase text-neutral-500 font-bold tracking-widest block">Previous Landmark</span>
              <span className="text-xs font-bold text-neutral-300 group-hover:text-white truncate max-w-xs block">{prevProject.name}</span>
            </div>
          </button>

          <button
            onClick={handleNextProject}
            className="group flex items-center gap-4 text-right p-3 hover:bg-neutral-900/60 transition duration-300 focus:outline-none cursor-pointer"
          >
            <div className="text-right">
              <span className="text-[9px] uppercase text-neutral-500 font-bold tracking-widest block">Next Landmark</span>
              <span className="text-xs font-bold text-neutral-300 group-hover:text-white truncate max-w-xs block">{nextProject.name}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-amber-500 transition-colors" />
          </button>
        </div>
      </section>

      {/* CTA START YOUR PROJECT */}
      <section className="py-24 bg-neutral-950 text-center space-y-6">
        <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">COORDINATE BLUEPRINTS</span>
        <h2 className="text-2xl sm:text-3xl font-light uppercase tracking-tight">Start Your Custom Build Journey</h2>
        <p className="text-xs text-neutral-400 max-w-xl mx-auto font-medium leading-relaxed">
          Our senior Estimators and Project Managers stand ready to evaluate your architectural plans, zoning parameters, and structural demands.
        </p>
        <div className="pt-4">
          <button
            onClick={() => onNavigate('request-quote')}
            className="bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-bold uppercase tracking-widest py-3.5 px-8 transition duration-300 cursor-pointer"
          >
            Start Your Project Today
          </button>
        </div>
      </section>

    </div>
  );
}
