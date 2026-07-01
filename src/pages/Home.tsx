import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, Home as HomeIcon, Factory, Compass, Palette, Hammer, 
  ArrowRight, ShieldCheck, Zap, Award, CheckCircle2, Clock, 
  Eye, Heart, MapPin, ChevronRight, ChevronLeft, Calendar,
  TrendingUp, Users, Sparkles, MessageSquare
} from 'lucide-react';
import { PROJECTS_DATA, SERVICES_DATA, TESTIMONIALS_DATA } from '../data';
import { useState, useEffect } from 'react';

interface HomeProps {
  onNavigate: (page: string, params?: { id?: string; category?: string }) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto scroll testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const stats = [
    { value: '25+', label: 'Years of Experience', icon: Calendar },
    { value: '500+', label: 'Completed Landmark Projects', icon: CheckCircle2 },
    { value: '120+', label: 'In-House Certified Engineers', icon: Users },
    { value: '98.6%', label: 'Happy Client Retention Rate', icon: Heart },
  ];

  const processSteps = [
    { step: '01', title: 'Consultation', desc: 'Understanding your strategic space, structural requirements, and aesthetic goals.' },
    { step: '02', title: 'Planning & Sourcing', desc: 'Detailed cost engineering, material scheduling, and critical path formulation.' },
    { step: '03', title: 'Architectural Modeling', desc: 'Integrated 3D BIM clash modeling ensuring absolute architectural coherence.' },
    { step: '04', title: 'Engineering Approval', desc: 'Deep soil diagnostics, structural mass evaluations, and local safety filings.' },
    { step: '05', title: 'Active Construction', desc: 'Laser-guided substructure works, concrete castings, and superstructure framing.' },
    { step: '06', title: 'Quality Inspection', desc: 'Rigorous pressure tests, acoustical damping verification, and regulatory reviews.' },
    { step: '07', title: 'Timely Delivery', desc: 'Final environmental commissioning, hand-finished detailing, and keys handover.' },
  ];

  const whyChooseUs = [
    { title: 'Engineering Excellence', desc: 'Our senior consultants possess advanced Doctorates and structural licenses, resolving complex foundations over subways or on active fault lines.', icon: Compass },
    { title: 'On-Time Critical Path', desc: 'Using advanced Primavera P6 critical-path tracking systems, we keep logistics running like clockwork, ensuring predictable structural handovers.', icon: Clock },
    { title: 'Certified Experts', desc: 'Every onsite foreman holds supreme safety certifications, coordinating closely with international builders and local inspectorates.', icon: ShieldCheck },
    { title: 'Quality Materials Sourcing', desc: 'We source hand-selected Travertine stone, anti-corrosive silica concretes, and LEED-certifiable high-tension recycled steels.', icon: Award },
    { title: 'Transparent Communication', desc: 'Our Unified Client Portal provides high-definition time-lapse feeds, weekly architectural reports, and structured billing logs.', icon: Eye },
    { title: 'Sustainable Engineering', desc: 'We lead the field in green construction, incorporating carbon-neutral concrete, smart solar envelopes, and geothermal arrays.', icon: Zap },
  ];

  const serviceIcons: Record<string, any> = {
    Home: HomeIcon,
    Building2: Building2,
    Factory: Factory,
    Compass: Compass,
    Palette: Palette,
    Hammer: Hammer,
  };

  return (
    <div id="home-page-container" className="bg-neutral-950 text-white selection:bg-amber-500 selection:text-neutral-950">
      
      {/* SECTION 2: Hero Section */}
      <section id="hero-section" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
            alt="Lumina Corporate Tower Glass Facade"
            className="w-full h-full object-cover object-center opacity-45 scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/90" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold tracking-[0.25em] uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Est. 1998 • Global Engineering Firm
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tighter text-white leading-[0.95] uppercase">
              Crafting <span className="font-serif italic text-amber-500 normal-case">Landmarks</span><br/>
              Building <span className="font-serif italic text-amber-500 normal-case">Trust</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-2xl mx-auto leading-relaxed">
              We design and execute masterfully engineered skyscrapers, state-of-the-art heavy industrial zones, and clifftop luxury estates that stand as monuments to human ingenuity.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
              <button
                onClick={() => onNavigate('projects')}
                className="bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-bold uppercase tracking-widest py-4 px-8 transition duration-300 focus:ring-2 focus:ring-white cursor-pointer"
              >
                Explore Projects
              </button>
              <button
                onClick={() => onNavigate('request-quote')}
                className="bg-transparent hover:bg-white/5 text-white border border-neutral-700 hover:border-white text-xs font-bold uppercase tracking-widest py-4 px-8 transition duration-300 focus:ring-2 focus:ring-neutral-400 cursor-pointer"
              >
                Get Free Quote
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-500 hover:text-white transition duration-300">
          <span className="text-[9px] uppercase tracking-[0.3em] font-bold">Scroll Down</span>
          <div className="w-6 h-10 border border-neutral-700 rounded-full flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-1 h-2 bg-amber-500 rounded-full"
            />
          </div>
        </div>
      </section>

      {/* SECTION 3: Animated Statistics */}
      <section id="statistics-section" className="py-20 bg-neutral-950 border-y border-neutral-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center p-6 bg-neutral-900/30 border border-neutral-900/60"
                >
                  <IconComponent className="w-5 h-5 text-amber-500/80 mb-3" />
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white block mb-1">
                    {stat.value}
                  </span>
                  <span className="text-[10px] sm:text-xs text-neutral-400 font-semibold uppercase tracking-wider">
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: About Preview */}
      <section id="about-preview-section" className="py-24 bg-neutral-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Content Side */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500 block">
                OUR CORPORATE LEGACY
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tighter text-white leading-tight">
                Decades of Structural <span className="font-serif italic text-amber-500">Mastery</span> and Elegant Design
              </h2>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                Established as a specialized structural consulting hub in 1998, Aureon BuildWorks has grown into an international powerhouse. We execute complex heavy civil structures, massive industrial hangars, and the finest luxury clifftop homes.
              </p>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                Our approach integrates advanced design tools with practical structural physics. By resolving challenging soil profiles, subterranean subway routes, and complex coastal environments, we provide builders and clients absolute structural confidence.
              </p>
              
              <div className="pt-4">
                <button
                  onClick={() => onNavigate('about')}
                  className="group flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-amber-500 hover:text-white transition duration-300 cursor-pointer"
                >
                  <span>Learn More About Our Legacy</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                </button>
              </div>
            </div>

            {/* Right Overlapping Images Side */}
            <div className="lg:col-span-6 relative h-[450px] sm:h-[500px]">
              <div className="absolute top-0 left-0 w-3/4 h-3/4 border border-neutral-800 bg-neutral-900/50 overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80"
                  alt="Foreman reviewing architectural drawings on site"
                  className="w-full h-full object-cover opacity-60 hover:opacity-80 transition duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-3/5 h-3/5 border border-neutral-800 bg-neutral-900/50 overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=500&q=80"
                  alt="Modern luxury estate sunset view"
                  className="w-full h-full object-cover opacity-60 hover:opacity-80 transition duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-neutral-950/95 border border-neutral-800 p-6 shadow-2xl max-w-xs hidden sm:block">
                <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-1">Safety First</p>
                <p className="text-[10px] text-neutral-400 leading-relaxed font-medium">
                  Over 1.2 million labor-hours completed without a single structural safety infraction on site.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: Featured Services */}
      <section id="featured-services-section" className="py-24 bg-neutral-950 border-t border-neutral-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500">
              OUR SPHERES OF INFLUENCE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tighter text-white">
              Specialized <span className="font-serif italic text-amber-500">Design &amp; Building</span> Services
            </h2>
            <p className="text-xs text-neutral-400 font-medium">
              We coordinate technical mastery across multiple construction sectors, managing complete project lifecycles from soil drillings to finishing millwork.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service, idx) => {
              const IconComponent = serviceIcons[service.icon] || Building2;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-neutral-900/40 border border-neutral-900/80 hover:border-neutral-800 p-8 transition-all duration-300 flex flex-col justify-between group h-full"
                >
                  <div>
                    <div className="p-3 bg-neutral-900 border border-neutral-800 inline-flex text-amber-500 mb-6 group-hover:bg-amber-500 group-hover:text-neutral-950 transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-100 mb-3 group-hover:text-amber-500 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-neutral-900">
                    <button
                      onClick={() => onNavigate('services', { id: service.id })}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300 hover:text-amber-500 transition duration-300 cursor-pointer"
                    >
                      <span>Explore Engineering Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: Featured Projects */}
      <section id="featured-projects-section" className="py-24 bg-neutral-950 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4 max-w-2xl">
              <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500">
                SIGNATURE LANDMARKS
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tighter text-white">
                Structural <span className="font-serif italic text-amber-500">Engineering</span> Portfolio
              </h2>
              <p className="text-xs text-neutral-400 font-medium">
                Explore a selected showcase of residential, commercial, and industrial landmarks completed with mathematical precision.
              </p>
            </div>
            <div className="shrink-0">
              <button
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 border border-neutral-700 hover:border-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-neutral-300 hover:text-white transition duration-300 cursor-pointer"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS_DATA.slice(0, 3).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-neutral-900/30 border border-neutral-900/60 overflow-hidden flex flex-col h-full group"
              >
                {/* Image Container with subtle zoom */}
                <div className="relative aspect-video overflow-hidden border-b border-neutral-900 bg-neutral-950">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover opacity-75 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest bg-neutral-950/90 text-amber-500 border border-neutral-800 py-1 px-2">
                      {project.category.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className={`text-[9px] font-bold uppercase tracking-widest py-1 px-2 border ${
                      project.status === 'Completed' 
                        ? 'bg-neutral-950/90 text-emerald-400 border-neutral-800' 
                        : 'bg-neutral-950/90 text-amber-500 border-neutral-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Content Side */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                      <MapPin className="w-3.5 h-3.5 text-amber-500/80" />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="text-base font-bold text-neutral-100 group-hover:text-amber-500 transition-colors duration-200">
                      {project.name}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-medium line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-900/80 flex items-center justify-between text-[11px] text-neutral-500">
                    <span>Year: {project.year}</span>
                    <button
                      onClick={() => onNavigate('project-details', { id: project.id })}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-amber-500 hover:text-white transition duration-200 cursor-pointer focus:outline-none"
                    >
                      <span>View Details</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: Why Choose Aureon */}
      <section id="why-choose-section" className="py-24 bg-neutral-950 border-t border-neutral-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500">
              COMMITTED TO QUALITY
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tighter text-white">
              Why Clients <span className="font-serif italic text-amber-500">Partner</span> with Aureon
            </h2>
            <p className="text-xs text-neutral-400 font-medium">
              We bridge the gap between architectural vision and complex civil structures, setting unparalleled structural safety and delivery records.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-neutral-900/20 border border-neutral-900/60 p-8 hover:border-neutral-800 transition duration-300 group"
                >
                  <div className="p-2.5 bg-neutral-900 border border-neutral-800 inline-flex text-amber-500 mb-5 group-hover:bg-amber-500 group-hover:text-neutral-950 transition duration-300">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-neutral-200 mb-2 group-hover:text-amber-500 transition duration-300">
                    {item.title}
                  </h4>
                  <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: Construction Process (Timeline) */}
      <section id="construction-process-section" className="py-24 bg-neutral-950 border-t border-neutral-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500">
              LOGISTICAL EFFICIENCY
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tighter text-white">
              Our Structured <span className="font-serif italic text-amber-500">Construction</span> Process
            </h2>
            <p className="text-xs text-neutral-400 font-medium">
              Every phase operates within rigid critical-path frameworks to guarantee safety, quality, and structural compliance.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-neutral-900 -translate-y-1/2 hidden lg:block" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-6 relative">
              {processSteps.map((step, idx) => (
                <div
                  key={step.step}
                  className="bg-neutral-900/40 border border-neutral-900 p-6 flex flex-col justify-between relative group hover:border-amber-500/30 transition duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-amber-500/10 group-hover:text-amber-500/20 transition duration-300">
                      {step.step}
                    </span>
                    <span className="text-[10px] uppercase font-extrabold tracking-wider text-amber-500">
                      Phase
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-200 mb-2 uppercase tracking-wider group-hover:text-amber-500 transition duration-300">
                      {step.title}
                    </h4>
                    <p className="text-[10px] text-neutral-400 leading-relaxed font-medium">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Client Testimonials */}
      <section id="testimonials-section" className="py-24 bg-neutral-950 border-t border-neutral-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500">
              TESTED AND PROVEN
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tighter text-white">
              Feedback from Our <span className="font-serif italic text-amber-500">Partners</span>
            </h2>
            <p className="text-xs text-neutral-400 font-medium">
              Read testimonies from luxury homeowners, municipal authorities, and corporate chief officers.
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            <AnimatePresence mode="wait">
              {TESTIMONIALS_DATA.map((test, idx) => {
                if (idx !== activeTestimonial) return null;
                return (
                  <motion.div
                    key={test.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="bg-neutral-900 border border-neutral-800 p-8 md:p-12 shadow-2xl relative"
                  >
                    <div className="flex items-start gap-1 mb-6 text-amber-500">
                      {Array.from({ length: test.rating }).map((_, i) => (
                        <span key={i} className="text-lg">★</span>
                      ))}
                    </div>

                    <blockquote className="text-sm md:text-base text-neutral-200 italic leading-relaxed font-medium mb-8">
                      "{test.text}"
                    </blockquote>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-neutral-800">
                      <div className="flex items-center gap-4">
                        <img
                          src={test.image}
                          alt={test.author}
                          className="w-12 h-12 rounded-full object-cover border border-neutral-800"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-neutral-100">{test.author}</h4>
                          <p className="text-[10px] text-neutral-400 font-medium">{test.role} • {test.company}</p>
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">
                          {test.projectType}
                        </p>
                        <p className="text-[9px] text-neutral-500 uppercase font-semibold">
                          {test.location}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Slider Controls */}
            <div className="flex items-center justify-end gap-2 mt-6">
              <button
                onClick={handlePrevTestimonial}
                className="p-2.5 bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition cursor-pointer"
                title="Previous Testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextTestimonial}
                className="p-2.5 bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition cursor-pointer"
                title="Next Testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Call To Action */}
      <section id="cta-section" className="py-24 bg-neutral-950 border-t border-neutral-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80"
            alt="Steel industrial framing grid"
            className="w-full h-full object-cover opacity-20 scale-102"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/90" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 text-center z-10 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500">
            SECURE YOUR ESTIMATE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tighter text-white leading-tight">
            Let's Build Something <span className="font-serif italic text-amber-500">Extraordinary</span> Together
          </h2>
          <p className="text-xs text-neutral-400 max-w-2xl mx-auto leading-relaxed font-medium">
            Whether you are conceptualizing an ultra-luxury modern villa, a corporate workspace, or a massive aerospace hub, we bring unmatched engineering compliance and quality.
          </p>
          <div className="pt-6">
            <button
              onClick={() => onNavigate('request-quote')}
              className="bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-bold uppercase tracking-widest py-4 px-8 transition duration-300 focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 cursor-pointer"
            >
              Request Free Consultation
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
