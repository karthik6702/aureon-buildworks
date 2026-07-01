import { useEffect } from 'react';
import { Shield, FileText, CheckCircle2, Lock } from 'lucide-react';

interface LegalPagesProps {
  policyType: 'privacy' | 'cookie' | 'terms';
}

export default function LegalPages({ policyType }: LegalPagesProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [policyType]);

  const titles = {
    privacy: 'Privacy Policy',
    cookie: 'Cookie Policy',
    terms: 'Terms & Conditions'
  };

  return (
    <div id="legal-pages-container" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Small Banner */}
      <section className="border-b border-neutral-900 py-12 bg-neutral-900/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-2">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-500">
            AUREON REGULATORY COMPLIANCE
          </span>
          <h1 className="text-2xl sm:text-3xl font-light uppercase tracking-wider text-white">
            {titles[policyType] || 'Legal Policies'}
          </h1>
          <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">
            Last Updated: March 24, 2026 • Code Section: SEC-94-BIM
          </p>
        </div>
      </section>

      {/* Policy Content Sheets */}
      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-neutral-900/30 border border-neutral-900 p-8 md:p-12 space-y-8 text-neutral-400 text-xs leading-relaxed font-medium">
          
          {policyType === 'privacy' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-amber-500 border-b border-neutral-850 pb-3">
                <Lock className="w-5 h-5" />
                <h3 className="text-sm font-bold uppercase tracking-wider">1. Data Collection & Estimating Parameters</h3>
              </div>
              <p>
                Aureon BuildWorks gathers corporate development profiles, project zip codes, zoning metrics, and target budgets solely to coordinate architectural calculations and draft structural contracts.
              </p>
              <p>
                We do not transfer personal contact parameters or structural schematics to secondary marketers. All uploaded blueprints are protected under strict corporate NDA guidelines within our offline-replicated storage arrays.
              </p>

              <div className="flex items-center gap-2.5 text-amber-500 border-b border-neutral-850 pb-3 pt-4">
                <Shield className="w-5 h-5" />
                <h3 className="text-sm font-bold uppercase tracking-wider">2. Information Sourcing Redundancy</h3>
              </div>
              <p>
                All data transactions pass through active SSL/TLS 256-bit encryption. Access is restricted exclusively to certified estimators, master planners, and principal site coordinates registered with our compliance desk.
              </p>
            </div>
          )}

          {policyType === 'cookie' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-amber-500 border-b border-neutral-850 pb-3">
                <FileText className="w-5 h-5" />
                <h3 className="text-sm font-bold uppercase tracking-wider">1. Utilization of Cookie Identifiers</h3>
              </div>
              <p>
                We utilize essential performance cookies to memorize project parameter details selected inside our Interactive Structural Estimator and track previous search terms configured inside our site-wide search portals.
              </p>
              <p>
                Analytics cookies are utilized to monitor aggregate site telemetry and improve visual performance metrics on ultra-wide desktop monitors, in accordance with global cookie preferences.
              </p>
            </div>
          )}

          {policyType === 'terms' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-amber-500 border-b border-neutral-850 pb-3">
                <CheckCircle2 className="w-5 h-5" />
                <h3 className="text-sm font-bold uppercase tracking-wider">1. Scope of Estimator Outputs</h3>
              </div>
              <p>
                Estimations provided by the Aureon Interactive Estimator are simulated calculations utilizing active material indices and labor multipliers. They do not constitute a final binding contract.
              </p>
              <p>
                Binding budgets require sub-surface core drillings, comprehensive local zoning searches, and detailed blueprint reviews stamped by our licensed structural engineers.
              </p>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
