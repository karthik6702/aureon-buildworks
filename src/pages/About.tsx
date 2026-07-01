import { motion } from 'motion/react';
import { 
  Award, ShieldCheck, Target, Eye, Milestone, Handshake, ChevronRight,
  TrendingUp, Scale, HardHat
} from 'lucide-react';
import { TEAM_MEMBERS, TIMELINE_EVENTS } from '../data';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const coreValues = [
    {
      title: 'Uncompromising Safety',
      desc: 'We operate with rigid regulatory compliance. Over 1.2M labor hours on clifftop estates and skyscraper frameworks with zero accidents.',
      icon: ShieldCheck
    },
    {
      title: 'Structural Precision',
      desc: 'BIM integration coordinates mechanical, electrical, plumbing, and structural frameworks into a single unified 5D model.',
      icon: Target
    },
    {
      title: 'Luxury Sourcing',
      desc: 'We form global partnerships with Italian marble quarries, European glass manufacturers, and high-tension steel producers.',
      icon: Award
    },
    {
      title: 'Mutual Trust',
      desc: 'Open accounting, guaranteed-maximum-price frameworks, and real-time onsite time-lapse feeds keep you continuously involved.',
      icon: Handshake
    }
  ];

  const certifications = [
    { title: 'LEED AP Certified General Contractor', issuer: 'U.S. Green Building Council' },
    { title: 'ISO 9001:2015 Quality Management System', issuer: 'International Standards Org' },
    { title: 'BIM Level 2 Design & Construct Certification', issuer: 'BuildingSMART International' },
    { title: 'A+ Rated Licensed Heavy Engineering Builder', issuer: 'National Construction Board' }
  ];

  const awards = [
    { year: '2025', title: 'Global Sustainable Commercial Landmark of the Year', desc: 'Awarded for Lumina Tower\'s self-healing concrete and zero-carbon grid performance.' },
    { year: '2024', title: 'Architectural Innovation in Clifftop Engineering', desc: 'Honoring the rock-anchored monolithic design of the Vienna Luxury Estate.' },
    { year: '2022', title: 'National Civil Infrastructure Engineering Award', desc: 'Given for the structural cable sensor telemetry system on the Marina Causeway Bridge.' }
  ];

  return (
    <div id="about-page-wrapper" className="bg-neutral-950 text-white pt-24 selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Hero Banner */}
      <section className="relative py-24 bg-neutral-900 border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80"
            alt="Foreman with blueprint overlay"
            className="w-full h-full object-cover object-center opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 z-10">
          <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500">
            AUREON BUILDWORKS LEGACY
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tighter text-white uppercase leading-none">
            Mastery of <span className="font-serif italic text-amber-500 normal-case">Form &amp; Physics</span>
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-xl mx-auto leading-relaxed">
            Discover the values, leadership, and timeline milestones that define our twenty-five year history of building iconic structures.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500">
                OUR STORY
              </span>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tighter text-white uppercase leading-tight">
                From Soil <span className="font-serif italic text-amber-500 normal-case">Drilling</span> to Skylines
              </h2>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                Aureon BuildWorks was founded in 1998 by Arthur Vance as a specialized consulting office dedicated to computing sub-surface foundation parameters and seismic loads. As cities expanded, Arthur recognized a critical missing component: a builder who treated structural mathematics and fine design with equal reverence.
              </p>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                Within a decade, Aureon secured major heavy industrial contracts, proving our capability to scale without sacrificing detailing. Today, our multidisciplinary team coordinates commercial towers, heavy-clearance factories, and breathtaking clifftop homes from offices around the world.
              </p>
              
              <div className="flex gap-8 pt-4">
                <div>
                  <h4 className="text-3xl font-extrabold text-amber-500">25+</h4>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Years of Trust</p>
                </div>
                <div>
                  <h4 className="text-3xl font-extrabold text-amber-500">500+</h4>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Landmarks Built</p>
                </div>
                <div>
                  <h4 className="text-3xl font-extrabold text-amber-500">12M+</h4>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Square Feet Engineered</p>
                </div>
              </div>
            </div>

            <div className="relative aspect-video lg:aspect-square bg-neutral-900 border border-neutral-800">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
                alt="Aureon tower structure"
                className="w-full h-full object-cover opacity-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950" />
            </div>

          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-neutral-900/40 border-y border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Mission */}
            <div className="p-8 bg-neutral-900 border border-neutral-800 space-y-4">
              <div className="p-3 bg-neutral-950 border border-neutral-800 inline-flex text-amber-500">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-100">Our Strategic Mission</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                To engineer and construct world-class structures that push visual limits while establishing unparalleled parameters of safety, sustainability, and quality. We provide clients and builders absolute structural confidence at every phase.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 bg-neutral-900 border border-neutral-800 space-y-4">
              <div className="p-3 bg-neutral-950 border border-neutral-800 inline-flex text-amber-500">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-100">Our Architectural Vision</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                To shape metropolitan horizons and luxury residential landscapes with carbon-neutral materials, full BIM digital coordination, and timeless designs, leaving a heritage of engineering excellence for future generations.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
              OUR ANCHOR VALUES
            </span>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-white uppercase">
              The Principles Behind Our Landmarks
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div key={idx} className="bg-neutral-900/30 border border-neutral-900 p-6 space-y-4 hover:border-neutral-800 transition">
                  <IconComp className="w-6 h-6 text-amber-500" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200">{val.title}</h4>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-medium">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-neutral-900/20 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
              THE CONSTRUCTORS
            </span>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-white uppercase">
              Executive & Engineering Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.id} className="bg-neutral-900 border border-neutral-900 overflow-hidden group">
                <div className="aspect-[4/5] bg-neutral-950 overflow-hidden relative border-b border-neutral-800">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover opacity-75 group-hover:opacity-90 group-hover:scale-103 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                </div>
                <div className="p-6 space-y-2">
                  <h4 className="text-sm font-bold text-neutral-100">{member.name}</h4>
                  <p className="text-[10px] text-amber-500 uppercase tracking-widest font-extrabold">{member.role}</p>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-medium line-clamp-3">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-neutral-950 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
              THE MILESTONES
            </span>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-white uppercase">
              Chronicle of Growth & Landmarks
            </h2>
          </div>

          <div className="max-w-3xl mx-auto relative pl-6 border-l border-neutral-800 space-y-12">
            {TIMELINE_EVENTS.map((evt, idx) => (
              <div key={idx} className="relative group">
                {/* Dot */}
                <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 bg-neutral-950 border-2 border-amber-500 rounded-full group-hover:bg-amber-500 transition duration-300" />
                
                <div>
                  <span className="text-base font-extrabold text-amber-500 font-mono tracking-wider block mb-1">
                    {evt.year}
                  </span>
                  <h4 className="text-xs font-bold text-neutral-100 uppercase tracking-wider mb-2">
                    {evt.title}
                  </h4>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-medium">
                    {evt.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Certifications */}
      <section className="py-20 bg-neutral-900/40 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Certs */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-100 border-l border-amber-500 pl-3">
                Corporate Accreditations
              </h3>
              <div className="space-y-4">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="bg-neutral-900/80 border border-neutral-800 p-4 flex items-center gap-4">
                    <div className="p-2 bg-neutral-950 border border-neutral-800 text-amber-500 shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-200">{cert.title}</h4>
                      <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-semibold">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-100 border-l border-amber-500 pl-3">
                Industry Accolades
              </h3>
              <div className="space-y-4">
                {awards.map((awd, idx) => (
                  <div key={idx} className="bg-neutral-900/80 border border-neutral-800 p-4 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-500 font-mono">{awd.year}</span>
                      <span className="text-[9px] uppercase tracking-wider text-neutral-500 font-semibold">Landmark Award</span>
                    </div>
                    <h4 className="text-xs font-bold text-neutral-200">{awd.title}</h4>
                    <p className="text-[10px] text-neutral-400 leading-relaxed font-medium">{awd.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-neutral-950 border-t border-neutral-900 text-center space-y-6">
        <h3 className="text-2xl sm:text-3xl font-light uppercase tracking-tight">Ready to collaborate with Aureon?</h3>
        <p className="text-xs text-neutral-400 max-w-xl mx-auto font-medium">
          Whether you are an architect, real estate developer, or luxury homeowner, let's turn your ambitious blueprints into rock-solid reality.
        </p>
        <div className="pt-4">
          <button
            onClick={() => onNavigate('contact')}
            className="bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-bold uppercase tracking-widest py-3.5 px-8 transition duration-300 cursor-pointer"
          >
            Connect with Our Engineers
          </button>
        </div>
      </section>

    </div>
  );
}
