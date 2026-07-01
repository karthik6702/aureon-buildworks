import { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data';
import { Play, Star, Sparkles, ShieldCheck, Quote, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Testimonials() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const categories = [
    { label: 'All Reviews', value: 'all' },
    { label: 'Corporate Clients', value: 'Commercial' },
    { label: 'Luxury Homeowners', value: 'Residence' },
    { label: 'Industrial & Infrastructure', value: 'Industrial' }
  ];

  const filteredReviews = TESTIMONIALS_DATA.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.projectType.includes(activeCategory);
  });

  return (
    <div id="testimonials-center" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Hero Banner */}
      <section className="relative py-20 bg-neutral-900 border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80"
            alt="Beautiful luxurious architectural office space"
            className="w-full h-full object-cover opacity-15"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 z-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-500">
            AUREON TRUST & PERFORMANCE
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white uppercase">
            Client Testimonials
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Read first-hand accounts of structural integrity, engineering expertise, and logistical excellence from developers and homeowners alike.
          </p>
        </div>
      </section>

      {/* Video Testimonial Placeholder Card */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-900 border border-neutral-800 grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-2xl">
          
          {/* Video Play Frame */}
          <div className="lg:col-span-7 aspect-video relative bg-neutral-950 group overflow-hidden flex items-center justify-center">
            {!isPlayingVideo ? (
              <>
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
                  alt="Arthur Vance on active site"
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-102 transition duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-neutral-950/40" />
                <button
                  onClick={() => setIsPlayingVideo(true)}
                  className="relative p-6 bg-amber-500 hover:bg-amber-600 hover:scale-110 text-neutral-950 rounded-full transition-all duration-300 shadow-2xl flex items-center justify-center cursor-pointer focus:ring-4 focus:ring-amber-500/50"
                  aria-label="Play Video Testimonial"
                >
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </button>
                <div className="absolute bottom-6 left-6 text-left">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-500 block mb-1">Active Site Commentary</span>
                  <p className="text-xs font-bold text-white uppercase">Arthur Vance discusses high-rise foundation pile systems</p>
                </div>
              </>
            ) : (
              <div className="w-full h-full bg-neutral-950 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <p className="text-xs text-neutral-400 font-medium italic">"Simulating play: Premium video documentation segment buffering under NDA parameters..."</p>
                <button
                  onClick={() => setIsPlayingVideo(false)}
                  className="text-[10px] text-amber-500 hover:underline uppercase tracking-wider font-bold cursor-pointer focus:outline-none"
                >
                  Return to Preview
                </button>
              </div>
            )}
          </div>

          {/* Video Text Content Sidebar */}
          <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Documented Legacy
              </span>
              <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-100">
                A Decade of Construction Engineering Under Review
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                Watch our clients outline the complex substructure, wind-tunnel modeling, and luxury travertine bookmatching techniques executed on live job sites.
              </p>
            </div>
            
            <div className="pt-6 border-t border-neutral-800 space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span className="text-[11px] text-neutral-300 font-semibold uppercase">100% Verified Structural Endorsements</span>
              </div>
              <p className="text-[10px] text-neutral-500">
                Registered under standard corporate NDA parameters. Reviews cover projects valued from $5M to $120M.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Sector Selection Filters */}
      <section className="py-6 bg-neutral-950 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`text-[10px] font-bold uppercase tracking-wider py-2.5 px-4 border transition duration-300 cursor-pointer focus:outline-none ${
                  activeCategory === cat.value
                    ? 'bg-amber-500 border-amber-500 text-neutral-950 shadow-md'
                    : 'bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid of reviews */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredReviews.map((rev, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                key={rev.id}
                className="bg-neutral-900/30 border border-neutral-900 p-8 flex flex-col justify-between shadow-lg group hover:border-neutral-800 transition"
              >
                <div className="space-y-6">
                  {/* Rating Block */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-4.5 h-4.5 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-amber-500/10 group-hover:text-amber-500/20 transition duration-300" />
                  </div>

                  {/* Body text */}
                  <p className="text-xs text-neutral-300 leading-relaxed italic font-medium">
                    "{rev.text}"
                  </p>
                </div>

                {/* Footer Profile Block */}
                <div className="mt-8 pt-6 border-t border-neutral-900 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={rev.image}
                      alt={rev.author}
                      className="w-10 h-10 rounded-full object-cover border border-neutral-850"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-neutral-200">{rev.author}</h4>
                      <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-semibold">{rev.role} • {rev.company}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-500 block">
                      {rev.projectType}
                    </span>
                    <span className="text-[8px] text-neutral-500 uppercase font-semibold">
                      {rev.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

    </div>
  );
}
