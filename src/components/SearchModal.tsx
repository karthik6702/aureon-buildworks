import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, FolderKanban, ShieldQuestion, Construction, Eye, History } from 'lucide-react';
import { PROJECTS_DATA, SERVICES_DATA, FAQS_DATA } from '../data';
import { Project, Service, FAQItem } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string, params?: { id?: string; category?: string }) => void;
}

interface SearchResult {
  type: 'project' | 'service' | 'faq';
  id: string;
  title: string;
  subtitle: string;
  category?: string;
  raw: Project | Service | FAQItem;
}

export default function SearchModal({ isOpen, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem('aureon-recent-searches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        setRecentSearches([]);
      }
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const cleanQuery = query.toLowerCase().trim();
    const tempResults: SearchResult[] = [];

    // Search Projects
    PROJECTS_DATA.forEach(p => {
      if (
        p.name.toLowerCase().includes(cleanQuery) ||
        p.tagline.toLowerCase().includes(cleanQuery) ||
        p.location.toLowerCase().includes(cleanQuery) ||
        p.description.toLowerCase().includes(cleanQuery)
      ) {
        tempResults.push({
          type: 'project',
          id: p.id,
          title: p.name,
          subtitle: `Project in ${p.location} (${p.year})`,
          category: p.category,
          raw: p
        });
      }
    });

    // Search Services
    SERVICES_DATA.forEach(s => {
      if (
        s.title.toLowerCase().includes(cleanQuery) ||
        s.description.toLowerCase().includes(cleanQuery) ||
        s.longDescription.toLowerCase().includes(cleanQuery)
      ) {
        tempResults.push({
          type: 'service',
          id: s.id,
          title: s.title,
          subtitle: 'Our Specialist Services',
          raw: s
        });
      }
    });

    // Search FAQs
    FAQS_DATA.forEach(f => {
      if (
        f.question.toLowerCase().includes(cleanQuery) ||
        f.answer.toLowerCase().includes(cleanQuery)
      ) {
        tempResults.push({
          type: 'faq',
          id: f.id,
          title: f.question,
          subtitle: `FAQ - Category: ${f.category}`,
          category: f.category,
          raw: f
        });
      }
    });

    setResults(tempResults.slice(0, 8)); // Limit to top 8
  }, [query]);

  const handleSelectResult = (res: SearchResult) => {
    // Add to recent searches
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('aureon-recent-searches', JSON.stringify(updated));

    onClose();
    setQuery('');

    if (res.type === 'project') {
      onNavigate('project-details', { id: res.id });
    } else if (res.type === 'service') {
      onNavigate('services', { id: res.id });
    } else if (res.type === 'faq') {
      onNavigate('faq', { category: res.category });
    }
  };

  const handleSelectRecent = (term: string) => {
    setQuery(term);
    inputRef.current?.focus();
  };

  const clearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem('aureon-recent-searches');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/85 backdrop-blur-md cursor-pointer"
          />

          {/* Dialog Container */}
          <div className="flex min-h-screen items-start justify-center p-4 sm:p-6 md:p-20">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl bg-neutral-900 border border-neutral-800 shadow-2xl p-6 overflow-hidden text-white mt-10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Input */}
              <div className="flex items-center gap-3 pb-4 border-b border-neutral-800">
                <Search className="w-5 h-5 text-neutral-400 shrink-0 animate-pulse" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search project scope, heavy structures, luxury villas, FAQs..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-transparent border-none text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-0 text-base md:text-lg"
                />
                <button
                  onClick={onClose}
                  className="p-1 text-neutral-400 hover:text-white transition duration-200 cursor-pointer"
                  title="Close Search"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content Body */}
              <div className="mt-4 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                {/* No query, show suggestions and recent */}
                {!query.trim() && (
                  <div className="space-y-6">
                    {recentSearches.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                            <History className="w-3 h-3" /> Recent Searches
                          </h5>
                          <button
                            onClick={clearRecent}
                            className="text-[10px] text-amber-500/80 hover:text-amber-500 hover:underline cursor-pointer focus:outline-none"
                          >
                            Clear All
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {recentSearches.map((term, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleSelectRecent(term)}
                              className="bg-neutral-800/60 hover:bg-neutral-800 text-xs text-neutral-300 py-1.5 px-3 border border-neutral-800 transition cursor-pointer"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <h5 className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-2">Popular Inquiries</h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          onClick={() => handleSelectRecent('luxury-villas')}
                          className="flex items-center gap-3 text-left p-3 bg-neutral-800/40 hover:bg-neutral-800 border border-neutral-800 text-neutral-200 text-xs transition cursor-pointer"
                        >
                          <Construction className="w-4 h-4 text-amber-500" />
                          <div>
                            <p className="font-semibold">Luxury Villas</p>
                            <p className="text-[10px] text-neutral-500">Exquisite residential structures</p>
                          </div>
                        </button>
                        <button
                          onClick={() => handleSelectRecent('LEED')}
                          className="flex items-center gap-3 text-left p-3 bg-neutral-800/40 hover:bg-neutral-800 border border-neutral-800 text-neutral-200 text-xs transition cursor-pointer"
                        >
                          <FolderKanban className="w-4 h-4 text-amber-500" />
                          <div>
                            <p className="font-semibold">Sustainable Green Building</p>
                            <p className="text-[10px] text-neutral-500">LEED Certified parameters</p>
                          </div>
                        </button>
                        <button
                          onClick={() => handleSelectRecent('pricing')}
                          className="flex items-center gap-3 text-left p-3 bg-neutral-800/40 hover:bg-neutral-800 border border-neutral-800 text-neutral-200 text-xs transition cursor-pointer"
                        >
                          <ShieldQuestion className="w-4 h-4 text-amber-500" />
                          <div>
                            <p className="font-semibold">Pricing & Estimates</p>
                            <p className="text-[10px] text-neutral-500">How bid pricing is formulated</p>
                          </div>
                        </button>
                        <button
                          onClick={() => handleSelectRecent('turnkey')}
                          className="flex items-center gap-3 text-left p-3 bg-neutral-800/40 hover:bg-neutral-800 border border-neutral-800 text-neutral-200 text-xs transition cursor-pointer"
                        >
                          <Eye className="w-4 h-4 text-amber-500" />
                          <div>
                            <p className="font-semibold">Turnkey Solutions</p>
                            <p className="text-[10px] text-neutral-500">End-to-end design-build scope</p>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Show Search Results */}
                {query.trim() && results.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-2">Search Results ({results.length})</h5>
                    {results.map((res) => (
                      <button
                        key={`${res.type}-${res.id}`}
                        onClick={() => handleSelectResult(res)}
                        className="w-full flex items-start gap-3.5 p-3 hover:bg-neutral-800/80 border border-transparent hover:border-neutral-800 transition text-left group cursor-pointer"
                      >
                        <div className="p-2 bg-neutral-800 group-hover:bg-neutral-700 text-neutral-400 group-hover:text-amber-500 rounded border border-neutral-800 transition">
                          {res.type === 'project' && <FolderKanban className="w-4 h-4" />}
                          {res.type === 'service' && <Construction className="w-4 h-4" />}
                          {res.type === 'faq' && <ShieldQuestion className="w-4 h-4" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h6 className="text-xs font-semibold text-neutral-200 group-hover:text-white transition truncate">
                              {res.title}
                            </h6>
                            <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-bold bg-neutral-800/80 py-0.5 px-1.5 border border-neutral-800 group-hover:border-neutral-700">
                              {res.type}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-400 mt-0.5 truncate group-hover:text-neutral-300 transition">
                            {res.subtitle}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* No results screen */}
                {query.trim() && results.length === 0 && (
                  <div className="py-12 text-center">
                    <div className="inline-flex p-3 bg-neutral-800/50 rounded-full text-neutral-500 border border-neutral-800 mb-3">
                      <Search className="w-6 h-6 animate-bounce" />
                    </div>
                    <h5 className="text-sm font-semibold text-neutral-300">No matching landmarks found</h5>
                    <p className="text-xs text-neutral-500 max-w-sm mx-auto mt-1 leading-relaxed">
                      We couldn't locate any projects, services, or FAQs matching "{query}". Double check your spelling or search broad terms like "villas", "LEED", or "piling foundation".
                    </p>
                  </div>
                )}
              </div>

              {/* Keyboard Help Footer */}
              <div className="mt-6 pt-3 border-t border-neutral-800 flex items-center justify-between text-[10px] text-neutral-500">
                <span className="flex items-center gap-1">
                  Press <kbd className="px-1.5 py-0.5 bg-neutral-800 border border-neutral-700 rounded text-[9px]">ESC</kbd> to exit search
                </span>
                <span>
                  Aureon Search Engine v1.0
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
