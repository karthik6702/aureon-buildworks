import { useState, useEffect } from 'react';
import { Menu, X, Search, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenSearch: () => void;
}

export default function Navbar({ currentPage, onNavigate, onOpenSearch }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Services', value: 'services' },
    { label: 'Projects', value: 'projects' },
    { label: 'Gallery', value: 'gallery' },
    { label: 'Testimonials', value: 'testimonials' },
    { label: 'FAQ', value: 'faq' },
    { label: 'Contact', value: 'contact' },
  ];

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        id="main-navigation-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-neutral-950/90 backdrop-blur-md border-b border-neutral-900 shadow-lg py-4'
            : 'bg-transparent border-b border-white/5 py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex flex-col items-start focus:outline-none cursor-pointer group"
            >
              <span className="text-lg sm:text-xl font-bold tracking-[0.2em] text-white uppercase transition duration-300 group-hover:text-amber-500">
                Aureon
              </span>
              <span className="text-[8px] tracking-[0.35em] text-neutral-400 uppercase font-medium">
                BuildWorks
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-7" aria-label="Main Navigation">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => handleNavClick(item.value)}
                  className={`text-[11px] font-semibold uppercase tracking-wider transition-colors duration-300 relative py-1 focus:outline-none cursor-pointer ${
                    currentPage === item.value || (item.value === 'projects' && currentPage === 'project-details')
                      ? 'text-amber-500'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {(currentPage === item.value || (item.value === 'projects' && currentPage === 'project-details')) && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={onOpenSearch}
                className="p-2 text-neutral-300 hover:text-white transition duration-300 focus:ring-1 focus:ring-amber-500 rounded focus:outline-none cursor-pointer"
                aria-label="Open Search Search Overlay"
              >
                <Search className="w-4.5 h-4.5" />
              </button>

              <button
                id="navbar-request-quote-btn"
                onClick={() => handleNavClick('request-quote')}
                className="bg-amber-500 hover:bg-amber-600 text-neutral-950 text-[10px] font-bold uppercase tracking-widest py-3 px-5 transition-all duration-300 focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none cursor-pointer"
              >
                Request Quote
              </button>
            </div>

            {/* Mobile Actions & Hamburger */}
            <div className="flex items-center lg:hidden space-x-2">
              <button
                onClick={onOpenSearch}
                className="p-2 text-neutral-300 hover:text-white transition focus:outline-none cursor-pointer"
                aria-label="Search site content"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-neutral-300 hover:text-white transition focus:outline-none cursor-pointer"
                aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-neutral-950 border-l border-neutral-900 z-50 p-6 shadow-2xl flex flex-col justify-between lg:hidden text-white"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-6 border-b border-neutral-900 mb-8">
                  <div className="flex flex-col items-start">
                    <span className="text-base font-bold tracking-[0.2em] text-white uppercase">Aureon</span>
                    <span className="text-[7px] tracking-[0.35em] text-neutral-400 uppercase font-medium">BuildWorks</span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-neutral-400 hover:text-white focus:outline-none cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Mobile Links */}
                <nav className="flex flex-col space-y-4" aria-label="Mobile Navigation">
                  {navItems.map((item) => (
                    <button
                      key={item.value}
                      onClick={() => handleNavClick(item.value)}
                      className={`flex items-center justify-between py-2.5 px-3 transition text-left text-xs font-semibold uppercase tracking-wider focus:outline-none cursor-pointer ${
                        currentPage === item.value || (item.value === 'projects' && currentPage === 'project-details')
                          ? 'bg-neutral-900 text-amber-500 border-l-2 border-amber-500'
                          : 'text-neutral-300 hover:text-white hover:bg-neutral-900/40'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  ))}
                </nav>
              </div>

              {/* Drawer Footer Call to Action */}
              <div className="pt-6 border-t border-neutral-900 space-y-4">
                <button
                  onClick={() => handleNavClick('request-quote')}
                  className="w-full bg-amber-500 text-neutral-950 text-center py-3.5 px-4 text-xs font-bold uppercase tracking-wider hover:bg-amber-600 transition duration-300 cursor-pointer"
                >
                  Request Quote
                </button>
                <p className="text-[9px] text-neutral-500 text-center uppercase tracking-widest">
                  Crafting Landmarks. Building Trust.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
