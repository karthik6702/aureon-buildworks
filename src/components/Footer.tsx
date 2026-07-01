import { useState, FormEvent } from 'react';
import { ArrowUp, Mail, Phone, MapPin, Linkedin, Instagram, Facebook, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleFooterLinkClick = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-section" className="bg-neutral-950 border-t border-neutral-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-neutral-900">
          {/* Company Bio */}
          <div className="space-y-6">
            <button
              onClick={() => handleFooterLinkClick('home')}
              className="flex flex-col items-start focus:outline-none cursor-pointer group text-left"
            >
              <span className="text-xl font-bold tracking-[0.2em] text-white uppercase group-hover:text-amber-500 transition duration-300">
                Aureon
              </span>
              <span className="text-[8px] tracking-[0.35em] text-neutral-400 uppercase font-medium">
                BuildWorks
              </span>
            </button>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              An international design-build firm specializing in landmark engineering, heavy industrial systems, and award-winning luxury residential estates. We merge form with structural physics to build enduring trust.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-amber-500 border border-neutral-800 transition duration-300"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-amber-500 border border-neutral-800 transition duration-300"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-amber-500 border border-neutral-800 transition duration-300"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-100 mb-6 border-l border-amber-500 pl-3">
              Core Expertise
            </h4>
            <ul className="space-y-3 text-xs text-neutral-400">
              <li>
                <button
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Residential Estates
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Commercial Skyscrapers
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Industrial Heavy Assembly
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Structural BIM Engineering
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Luxury Custom Millwork
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Heritage Retrofitting
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-100 mb-6 border-l border-amber-500 pl-3">
              Organization
            </h4>
            <ul className="space-y-3 text-xs text-neutral-400">
              <li>
                <button
                  onClick={() => handleFooterLinkClick('about')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Corporate Profile & History
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterLinkClick('projects')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Our Landmark Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterLinkClick('gallery')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Visual Media Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterLinkClick('faq')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterLinkClick('contact')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Global Office Directory
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterLinkClick('about')}
                  className="hover:text-amber-500 transition duration-200 focus:outline-none cursor-pointer"
                >
                  Leadership & Advisory Board
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter / Subscription */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-100 mb-2 border-l border-amber-500 pl-3">
              Intelligence Brief
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Subscribe to Aureon's quarterly intelligence newsletter covering state-of-the-art structural engineering and luxury designs.
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                required
                placeholder="Enter corporate email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 py-3.5 pl-4 pr-12 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all duration-300"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-3 bg-neutral-800 hover:bg-amber-500 hover:text-neutral-950 transition duration-300 text-neutral-300 cursor-pointer"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[10px] text-amber-500 font-semibold"
              >
                Subscription confirmed. Thank you for connecting.
              </motion.p>
            )}
            <div className="space-y-2 text-xs text-neutral-400 pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>100 Financial District, Plaza Level 35</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-500" />
                <span>+1 (800) 555-8736</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-500" />
                <span>biddesk@aureonbuildworks.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Footer */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between text-[11px] text-neutral-500">
          <p>© {new Date().getFullYear()} Aureon BuildWorks Inc. All engineering designs and trade secrets registered. Crafted by Award-Winning digital experts.</p>
          
          <div className="flex flex-wrap gap-4 mt-4 md:mt-0">
            <button
              onClick={() => handleFooterLinkClick('privacy-policy')}
              className="hover:text-neutral-300 transition cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => handleFooterLinkClick('terms-conditions')}
              className="hover:text-neutral-300 transition cursor-pointer"
            >
              Terms & Conditions
            </button>
            <button
              onClick={() => handleFooterLinkClick('cookie-policy')}
              className="hover:text-neutral-300 transition cursor-pointer"
            >
              Cookie Policy
            </button>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 hover:text-amber-500 transition uppercase tracking-wider font-bold ml-4 cursor-pointer focus:outline-none"
              title="Back to Top"
            >
              <span>Back To Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
