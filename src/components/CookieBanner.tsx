import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, X, Settings2 } from 'lucide-react';

interface CookieBannerProps {
  onNavigate: (page: string) => void;
}

export default function CookieBanner({ onNavigate }: CookieBannerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: true,
    marketing: false,
    functional: true
  });

  useEffect(() => {
    const consent = localStorage.getItem('aureon-cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('aureon-cookie-consent', JSON.stringify({
      essential: true,
      analytics: true,
      marketing: true,
      functional: true
    }));
    setIsOpen(false);
  };

  const handleRejectAll = () => {
    localStorage.setItem('aureon-cookie-consent', JSON.stringify({
      essential: true,
      analytics: false,
      marketing: false,
      functional: false
    }));
    setIsOpen(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('aureon-cookie-consent', JSON.stringify(preferences));
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="cookie-consent-banner"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md bg-neutral-900 border border-neutral-800 p-6 shadow-2xl z-50 text-white"
        >
          {!showPreferences ? (
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="p-2 bg-amber-500/10 rounded border border-amber-500/20 text-amber-500">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold tracking-wide text-neutral-100 uppercase">Cookie Consent</h4>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                    Aureon BuildWorks uses cookies to analyze traffic, remember choices, and deliver optimized architectural presentations. Review our{' '}
                    <button 
                      onClick={() => onNavigate('privacy-policy')}
                      className="text-amber-500 hover:underline cursor-pointer font-medium focus:outline-none"
                    >
                      Privacy Policy
                    </button>{' '}
                    and{' '}
                    <button 
                      onClick={() => onNavigate('cookie-policy')}
                      className="text-amber-500 hover:underline cursor-pointer font-medium focus:outline-none"
                    >
                      Cookie Policy
                    </button>.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-neutral-800">
                <button
                  id="cookie-accept-all"
                  onClick={handleAcceptAll}
                  className="flex-1 text-center bg-white hover:bg-neutral-200 text-neutral-900 text-xs font-semibold uppercase tracking-wider py-2.5 px-4 transition duration-300 focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 focus:outline-none cursor-pointer"
                >
                  Accept All
                </button>
                <button
                  id="cookie-reject"
                  onClick={handleRejectAll}
                  className="text-center bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-medium uppercase tracking-wider py-2.5 px-4 transition duration-300 focus:ring-2 focus:ring-neutral-500 focus:outline-none cursor-pointer"
                >
                  Reject Non-Essential
                </button>
                <button
                  id="cookie-customize"
                  onClick={() => setShowPreferences(true)}
                  className="flex items-center justify-center p-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded transition duration-300 focus:ring-2 focus:ring-neutral-500 focus:outline-none cursor-pointer"
                  title="Customize Preferences"
                >
                  <Settings2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-800">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-100">Cookie Preferences</h4>
                <button 
                  onClick={() => setShowPreferences(false)}
                  className="text-neutral-400 hover:text-white transition focus:outline-none cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 my-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-medium text-neutral-200 block">Essential Cookies</label>
                    <span className="text-[10px] text-neutral-400">Required for structural site core features.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.essential}
                    disabled
                    className="rounded border-neutral-700 text-amber-500 focus:ring-amber-500 h-4 w-4 bg-neutral-800 cursor-not-allowed"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-medium text-neutral-200 block">Analytics Cookies</label>
                    <span className="text-[10px] text-neutral-400">Anonymously tracks portfolio visits and page loads.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                    className="rounded border-neutral-700 text-amber-500 focus:ring-amber-500 h-4 w-4 bg-neutral-800 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-medium text-neutral-200 block">Functional Preferences</label>
                    <span className="text-[10px] text-neutral-400">Remembers search terms and interactive timelines.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.functional}
                    onChange={(e) => setPreferences({ ...preferences, functional: e.target.checked })}
                    className="rounded border-neutral-700 text-amber-500 focus:ring-amber-500 h-4 w-4 bg-neutral-800 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-medium text-neutral-200 block">Marketing & Socials</label>
                    <span className="text-[10px] text-neutral-400">Allows loading of interactive maps and videos.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.marketing}
                    onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                    className="rounded border-neutral-700 text-amber-500 focus:ring-amber-500 h-4 w-4 bg-neutral-800 cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t border-neutral-800">
                <button
                  onClick={handleSavePreferences}
                  className="flex-1 text-center bg-white hover:bg-neutral-200 text-neutral-900 text-xs font-semibold uppercase tracking-wider py-2 px-4 transition duration-300 cursor-pointer"
                >
                  Save Selection
                </button>
                <button
                  onClick={() => setShowPreferences(false)}
                  className="text-center bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-medium uppercase tracking-wider py-2 px-4 transition duration-300 cursor-pointer"
                >
                  Back
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
