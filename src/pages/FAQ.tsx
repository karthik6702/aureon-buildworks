import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS_DATA } from '../data';
import { ChevronDown, HelpCircle, Construction, Award, Settings, Coins } from 'lucide-react';

interface FAQProps {
  selectedCategory?: string;
}

export default function FAQ({ selectedCategory }: FAQProps) {
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    if (selectedCategory) {
      setActiveCategory(selectedCategory);
    }
  }, [selectedCategory]);

  const categories = [
    { label: 'All Questions', value: 'all' },
    { label: 'Our Building Process', value: 'Process' },
    { label: 'Sourcing & Pricing', value: 'Pricing' },
    { label: 'Engineering Services', value: 'Services' },
    { label: 'Corporate Policy', value: 'Policy' },
  ];

  const filteredFaqs = FAQS_DATA.filter((faq) => {
    if (activeCategory === 'all') return true;
    return faq.category === activeCategory;
  });

  return (
    <div id="faq-accordions" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Hero Header */}
      <section className="relative py-20 bg-neutral-900 border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80"
            alt="Interior design architectural drafting"
            className="w-full h-full object-cover opacity-15"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 z-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-500">
            AUREON INQUIRY CENTER
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white uppercase">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Review detailed answers concerning contract schedules, multi-step cost estimations, material specifications, and global warranties.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-10 bg-neutral-950 border-b border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => {
                  setActiveCategory(cat.value);
                  setActiveFaq(null);
                }}
                className={`text-[10px] font-bold uppercase tracking-wider py-3 px-5 border transition duration-300 cursor-pointer focus:outline-none ${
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

      {/* FAQ Accordion List */}
      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6">
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = activeFaq === faq.id;
            return (
              <div 
                key={faq.id} 
                className="bg-neutral-900 border border-neutral-900 hover:border-neutral-850 transition duration-300"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                  className="w-full p-6 flex items-start justify-between gap-4 text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex gap-4">
                    <div className="p-2 bg-neutral-950 border border-neutral-800 text-amber-500 shrink-0 mt-0.5">
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-neutral-200 uppercase tracking-wide">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-neutral-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-amber-500' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-neutral-950"
                    >
                      <div className="p-6 bg-neutral-950/60 text-xs text-neutral-400 leading-relaxed font-medium space-y-4">
                        <p>{faq.answer}</p>
                        <div className="flex items-center gap-2 pt-2 text-[10px] text-neutral-500 font-bold uppercase">
                          <span>Sector Tag:</span>
                          <span className="text-amber-500 bg-neutral-950 px-2 py-0.5 border border-neutral-850">{faq.category}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
