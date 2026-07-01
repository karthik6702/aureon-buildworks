import { useState, FormEvent } from 'react';
import { 
  MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, 
  Linkedin, Instagram, Facebook, AlertCircle, Sparkles, Navigation
} from 'lucide-react';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mapZoom, setMapZoom] = useState(14);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    budget: '',
    timeline: '',
    message: '',
    preferredMethod: 'email'
  });

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const tempErrors: Record<string, string> = {};

    if (!formData.name.trim()) tempErrors.name = 'Full Name is required';
    if (!formData.email.includes('@')) tempErrors.email = 'Valid corporate email required';
    if (!formData.projectType) tempErrors.projectType = 'Please select a project sector';
    if (!formData.message.trim()) tempErrors.message = 'Please input your structural request details';

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    setErrors({});
    setFormSubmitted(true);
  };

  const contactCards = [
    {
      title: 'Global Bid Desk',
      desc: 'Connect with our head estimators to register project scope specifications.',
      info: 'biddesk@aureonbuildworks.com',
      action: 'mailto:biddesk@aureonbuildworks.com',
      actionLabel: 'Draft Email',
      icon: Mail
    },
    {
      title: 'Direct Call Desk',
      desc: 'Direct verbal route to our commercial coordinators and project engineers.',
      info: '+1 (800) 555-8736',
      action: 'tel:+18005558736',
      actionLabel: 'Call Now',
      icon: Phone
    },
    {
      title: 'Instant WhatsApp Desk',
      desc: 'Mobile encrypted route for rapid spatial calculations or photo updates.',
      info: 'Chat live on WhatsApp',
      action: 'https://wa.me/18005558736',
      actionLabel: 'Launch Chat',
      icon: MessageSquare
    }
  ];

  return (
    <div id="contact-portal" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Hero Banner */}
      <section className="relative py-20 bg-neutral-900 border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80"
            alt="Beautiful corporate conference center"
            className="w-full h-full object-cover opacity-15"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/85" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 z-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-500">
            AUREON GLOBAL DESK DIRECTORY
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white uppercase">
            Let's Build Something Extraordinary
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Connect with our doctoral engineers, BIM modelers, and senior project estimators to coordinate specifications.
          </p>
        </div>
      </section>

      {/* Main Directory & Contact Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Cards, Address, Map representation */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Quick Contact Cards */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500">Global Communication Desks</h3>
              <div className="space-y-4">
                {contactCards.map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <div key={idx} className="bg-neutral-900 border border-neutral-900 hover:border-neutral-850 p-6 flex gap-4 transition">
                      <div className="p-3 bg-neutral-950 border border-neutral-800 text-amber-500 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase text-neutral-200 tracking-wider">{card.title}</h4>
                        <p className="text-[11px] text-neutral-400 font-medium leading-relaxed">{card.desc}</p>
                        <p className="text-xs font-semibold text-neutral-200">{card.info}</p>
                        <div className="pt-2">
                          <a
                            href={card.action}
                            target={card.action.startsWith('http') ? '_blank' : undefined}
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase text-amber-500 hover:text-white transition"
                          >
                            <span>{card.actionLabel}</span>
                            <Navigation className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Address & Hours */}
            <div className="bg-neutral-900/60 border border-neutral-900 p-6 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">Corporate Head Office</h4>
              <div className="space-y-3 text-xs text-neutral-300 leading-relaxed font-medium">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>100 Metropolitan Financial District, Skye Plaza Level 35, New York, NY 10005</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Mon - Fri • 08:00 AM - 06:00 PM (EST)</span>
                </div>
              </div>
            </div>

            {/* Google Map Mock representation */}
            <div className="bg-neutral-900 border border-neutral-900 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Metropolitan Office Map</span>
                <div className="flex items-center gap-1.5 text-[10px] text-neutral-500">
                  <button onClick={() => setMapZoom(Math.max(12, mapZoom - 1))} className="px-2 py-0.5 bg-neutral-950 border border-neutral-850 hover:bg-neutral-800 font-bold focus:outline-none cursor-pointer">-</button>
                  <span>Zoom: {mapZoom}x</span>
                  <button onClick={() => setMapZoom(Math.min(18, mapZoom + 1))} className="px-2 py-0.5 bg-neutral-950 border border-neutral-850 hover:bg-neutral-800 font-bold focus:outline-none cursor-pointer">+</button>
                </div>
              </div>

              {/* simulated Canvas */}
              <div className="aspect-[16/10] bg-neutral-950 border border-neutral-850 relative overflow-hidden flex items-center justify-center text-center">
                {/* Background blueprint Grid map lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />
                <div className="absolute w-[180px] h-[180px] rounded-full border border-neutral-800 bg-neutral-900/10 scale-100 animate-[pulse_6s_infinite]" />
                
                <div className="relative space-y-2 z-10">
                  <div className="p-3 bg-amber-500 text-neutral-950 rounded-full inline-flex border-4 border-neutral-950 shadow-2xl">
                    <Navigation className="w-4 h-4 rotate-45" />
                  </div>
                  <h4 className="text-xs font-bold text-neutral-200">Aureon HQ Marker</h4>
                  <p className="text-[9px] text-neutral-500 font-mono">LAT: 40.7075° N | LON: -74.0112° W</p>
                </div>

                <div className="absolute bottom-4 left-4 text-left text-[9px] text-neutral-600 bg-neutral-900/80 p-2 border border-neutral-850">
                  <span>Plaza Level 35 Connected</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Elaborate Interactive Form */}
          <div className="lg:col-span-7 bg-neutral-900 border border-neutral-900 p-8 md:p-12 shadow-2xl">
            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="text-center pb-4 border-b border-neutral-850 space-y-1">
                  <h3 className="text-base font-bold uppercase tracking-wider">Start Building</h3>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Formulate Your Structural Proposal</p>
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
                    placeholder="E.g. Richard Thornton"
                  />
                  {errors.name && <p className="text-[10px] text-red-500 font-bold">{errors.name}</p>}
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
                      placeholder="E.g. richard@thornton-group.com"
                    />
                    {errors.email && <p className="text-[10px] text-red-500 font-bold">{errors.email}</p>}
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Contact Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition"
                      placeholder="E.g. +1 (555) 873-1245"
                    />
                  </div>
                </div>

                {/* Company and Project Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Company / Organization</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition"
                      placeholder="E.g. Thornton Properties LLC"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Project Sector *</label>
                    <select
                      required
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition h-[45px]"
                    >
                      <option value="">-- Select Sector --</option>
                      <option value="luxury-villa">Luxury Architectural Villa</option>
                      <option value="commercial-office">Commercial HQ Skyscraper</option>
                      <option value="industrial">Heavy Manufacturing Zone</option>
                      <option value="infrastructure">Civil Marine Bridge / Causeway</option>
                      <option value="retrofit">Historic Heritage Retrofitting</option>
                    </select>
                    {errors.projectType && <p className="text-[10px] text-red-500 font-bold">{errors.projectType}</p>}
                  </div>
                </div>

                {/* Budget and Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Expected Capital Budget</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition h-[45px]"
                    >
                      <option value="">-- Select Bracket --</option>
                      <option value="3-5m">$3M - $5M USD</option>
                      <option value="5-15m">$5M - $15M USD</option>
                      <option value="15-50m">$15M - $50M USD</option>
                      <option value="50m+">$50M+ USD Premium Scope</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Target Handovers</label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition h-[45px]"
                    >
                      <option value="">-- Expected Delivery --</option>
                      <option value="under-12">Under 12 Months</option>
                      <option value="12-18">12 - 18 Months</option>
                      <option value="18-24">18 - 24 Months</option>
                      <option value="24+">24+ Months (Complex Stage)</option>
                    </select>
                  </div>
                </div>

                {/* Preferred Method of Contact */}
                <div className="space-y-2">
                  <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Preferred Contact Channel</label>
                  <div className="flex gap-4">
                    {['email', 'phone', 'whatsapp'].map((method) => (
                      <label key={method} className="flex items-center gap-2 text-xs text-neutral-300 font-semibold uppercase cursor-pointer">
                        <input
                          type="radio"
                          name="preferredMethod"
                          value={method}
                          checked={formData.preferredMethod === method}
                          onChange={(e) => setFormData({ ...formData, preferredMethod: e.target.value })}
                          className="rounded border-neutral-850 text-amber-500 focus:ring-amber-500 h-4 w-4 bg-neutral-950 cursor-pointer"
                        />
                        <span>{method}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Structural Proposal Details *</label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 py-3.5 px-4 focus:outline-none focus:border-amber-500 transition"
                    placeholder="Outline spatial plans, deep piling foundation needs, acoustic damping constraints, or architectural cantilevers requested..."
                  />
                  {errors.message && <p className="text-[10px] text-red-500 font-bold">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-bold uppercase tracking-widest py-4 px-6 transition duration-300 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry Dossier</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-12 text-center space-y-6">
                <div className="inline-flex p-3 bg-neutral-950 border border-neutral-800 rounded-full text-emerald-500">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold uppercase tracking-wider text-neutral-100">Proposal Registered</h3>
                <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                  Thank you for registering your project parameters with Aureon, {formData.name}. Our head estimating board and principal civil engineers are reviewing your specifications. We will initiate contact via your preferred contact channel (<strong>{formData.preferredMethod}</strong>) within 24 business hours.
                </p>
                <div className="pt-4 border-t border-neutral-850">
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', company: '', projectType: '', budget: '', timeline: '', message: '', preferredMethod: 'email' });
                    }}
                    className="text-xs text-amber-500 font-bold uppercase hover:underline cursor-pointer focus:outline-none"
                  >
                    Register Another Project Scope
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
