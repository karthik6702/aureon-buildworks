import { 
  MessageSquare, Layout, FileCode, CheckCircle2, Hammer, Search, ShieldCheck, HelpCircle
} from 'lucide-react';

export default function Process() {
  const steps = [
    {
      step: '01',
      title: 'Structural Consultation',
      timeline: '1 - 2 Weeks',
      desc: 'Our principal engineers meet with your development team or architects. We review sub-surface soil requirements, basic zoning codes, structural clear-spans, and budget targets to establish project feasibility parameters.',
      icon: HelpCircle
    },
    {
      step: '02',
      title: 'Planning & Sourcing Matrix',
      timeline: '2 - 4 Weeks',
      desc: 'We conduct a detailed material estimation and formulation of the critical-path path. Subcontractors are bid out through our open-accounting framework, providing a binding budget structure prior to core structural casting.',
      icon: Layout
    },
    {
      step: '03',
      title: 'Architectural Modeling (BIM)',
      timeline: '4 - 8 Weeks',
      desc: 'We construct a unified 5D Building Information Model. This coordinates physical spaces, structural steel column lines, and advanced mechanical/electrical ducts into a single file, eliminating structural onsite collisions.',
      icon: FileCode
    },
    {
      step: '04',
      title: 'Engineering Approval & Permit Filing',
      timeline: '2 - 4 Weeks',
      desc: 'Detailed calculations for wind loads, structural masses, pile depth specifications, and seismic dampings are finalized and stamped by our licensed structural engineers, then submitted to municipal inspectorates for quick clearance.',
      icon: ShieldCheck
    },
    {
      step: '05',
      title: 'Active Construction Phase',
      timeline: 'Varies by Scale',
      desc: 'Our civil crews execute soil preparation and pile driving. Slabs are laser-leveled and concrete cores poured, followed by structural steel erections, curtain wall glazing, and MEP utilities integration.',
      icon: Hammer
    },
    {
      step: '06',
      title: 'Quality & Structural Inspection',
      timeline: '2 - 3 Weeks',
      desc: 'Our independent quality managers conduct concrete core testing, air barrier sealing pressure tests, and acoustic buffer checks. We perform testing of all automated MEP elements and prepare municipal occupancy filings.',
      icon: Search
    },
    {
      step: '07',
      title: 'Final Handover & Commissioning',
      timeline: '1 - 2 Weeks',
      desc: 'We transfer building management system controls to your facility operations team, walk through finishing millwork details, and present all structural certifications, fire compliance documents, and lifetime warranties.',
      icon: CheckCircle2
    }
  ];

  return (
    <div id="process-timeline-page" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Hero Header */}
      <section className="relative py-20 bg-neutral-900 border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1920&q=80"
            alt="Structural detailing framework blueprint"
            className="w-full h-full object-cover opacity-15"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 z-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-500">
            AUREON DESIGN-BUILD BLUEPRINT
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white uppercase">
            Construction Process
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Every landmark operates within rigid critical-path scheduling frameworks to guarantee absolute structural compliance, safety parameters, and timely handovers.
          </p>
        </div>
      </section>

      {/* Structured Process Timeline */}
      <section className="py-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative pl-8 border-l-2 border-neutral-800 space-y-16">
          {steps.map((step, idx) => {
            const StepIcon = step.icon;
            return (
              <div key={idx} className="relative group">
                
                {/* Timeline Bullet Block */}
                <div className="absolute -left-[49px] top-1.5 w-8 h-8 bg-neutral-950 border-2 border-neutral-800 group-hover:border-amber-500 rounded-full flex items-center justify-center text-neutral-500 group-hover:text-amber-500 transition duration-300">
                  <span className="text-[10px] font-bold font-mono">{step.step}</span>
                </div>

                {/* Body Block */}
                <div className="bg-neutral-900/40 border border-neutral-900 group-hover:border-neutral-800 p-8 shadow-xl space-y-4 transition duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-900 pb-3">
                    <h3 className="text-sm font-bold text-neutral-100 uppercase tracking-wider group-hover:text-amber-500 transition duration-300">
                      {step.title}
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500 bg-neutral-950 py-1 px-3 border border-neutral-850">
                      Timeline: {step.timeline}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                    {step.desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
