import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import SearchModal from './components/SearchModal';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import Gallery from './pages/Gallery';
import WhyChooseUs from './pages/WhyChooseUs';
import Process from './pages/Process';
import Testimonials from './pages/Testimonials';
import Careers from './pages/Careers';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import RequestQuote from './pages/RequestQuote';
import LegalPages from './pages/LegalPages';
import ErrorPage from './pages/ErrorPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Scroll to top on every page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleNavigate = (page: string, params?: { id?: string; category?: string }) => {
    setSelectedId(params?.id);
    setSelectedCategory(params?.category);
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'services':
        return <Services selectedServiceId={selectedId} onNavigate={handleNavigate} />;
      case 'projects':
        return <Projects onNavigate={handleNavigate} />;
      case 'project-details':
        return <ProjectDetails projectId={selectedId} onNavigate={handleNavigate} />;
      case 'gallery':
        return <Gallery />;
      case 'why-choose-us':
        return <WhyChooseUs />;
      case 'process':
        return <Process />;
      case 'testimonials':
        return <Testimonials />;
      case 'careers':
        return <Careers />;
      case 'faq':
        return <FAQ selectedCategory={selectedCategory} />;
      case 'contact':
        return <Contact />;
      case 'request-quote':
        return <RequestQuote />;
      case 'privacy-policy':
        return <LegalPages policyType="privacy" />;
      case 'cookie-policy':
        return <LegalPages policyType="cookie" />;
      case 'terms-conditions':
        return <LegalPages policyType="terms" />;
      default:
        return <ErrorPage errorType="404" onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col justify-between selection:bg-amber-500 selection:text-neutral-950 font-sans relative overflow-x-hidden">
      {/* Decorative vertical grid lines background */}
      <div className="decor-grid-lines" />

      {/* Decorative scroll indicator */}
      <div className="fixed top-1/2 right-4 -translate-y-1/2 flex flex-col space-y-12 items-center pointer-events-none hidden xl:flex z-40">
        <div className="h-32 w-px bg-neutral-800 relative">
          <div className="absolute top-0 left-0 w-px h-12 bg-amber-500 animate-pulse"></div>
        </div>
        <span className="uppercase text-[9px] tracking-[0.5em] rotate-90 text-neutral-500 whitespace-nowrap">SCROLL</span>
      </div>

      <div>
        <Navbar 
          currentPage={currentPage} 
          onNavigate={handleNavigate} 
          onOpenSearch={() => setIsSearchOpen(true)} 
        />
        
        <main className="relative z-10">
          {renderPage()}
        </main>
      </div>

      <Footer onNavigate={handleNavigate} />

      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
        onNavigate={handleNavigate} 
      />

      <CookieBanner onNavigate={handleNavigate} />
    </div>
  );
}
