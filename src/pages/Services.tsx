import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { SERVICES_DATA } from '../data';
import { 
  Building2, Home as HomeIcon, Factory, Compass, Palette, Hammer, 
  CheckCircle2, ChevronRight, HelpCircle, ArrowRight
} from 'lucide-react';

interface ServicesProps {
  selectedServiceId?: string;
  onNavigate: (page: string, params?: { id?: string; category?: string }) => void;
}

export default function Services({ selectedServiceId, onNavigate }: ServicesProps) {
  const [activeTab, setActiveTab] = useState(SERVICES_DATA[0].id);

  useEffect(() => {
    if (selectedServiceId) {
      const match = SERVICES_DATA.find(s => s.id === selectedServiceId);
      if (match) {
        setActiveTab(selectedServiceId);
      }
    }
  }, [selectedServiceId]);

  const serviceIcons: Record<string, any> = {
    Home: HomeIcon,
    Building2: Building2,
    Factory: Factory,
    Compass: Compass,
    Palette: Palette,
    Hammer: Hammer,
  };

  const activeService = SERVICES_DATA.find(s => s.id === activeTab) || SERVICES_DATA[0];
  const IconComp = serviceIcons[activeService.icon] || Building2;

  return (
    <div id="services-page-container" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Hero Banner */}
      <section className="relative py-20 bg-neutral-900 border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80"
            alt="Structural steel crane scaffolding"
            className="w-full h-full object-cover opacity-25"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 z-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-500">
            AUREON DESIGN-BUILD SPHERES
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white uppercase">
            Engineering & Building Expertise
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-2xl mx-auto leading-relaxed">
            From geotechnical foundations to the final coats of hand-finished plaster, explore our multi-disciplinary scopes of construction execution.
          </p>
        </div>
      </section>

      {/* Main Grid Interactive Segment */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Vertical Tabs (Desktop) / Horizontal Scroll (Mobile) */}
          <div className="lg:col-span-4 space-y-2 flex flex-col overflow-x-auto pb-4 lg:pb-0 scrollbar-thin">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-4 hidden lg:block">
              Spheres of Engineering
            </h3>
            <div className="flex lg:flex-col gap-2 min-w-max lg:min-w-0">
              {SERVICES_DATA.map((service) => {
                const TabIcon = serviceIcons[service.icon] || Building2;
                const isSelected = service.id === activeTab;
                return (
                  <button
                    key={service.id}
                    onClick={() => setActiveTab(service.id)}
                    className={`flex items-center gap-4 py-4 px-6 border text-left text-xs uppercase tracking-wider font-bold transition duration-300 w-full cursor-pointer focus:outline-none ${
                      isSelected
                        ? 'bg-neutral-900 border-amber-500 text-amber-500 shadow-xl'
                        : 'bg-neutral-900/40 border-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-800'
                    }`}
                  >
                    <TabIcon className="w-4 h-4 shrink-0" />
                    <span>{service.title}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-6 p-6 bg-neutral-900/60 border border-neutral-900 text-neutral-400 text-xs leading-relaxed space-y-3 hidden lg:block">
              <div className="flex gap-2 text-amber-500 font-bold items-center mb-1">
                <HelpCircle className="w-4 h-4" />
                <span>Custom Scopes?</span>
              </div>
              <p className="text-[11px] font-medium leading-relaxed">
                We accommodate highly specialized civil structures, military hangars, and secure laboratories. Get in touch with our estimators to review custom spec sheets.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="text-[10px] text-amber-500 font-bold hover:underline cursor-pointer focus:outline-none"
              >
                Inquire Directly
              </button>
            </div>
          </div>

          {/* Right Active Details Panel */}
          <div className="lg:col-span-8 bg-neutral-900/30 border border-neutral-900/80 p-8 md:p-12 space-y-10 shadow-2xl">
            {/* Header Title */}
            <div className="flex flex-col md:flex-row items-start justify-between gap-6 pb-6 border-b border-neutral-900/80">
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-500">
                  Detailed Capabilities
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-white uppercase">
                  {activeService.title}
                </h2>
              </div>
              <div className="p-4 bg-neutral-900 border border-neutral-800 text-amber-500">
                <IconComp className="w-6 h-6 animate-pulse" />
              </div>
            </div>

            {/* Narrative Story */}
            <div className="space-y-4">
              <p className="text-xs text-neutral-300 leading-relaxed font-medium">
                {activeService.longDescription}
              </p>
            </div>

            {/* Benefits Column Grid */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">
                Strategic Sourcing & Structural Advantages
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeService.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-neutral-900/60 border border-neutral-950">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-[11px] text-neutral-400 leading-relaxed font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Custom Milestone Process Timeline */}
            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">
                Execution Workflow & Estimated Timeline
              </h4>
              <div className="relative pl-6 border-l border-neutral-800 space-y-6">
                {activeService.process.map((step, i) => (
                  <div key={i} className="relative group">
                    {/* Circle bullet */}
                    <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 bg-neutral-950 border-2 border-amber-500 rounded-full group-hover:bg-amber-500 transition duration-300" />
                    <p className="text-xs font-bold text-neutral-200 uppercase tracking-wide mb-1">{step.split('(')[0]}</p>
                    {step.includes('(') && (
                      <span className="inline-block text-[10px] text-amber-500 font-mono font-bold bg-neutral-950/80 py-0.5 px-2 border border-neutral-850">
                        {step.split('(')[1].replace(')', '')}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Related Imagery Gallery */}
            <div className="space-y-4 pt-6 border-t border-neutral-900/80">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">
                Related Structures Gallery
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeService.gallery.map((img, i) => (
                  <div key={i} className="aspect-video bg-neutral-950 overflow-hidden border border-neutral-800">
                    <img
                      src={img}
                      alt={`Reference structure ${i + 1}`}
                      className="w-full h-full object-cover opacity-60 hover:opacity-85 transition duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Request CTA Button */}
            <div className="pt-8 border-t border-neutral-900/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-neutral-500 font-medium">
                Want to configure custom specification parameters for {activeService.title}?
              </p>
              <button
                onClick={() => onNavigate('request-quote')}
                className="bg-amber-500 hover:bg-amber-600 text-neutral-950 font-bold uppercase tracking-widest text-[10px] py-3.5 px-6 shrink-0 transition duration-300 cursor-pointer"
              >
                Start Scoping Estimate
              </button>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
