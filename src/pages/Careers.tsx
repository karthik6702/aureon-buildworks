import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { JOB_OPENINGS } from '../data';
import { 
  Briefcase, MapPin, DollarSign, Calendar, CheckCircle2, ChevronDown, 
  ArrowRight, Sparkles, Star, Award, ShieldCheck, Heart, Send, Upload
} from 'lucide-react';

export default function Careers() {
  const [activeJob, setActiveJob] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    linkedin: '',
    coverLetter: '',
    resumeName: '',
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleApplyClick = (jobTitle: string) => {
    setFormData({ ...formData, position: jobTitle });
    const contactForm = document.getElementById('application-form-element');
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, resumeName: e.target.files[0].name });
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) errors.name = 'Full Name is required';
    if (!formData.email.includes('@')) errors.email = 'Valid corporate email required';
    if (!formData.position) errors.position = 'Target position selection required';
    if (!formData.resumeName) errors.resumeName = 'Please select a resume file (PDF/DOCX)';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setFormSubmitted(true);
  };

  const benefitsList = [
    { title: 'Global Healthcare Premium', desc: 'Complete high-end medical, dental, and vision insurance with zero deductibles.', icon: Heart },
    { title: 'Corporate 401(k) Match', desc: 'Fully matching retirement matching up to 6% of base corporate salary.', icon: ShieldCheck },
    { title: 'Continuous Growth Credits', desc: 'Annual training stipend of $5,000 for structural licensing and BIM credentials.', icon: Award },
    { title: 'Hybrid Flex Schedules', desc: 'Flexible work structures allowing up to 2 days remote for engineering design.', icon: Sparkles }
  ];

  return (
    <div id="careers-portal" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Hero Header */}
      <section className="relative py-20 bg-neutral-900 border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=1920&q=80"
            alt="Engineers planning structural systems"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 z-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-500">
            AUREON RECRUITMENT SERVICES
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white uppercase">
            Careers at Aureon BuildWorks
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Join an elite group of doctoral consultants, master BIM coordinators, and heavy-civil directors shaping urban horizons.
          </p>
        </div>
      </section>

      {/* Culture & Benefits */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-neutral-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
              WHY JOIN US
            </span>
            <h2 className="text-2xl font-light tracking-tight text-white uppercase">
              Rigid Engineering Standards, Human-Centric Culture
            </h2>
            <p className="text-xs text-neutral-400 leading-relaxed font-medium">
              At Aureon BuildWorks, we do not simply build offices and estates; we engineer monuments. We support our constructors with advanced workspace technology, full billing transparency, and ongoing professional licensing stipends.
            </p>
            <p className="text-xs text-neutral-400 leading-relaxed font-medium">
              We cultivate safety as our primary parameter, creating an environment where mathematical precision and design-build excellence are held in equal, supreme reverence.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefitsList.map((benefit, i) => {
              const IconComp = benefit.icon;
              return (
                <div key={i} className="p-6 bg-neutral-900 border border-neutral-850 hover:border-neutral-850 transition">
                  <div className="p-2.5 bg-neutral-950 border border-neutral-800 text-amber-500 inline-flex mb-4">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200 mb-1">
                    {benefit.title}
                  </h4>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-medium">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Current Job Openings Accordion */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
            ACTIVE OPPORTUNITIES
          </span>
          <h2 className="text-2xl font-light tracking-tight text-white uppercase">
            Current Openings ({JOB_OPENINGS.length})
          </h2>
          <p className="text-xs text-neutral-400 font-medium">
            Select a specific role below to review the required credentials, compensation metrics, and physical scope details.
          </p>
        </div>

        <div className="space-y-4">
          {JOB_OPENINGS.map((job) => {
            const isOpen = activeJob === job.id;
            return (
              <div 
                key={job.id} 
                className="bg-neutral-900 border border-neutral-900 hover:border-neutral-850 transition duration-300"
              >
                {/* Header Toggle */}
                <button
                  onClick={() => setActiveJob(isOpen ? null : job.id)}
                  className="w-full p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left focus:outline-none cursor-pointer"
                >
                  <div>
                    <span className="text-[10px] font-mono text-amber-500 font-bold bg-neutral-950 px-2 py-1 border border-neutral-800 mb-2 inline-block">
                      {job.department}
                    </span>
                    <h3 className="text-sm font-bold text-neutral-100 uppercase tracking-wide">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-neutral-500 font-bold uppercase tracking-wider mt-2">
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-amber-500" /> {job.location}</span>
                      <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5 text-amber-500" /> {job.type}</span>
                      <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5 text-amber-500" /> {job.salary}</span>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-neutral-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-amber-500' : ''}`} />
                </button>

                {/* Collapsible Details Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-neutral-950"
                    >
                      <div className="p-6 space-y-6 bg-neutral-950/60">
                        {/* Requirements */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">Required Credentials & Skills</h4>
                          <ul className="space-y-2 text-xs text-neutral-400 leading-relaxed font-medium">
                            {job.requirements.map((req, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-amber-500 shrink-0 mt-0.5">•</span>
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Specific Job Benefits */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">Role-Specific Provisions</h4>
                          <ul className="space-y-2 text-xs text-neutral-400 leading-relaxed font-medium">
                            {job.benefits.map((ben, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-emerald-500 shrink-0 mt-0.5">✓</span>
                                <span>{ben}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Apply Trigger */}
                        <div className="pt-4 border-t border-neutral-900 text-right">
                          <button
                            onClick={() => handleApplyClick(job.title)}
                            className="bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-bold uppercase tracking-widest py-3 px-6 transition duration-300 cursor-pointer"
                          >
                            Apply For This Role
                          </button>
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

      {/* Application Form */}
      <section id="application-form-element" className="py-20 bg-neutral-900/30 border-t border-neutral-900 scroll-mt-24">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <div className="bg-neutral-900 border border-neutral-850 p-8 shadow-2xl">
            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="text-center space-y-2 pb-4 border-b border-neutral-850">
                  <h3 className="text-base font-bold uppercase tracking-wider text-neutral-100">Application Submission</h3>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Aureon Engineering Bid Registry</p>
                </div>

                {/* Name */}
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition"
                    placeholder="E.g. Arthur Pendelton"
                  />
                  {formErrors.name && <p className="text-[10px] text-red-500 font-bold">{formErrors.name}</p>}
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Corporate Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition"
                      placeholder="E.g. arthur@firm.com"
                    />
                    {formErrors.email && <p className="text-[10px] text-red-500 font-bold">{formErrors.email}</p>}
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Contact Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition"
                      placeholder="E.g. +1 (555) 321-4567"
                    />
                  </div>
                </div>

                {/* Position and LinkedIn */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Target Position *</label>
                    <select
                      required
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition h-[45px]"
                    >
                      <option value="">-- Select Role --</option>
                      {JOB_OPENINGS.map(j => (
                        <option key={j.id} value={j.title}>{j.title}</option>
                      ))}
                    </select>
                    {formErrors.position && <p className="text-[10px] text-red-500 font-bold">{formErrors.position}</p>}
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">LinkedIn Profile URL</label>
                    <input
                      type="url"
                      value={formData.linkedin}
                      onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition"
                      placeholder="E.g. linkedin.com/in/username"
                    />
                  </div>
                </div>

                {/* Cover Letter */}
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Brief Cover Letter Summary</label>
                  <textarea
                    rows={4}
                    value={formData.coverLetter}
                    onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition"
                    placeholder="Outline your background in heavy civil foundations or high-end residential joinery..."
                  />
                </div>

                {/* Resume Upload Simulated Field */}
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Upload CV / Resume Dossier *</label>
                  <div className="relative border-2 border-dashed border-neutral-800 bg-neutral-950 p-6 text-center hover:border-amber-500 transition cursor-pointer">
                    <input
                      type="file"
                      required
                      accept=".pdf,.docx"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <div className="space-y-2">
                      <Upload className="w-6 h-6 text-neutral-500 mx-auto" />
                      <p className="text-[10px] text-neutral-400 font-semibold uppercase">Drag and drop or click to choose file</p>
                      <p className="text-[9px] text-neutral-600">Supports PDF or DOCX formats (Max 10MB)</p>
                      {formData.resumeName && (
                        <p className="text-xs text-amber-500 font-bold bg-neutral-900 border border-neutral-800 p-2.5 mt-2">
                          ✓ File Chosen: {formData.resumeName}
                        </p>
                      )}
                    </div>
                  </div>
                  {formErrors.resumeName && <p className="text-[10px] text-red-500 font-bold">{formErrors.resumeName}</p>}
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-bold uppercase tracking-widest py-4 px-6 transition duration-300 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Application Dossier</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-12 text-center space-y-6">
                <div className="inline-flex p-3 bg-neutral-950 border border-neutral-800 rounded-full text-emerald-500">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold uppercase text-neutral-100">Application Registered</h3>
                <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                  Thank you for submitting your dossier, {formData.name}. Our principal hiring partners and senior estimators will review your certifications and contact you within 5-7 business days if your background matches our criteria.
                </p>
                <div className="pt-4 border-t border-neutral-850">
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', position: '', linkedin: '', coverLetter: '', resumeName: '' });
                    }}
                    className="text-xs text-amber-500 font-bold uppercase hover:underline cursor-pointer focus:outline-none"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
