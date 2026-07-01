import { useState } from 'react';
import { 
  Building2, Ruler, Calendar, ShieldCheck, CheckCircle2, ChevronRight, ChevronLeft, 
  Sparkles, FileCode, HardHat, DollarSign, Calculator
} from 'lucide-react';

export default function RequestQuote() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isCalculated, setIsCalculated] = useState(false);
  const [formData, setFormData] = useState({
    // Step 1
    name: '',
    email: '',
    company: '',
    projectSector: 'luxury-villas',
    // Step 2
    location: '',
    sizeSqFt: 5000,
    landStatus: 'owned',
    // Step 3
    frameworkMaterial: 'high-tensile-steel',
    claddingFinish: 'natural-travertine',
    smartSystems: true,
    // Step 4
    safetyClass: 'premium',
    timelineSpeed: 'standard'
  });

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateEstimate();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Automated itemized engineering cost formula simulation
  const [estimateDetails, setEstimateDetails] = useState<any>(null);

  const calculateEstimate = () => {
    // Base cost per sq ft based on sector
    const sectorRates: Record<string, number> = {
      'luxury-villas': 350,
      'commercial-offices': 450,
      'industrial-assembly': 280,
      'heavy-infrastructure': 600,
    };

    const baseRate = sectorRates[formData.projectSector] || 350;
    const size = Number(formData.sizeSqFt) || 1000;

    let baseStructuralCost = size * baseRate;

    // Material multipliers
    let materialPremium = 0;
    if (formData.frameworkMaterial === 'post-tensioned-concrete') materialPremium += baseStructuralCost * 0.12;
    if (formData.frameworkMaterial === 'carbon-fiber-composites') materialPremium += baseStructuralCost * 0.25;

    if (formData.claddingFinish === 'natural-travertine') materialPremium += baseStructuralCost * 0.15;
    if (formData.claddingFinish === 'zinc-facade') materialPremium += baseStructuralCost * 0.18;

    if (formData.smartSystems) materialPremium += size * 25; // $25 per sq ft for intelligent controls

    // Safety and schedule coefficients
    let logisticsCoefficient = 1.0;
    if (formData.safetyClass === 'catastrophic-redundant') logisticsCoefficient += 0.15;
    if (formData.timelineSpeed === 'accelerated') logisticsCoefficient += 0.20;

    const subtotal = (baseStructuralCost + materialPremium) * logisticsCoefficient;
    const civilLabor = subtotal * 0.35; // 35% labor factor
    const bimCoordination = subtotal * 0.05; // 5% software/BIM modeling
    const contingencyMargin = subtotal * 0.10; // 10% unforeseen soil conditions
    const totalEstimate = subtotal + civilLabor + bimCoordination + contingencyMargin;

    setEstimateDetails({
      baseStructuralCost: Math.round(baseStructuralCost),
      materialPremium: Math.round(materialPremium),
      civilLabor: Math.round(civilLabor),
      bimCoordination: Math.round(bimCoordination),
      contingencyMargin: Math.round(contingencyMargin),
      totalEstimate: Math.round(totalEstimate),
    });

    setIsCalculated(true);
  };

  return (
    <div id="estimator-wizard" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Hero Banner */}
      <section className="relative py-16 bg-neutral-900 border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80"
            alt="Engineering digital blueprint estimation"
            className="w-full h-full object-cover opacity-15"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 z-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-500">
            AUREON ESTIMATION ALGORITHM
          </span>
          <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-white uppercase">
            Interactive Structural Estimator
          </h1>
          <p className="text-xs text-neutral-400 font-medium max-w-xl mx-auto leading-relaxed">
            Configure spatial parameters, structural frame materials, and safety redundances to generate an instant, itemized engineering estimate.
          </p>
        </div>
      </section>

      {/* Main Wizard Area */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Progress Tracker (Steps 1-4) */}
        {!isCalculated && (
          <div className="flex items-center justify-between mb-12 border-b border-neutral-900 pb-6">
            {[1, 2, 3, 4].map((stepNum) => {
              const isActive = currentStep === stepNum;
              const isPast = currentStep > stepNum;
              return (
                <div key={stepNum} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-[11px] font-bold border transition ${
                    isActive 
                      ? 'bg-amber-500 border-amber-500 text-neutral-950 shadow-lg' 
                      : isPast 
                      ? 'bg-neutral-900 border-emerald-500 text-emerald-500' 
                      : 'bg-neutral-900 border-neutral-800 text-neutral-500'
                  }`}>
                    {isPast ? '✓' : stepNum}
                  </div>
                  <span className={`text-[9px] uppercase tracking-wider font-extrabold hidden sm:inline ${isActive ? 'text-white' : 'text-neutral-500'}`}>
                    {stepNum === 1 && 'Sectors'}
                    {stepNum === 2 && 'Dimensions'}
                    {stepNum === 3 && 'Materials'}
                    {stepNum === 4 && 'Logistics'}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Wizard Form Frame */}
        <div className="bg-neutral-900 border border-neutral-900 p-8 md:p-12 shadow-2xl">
          {!isCalculated ? (
            <div className="space-y-8">
              
              {/* STEP 1: Sectors & Identity */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="text-[10px] text-amber-500 font-extrabold uppercase tracking-widest block">Phase 1 / 4</span>
                    <h3 className="text-sm font-bold uppercase text-neutral-200 tracking-wider">Configure Sector & Basic Profile</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Contact Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500"
                        placeholder="E.g. Samuel Sterling"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Corporate Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500"
                        placeholder="E.g. samuel@sterling-properties.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Development Organization</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500"
                        placeholder="E.g. Sterling Development Group"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Primary Building Sector *</label>
                      <select
                        value={formData.projectSector}
                        onChange={(e) => setFormData({ ...formData, projectSector: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 py-3.5 px-4 focus:outline-none focus:border-amber-500 h-[45px]"
                      >
                        <option value="luxury-villas">Luxury Architectural Villa</option>
                        <option value="commercial-offices">Commercial Core HQ Skyscraper</option>
                        <option value="industrial-assembly">Heavy Industrial Assembly Facility</option>
                        <option value="heavy-infrastructure">Civil Infrastructure (Causeways, Port structures)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Location, Size & Land */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="text-[10px] text-amber-500 font-extrabold uppercase tracking-widest block">Phase 2 / 4</span>
                    <h3 className="text-sm font-bold uppercase text-neutral-200 tracking-wider">Spatial Footprint & Site Parameters</h3>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Project Geographic Location *</label>
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500"
                      placeholder="E.g. Aspen, Colorado (Soil category: Glacial Tilts)"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Total Projected Floor Area (Sq. Ft.) *</label>
                      <input
                        type="number"
                        min="1000"
                        max="1000000"
                        value={formData.sizeSqFt}
                        onChange={(e) => setFormData({ ...formData, sizeSqFt: Number(e.target.value) })}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500"
                      />
                      <span className="text-[9px] text-neutral-500 font-mono">Suggested range: 1,000 to 1,000,000 sq ft</span>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Land Zoning & Title Status *</label>
                      <select
                        value={formData.landStatus}
                        onChange={(e) => setFormData({ ...formData, landStatus: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 py-3.5 px-4 focus:outline-none focus:border-amber-500 h-[45px]"
                      >
                        <option value="owned">Owned Fully with Geotechnical Surveys</option>
                        <option value="escrow">In Escrow / Contract Contingency</option>
                        <option value="identifying">Currently Identifying Suitable Parcels</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Material Specifications */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="text-[10px] text-amber-500 font-extrabold uppercase tracking-widest block">Phase 3 / 4</span>
                    <h3 className="text-sm font-bold uppercase text-neutral-200 tracking-wider">Sourcing & Material Joineries</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Primary Core Frame Materials</label>
                      <select
                        value={formData.frameworkMaterial}
                        onChange={(e) => setFormData({ ...formData, frameworkMaterial: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 py-3.5 px-4 focus:outline-none focus:border-amber-500 h-[45px]"
                      >
                        <option value="high-tensile-steel">A992 Structural Carbon Steel (Standard High-Rise)</option>
                        <option value="post-tensioned-concrete">Post-Tensioned Concrete (High Seismic Buffer)</option>
                        <option value="carbon-fiber-composites">Reinforced Carbon Fiber Composites (+25% premium)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Curtain Wall / Facade Claddings</label>
                      <select
                        value={formData.claddingFinish}
                        onChange={(e) => setFormData({ ...formData, claddingFinish: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 py-3.5 px-4 focus:outline-none focus:border-amber-500 h-[45px]"
                      >
                        <option value="natural-travertine">Bookmatched Premium Travertine Stone (+15% premium)</option>
                        <option value="zinc-facade">Rheinzink Architectural Titanium Zinc (+18% premium)</option>
                        <option value="low-e-glass">Triple-Glazed Low-E Structural Glass System</option>
                      </select>
                    </div>
                  </div>

                  {/* Smart automated HVAC option */}
                  <div className="p-4 bg-neutral-950 border border-neutral-850 flex items-center justify-between">
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-neutral-200 uppercase tracking-wide">Intelligent Building controls (MEP)</h4>
                      <p className="text-[10px] text-neutral-500">Integrate dynamic air loop balances, automated solar louvers, and fiber sensor systems.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.smartSystems}
                        onChange={(e) => setFormData({ ...formData, smartSystems: e.target.checked })}
                        className="sr-only peer cursor-pointer"
                      />
                      <div className="w-11 h-6 bg-neutral-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-neutral-300 after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500" />
                    </label>
                  </div>
                </div>
              )}

              {/* STEP 4: Logistics & Structural Redundances */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="text-[10px] text-amber-500 font-extrabold uppercase tracking-widest block">Phase 4 / 4</span>
                    <h3 className="text-sm font-bold uppercase text-neutral-200 tracking-wider">Engineering Redundancy & Milestones</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Safety Class Redundancy</label>
                      <select
                        value={formData.safetyClass}
                        onChange={(e) => setFormData({ ...formData, safetyClass: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 py-3.5 px-4 focus:outline-none focus:border-amber-500 h-[45px]"
                      >
                        <option value="premium">IBC Standard High-Wind Seismic Redundancy</option>
                        <option value="catastrophic-redundant">Disaster-Resilient Redundant Steel Framing (+15%)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Timeline Velocity</label>
                      <select
                        value={formData.timelineSpeed}
                        onChange={(e) => setFormData({ ...formData, timelineSpeed: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 py-3.5 px-4 focus:outline-none focus:border-amber-500 h-[45px]"
                      >
                        <option value="standard">Standard Progressive Phase Schedulers</option>
                        <option value="accelerated">Accelerated Double-Shift Logistics (+20% velocity factor)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Wizard Navigation Bar */}
              <div className="pt-6 border-t border-neutral-850 flex items-center justify-between">
                <button
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className={`flex items-center gap-2 text-[10px] uppercase font-bold tracking-wider py-3.5 px-6 border transition cursor-pointer ${
                    currentStep === 1
                      ? 'border-neutral-850 text-neutral-600 cursor-not-allowed'
                      : 'border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  onClick={nextStep}
                  className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest py-3.5 px-6 bg-amber-500 hover:bg-amber-600 text-neutral-950 transition cursor-pointer shadow-lg"
                >
                  <span>{currentStep === 4 ? 'Generate Engineering Estimate' : 'Proceed Step'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ) : (
            /* CALCULATED ITEMISED ESTIMATE BLUEPRINT CARD */
            <div className="space-y-8">
              
              <div className="text-center space-y-3 pb-6 border-b border-neutral-850">
                <div className="inline-flex p-3 bg-neutral-950 border border-neutral-800 rounded-full text-amber-500">
                  <Calculator className="w-8 h-8 animate-pulse" />
                </div>
                <h3 className="text-base font-bold uppercase tracking-wider text-neutral-100">Itemized Cost Estimate</h3>
                <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Aureon Logistical Schedulers & Quantity Surveyors</p>
              </div>

              {/* General Project specs review */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-neutral-950 border border-neutral-850 text-[10px] uppercase font-bold tracking-wider">
                <div>
                  <span className="text-neutral-500 block">Sector</span>
                  <span className="text-neutral-200">{formData.projectSector.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Area Size</span>
                  <span className="text-neutral-200">{formData.sizeSqFt.toLocaleString()} Sq Ft</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Location</span>
                  <span className="text-neutral-200 truncate block">{formData.location || 'Not Specified'}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Framework</span>
                  <span className="text-neutral-200 truncate block">{formData.frameworkMaterial.replace('-', ' ')}</span>
                </div>
              </div>

              {/* Itemized pricing block */}
              <div className="space-y-3 pt-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">Estimated Project Valuation Breakdown</h4>
                
                <div className="space-y-2 font-mono text-[11px] font-semibold text-neutral-300">
                  
                  {/* Row 1 */}
                  <div className="flex justify-between py-2 border-b border-neutral-950">
                    <span>Base Civil & Subsurface Core Slab Castings</span>
                    <span>${estimateDetails.baseStructuralCost.toLocaleString()} USD</span>
                  </div>

                  {/* Row 2 */}
                  <div className="flex justify-between py-2 border-b border-neutral-950">
                    <span>Structural Material Premiums (Travertine/Titanium Facades)</span>
                    <span>${estimateDetails.materialPremium.toLocaleString()} USD</span>
                  </div>

                  {/* Row 3 */}
                  <div className="flex justify-between py-2 border-b border-neutral-950">
                    <span>Onsite Engineering Supervision & Civil Union Labor</span>
                    <span>${estimateDetails.civilLabor.toLocaleString()} USD</span>
                  </div>

                  {/* Row 4 */}
                  <div className="flex justify-between py-2 border-b border-neutral-950">
                    <span>5D Building Information Modeling (BIM) Collision Analysis</span>
                    <span>${estimateDetails.bimCoordination.toLocaleString()} USD</span>
                  </div>

                  {/* Row 5 */}
                  <div className="flex justify-between py-2 border-b border-neutral-950">
                    <span>Subsurface Clay Soil Contingency Pool (10% Buffer)</span>
                    <span>${estimateDetails.contingencyMargin.toLocaleString()} USD</span>
                  </div>

                  {/* Grand Total */}
                  <div className="flex justify-between py-4 text-base font-bold text-white border-t border-neutral-800">
                    <span className="uppercase tracking-widest text-xs text-amber-500 font-sans">Simulated Global Budget Estimate</span>
                    <span>${estimateDetails.totalEstimate.toLocaleString()} USD</span>
                  </div>

                </div>
              </div>

              {/* Action options */}
              <div className="pt-6 border-t border-neutral-850 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-[11px] text-neutral-500 text-center sm:text-left leading-relaxed max-w-sm">
                  Estimations are derived based on active pricing indices. Connect with our estimating team to bind this budget.
                </p>
                <div className="flex gap-2 w-full sm:w-auto shrink-0 justify-center">
                  <button
                    onClick={() => setIsCalculated(false)}
                    className="py-3 px-5 border border-neutral-800 hover:border-neutral-700 text-xs uppercase tracking-wider font-bold text-neutral-400 hover:text-white cursor-pointer"
                  >
                    Adjust Params
                  </button>
                  <button
                    onClick={() => alert('Dossier saved to your Aureon Customer Profile.')}
                    className="py-3 px-6 bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-bold uppercase tracking-widest cursor-pointer shadow-lg"
                  >
                    Save Dossier
                  </button>
                </div>
              </div>

            </div>
          )}
        </div>

      </section>

    </div>
  );
}
