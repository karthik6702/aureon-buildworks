import { 
  Award, ShieldCheck, Clock, Users, Zap, Coins, HardHat, ShieldAlert,
  Compass, HelpCircle
} from 'lucide-react';

export default function WhyChooseUs() {
  const highlights = [
    {
      title: '25+ Years of Legacy',
      desc: 'Arthur Vance founded Aureon on deep geotechnical core-drillings. Over two decades, we have evolved into an international heavy builder.',
      icon: CalendarIcon
    },
    {
      title: '500+ Completed Landmarks',
      desc: 'Our portfolio encompasses high-rise financial core towers, 100,000 sq meter assembly zones, and the region\'s finest clifftop estates.',
      icon: Award
    },
    {
      title: 'Certified Structural Engineers',
      desc: 'Every senior engineer holds doctoral credentials and multi-state structural certifications, executing rigorous mathematical calculations.',
      icon: Compass
    },
    {
      title: 'Advanced BIM & Laser Systems',
      desc: 'We utilize unified 5D Building Information Modeling to detect system collisions and laser-screeds to guarantee FM1 floor flatness.',
      icon: Zap
    },
    {
      title: 'Transparent Pricing Matrix',
      desc: 'We operate on open-book, guaranteed-maximum-price structures, shielding developers from logistical budget inflations.',
      icon: Coins
    },
    {
      title: 'Premium Raw Materials Sourced',
      desc: 'We partner directly with overseas limestone quarries, high-tensile steel mills, and anti-corrosive concrete suppliers.',
      icon: Award
    },
    {
      title: 'Strict Regulatory Safety Standards',
      desc: 'Over 1.2 million labor-hours completed across challenging cliffside and high-rise core frameworks with zero incidents.',
      icon: ShieldCheck
    },
    {
      title: 'Critical Path On-Time Delivery',
      desc: 'Our Primavera P6 logistical schedulers track active site milestones to ensure predictable handovers that meet structural deadlines.',
      icon: Clock
    },
    {
      title: 'Dedicated Project Managers',
      desc: 'A single, highly experienced principal coordinator oversees your build, maintaining direct communication lines through our Client Portal.',
      icon: Users
    },
    {
      title: 'Active Support',
      desc: 'Our customer engineers provide immediate answers, weekly site reports, high-definition time-lapse access, and detailed diagnostic logs.',
      icon: HelpCircle
    }
  ];

  // Simple calendar icon helper since we don't import calendar from lucide-react in this block
  function CalendarIcon(props: any) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
      </svg>
    );
  }

  return (
    <div id="why-choose-us-page-wrapper" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Hero Banner */}
      <section className="relative py-20 bg-neutral-900 border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80"
            alt="Workers looking at structural framing"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 z-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-500">
            THE AUREON ADVANTAGE
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white uppercase">
            Why Clients Trust Us
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Discover the structural parameters, material sourcing networks, and mathematical precision that keep Aureon BuildWorks ahead of global construction standards.
          </p>
        </div>
      </section>

      {/* Feature Grids */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {highlights.map((highlight, idx) => {
            const IconComp = highlight.icon;
            return (
              <div 
                key={idx} 
                className="bg-neutral-900/30 border border-neutral-900 hover:border-neutral-800 p-8 transition-colors duration-300 flex items-start gap-6 group"
              >
                <div className="p-3 bg-neutral-900 border border-neutral-800 text-amber-500 shrink-0 group-hover:bg-amber-500 group-hover:text-neutral-950 transition duration-300">
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-neutral-200 uppercase tracking-wider group-hover:text-amber-500 transition duration-300">
                    {highlight.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                    {highlight.desc}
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
