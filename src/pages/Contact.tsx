import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  Send,
  Clock,
  CheckCircle2,
  Calendar,
  Sparkles,
  ExternalLink,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { PORTFOLIO_OWNER, SERVICE_PACKAGES } from '../data/portfolioData';

export const WEB3FORMS_ACCESS_KEY = "cff0f170-efe3-4b57-b9ba-a636fb6fee03";

const BUDGET_RANGES = [
  'Less than 200$',
  '$200–$500',
  '$500–$1,200',
  '$1,200+'
];

const PROJECT_TYPES = [
  'SaaS Analytics Dashboard',
  'Generative AI App / MVP',
  'Data Visualization & Automation',
  'Intelligent Full-Stack System'
];

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);
  const [emailTooltipOpen, setEmailTooltipOpen] = useState(false);
  const emailTooltipRef = useRef<HTMLDivElement>(null);

  // Form states
  const [selectedProjectType, setSelectedProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [selectedBudget, setSelectedBudget] = useState<string>(BUDGET_RANGES[2]);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientTimeline, setClientTimeline] = useState('Immediate / Next 2 Weeks');
  const [clientMessage, setClientMessage] = useState('');
  
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRefCode, setSubmittedRefCode] = useState('');

  // Close email tooltip on outside click/tap
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (emailTooltipRef.current && !emailTooltipRef.current.contains(e.target as Node)) {
        setEmailTooltipOpen(false);
      }
    };

    if (emailTooltipOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('touchstart', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [emailTooltipOpen]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!clientName.trim()) errors.name = 'Please provide your name or organization.';
    if (!clientEmail.trim() || !clientEmail.includes('@')) errors.email = 'Valid email address is required.';
    if (!clientMessage.trim() || clientMessage.length < 15) errors.message = 'Please provide brief details (at least 15 characters).';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: "New Freelance Inquiry from Portfolio",
        from_name: "Portfolio Inquiry System",
        name: clientName,
        email: clientEmail,
        projectType: selectedProjectType,
        budget: selectedBudget,
        timeline: clientTimeline,
        message: clientMessage
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        setSubmittedRefCode(`WF-${Math.floor(100000 + Math.random() * 900000)}`);
      } else {
        setSubmitError(data.message || "Failed to deliver message. Please use direct mailto fallback below.");
      }
    } catch (err: any) {
      setSubmitError(err?.message || "Network connection error while contacting mail gateway. Please use direct email fallback below.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setSubmitError(null);
    setClientMessage('');
    setFormErrors({});
  };

  return (
    <div className="pt-24 pb-24 max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111D4A]/80 border border-[#00F5D4]/40 text-[#00F5D4] text-xs font-mono">
          <Clock className="w-3.5 h-3.5" />
          <span>ESTIMATED RESPONSE: &lt; 12 HOURS</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Initiate Project Scoping
        </h1>
        <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
          Ready to deploy a high-speed analytics dashboard, Generative AI workflow, or custom data application? Share your scope below for an immediate turnaround estimate.
        </p>
      </div>

      {/* Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Freelance Availability & Packages */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Availability Card */}
          <div className="p-6 rounded-2xl bg-[#0A1128] border border-[#111D4A] space-y-4 shadow-lg relative overflow-visible">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#00F5D4] uppercase tracking-wider">Freelance Direct</span>
              
              {/* Delivery Transparency Tooltip Pill Badge */}
              <div ref={emailTooltipRef} className="relative inline-flex items-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEmailTooltipOpen((prev) => !prev);
                  }}
                  onMouseEnter={() => setEmailTooltipOpen(true)}
                  onMouseLeave={() => setEmailTooltipOpen(false)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 hover:text-amber-300 transition-colors focus:outline-none focus:ring-1 focus:ring-amber-400 cursor-pointer text-[10px] font-mono"
                  aria-label="Direct email delivery transparency notice"
                >
                  <AlertCircle className="w-3 h-3 text-amber-400" />
                  <span>Verified Inbox</span>
                </button>

                <AnimatePresence>
                  {emailTooltipOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.95 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute bottom-full mb-2.5 right-0 w-64 sm:w-72 p-3.5 rounded-xl bg-[#0A1128]/95 backdrop-blur-xl border border-amber-500/40 shadow-[0_12px_40px_rgba(4,8,20,0.95),0_0_15px_rgba(245,158,11,0.2)] text-left z-50 pointer-events-auto"
                    >
                      {/* Inner ambient glow */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />

                      <div className="flex items-center gap-1.5 mb-1.5 pb-1 border-b border-[#111D4A]">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="text-[11px] font-mono uppercase font-semibold text-amber-300 tracking-wider">
                          Direct Delivery Route
                        </span>
                      </div>

                      <p className="text-xs text-slate-200 leading-relaxed font-sans">
                        Every submission through the contact form is delivered directly to the email address displayed here.
                      </p>

                      <div className="mt-2 text-[10px] font-mono text-slate-400 flex items-center justify-between">
                        <span>VERIFIED ROUTING</span>
                        <span className="text-[#00F5D4] font-semibold">GMAIL INBOX</span>
                      </div>

                      {/* Downward Caret */}
                      <div className="absolute top-full right-6 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-amber-500/40" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">Direct Availability</h3>
              <span className="w-2.5 h-2.5 rounded-full bg-[#00F5D4] animate-pulse" />
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Available for select contract sprints, MVP builds, and custom business intelligence dashboard consulting.
            </p>

            {/* Email Card with 1-click copy - clean, unobstructed layout */}
            <div className="p-3 rounded-xl bg-[#040814] border border-[#111D4A] flex items-center justify-between">
              <div className="flex items-center gap-2.5 truncate min-w-0">
                <Mail className="w-4 h-4 text-[#00F5D4] shrink-0" />
                <span className="font-mono text-xs text-slate-200 truncate">{PORTFOLIO_OWNER.email}</span>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#00F5D4] hover:bg-[#111D4A] transition-colors shrink-0 ml-2"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
              <div className="bg-[#040814]/60 p-2.5 rounded-lg border border-[#111D4A]/50">
                <span className="text-slate-400 block text-[10px]">Avg Turnaround</span>
                <span className="text-white font-bold">&lt; 7 Days MVP</span>
              </div>
              <div className="bg-[#040814]/60 p-2.5 rounded-lg border border-[#111D4A]/50">
                <span className="text-slate-400 block text-[10px]">Response Latency</span>
                <span className="text-[#00F5D4] font-bold">&lt; 12 Hours</span>
              </div>
            </div>
          </div>

          {/* Service Packages Breakdown */}
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase text-slate-400 tracking-wider">
              Standard Service Packages
            </span>

            {SERVICE_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="p-4 rounded-xl bg-[#0A1128] border border-[#111D4A] hover:border-[#00F5D4]/40 transition-colors space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white group-hover:text-[#00F5D4] transition-colors">
                    {pkg.name}
                  </h4>
                  <span className="text-xs font-mono text-[#00F5D4] bg-[#040814] px-2 py-0.5 rounded border border-[#00F5D4]/30">
                    {pkg.recommendedBudget}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{pkg.tagline}</p>
                <div className="text-[11px] font-mono text-slate-500 flex items-center justify-between pt-1">
                  <span>Sprint: {pkg.timeline}</span>
                  <span className="text-[#3B82F6]">4 Inclusions</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right Column: Project Scoping Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0A1128] border border-[#111D4A] shadow-[0_20px_50px_rgba(4,8,20,0.8)] relative">
            
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                /* Verified "Message Sent to Inbox!" Confirmation State */
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-10 text-center space-y-5"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#111D4A] border border-[#00F5D4] flex items-center justify-center text-[#00F5D4] shadow-[0_0_30px_rgba(0,245,212,0.4)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono text-[#00F5D4] uppercase tracking-wider">
                      Web3Forms Verified Routing
                    </span>
                    <h3 className="text-2xl font-bold text-white">Message Sent to Inbox!</h3>
                    <p className="text-sm text-slate-300 max-w-md mx-auto">
                      Thank you, <strong className="text-white">{clientName}</strong>. Your inquiry has been sent directly to <strong className="text-[#00F5D4] font-mono">{PORTFOLIO_OWNER.email}</strong> under reference code <span className="font-mono text-[#00F5D4] font-bold">{submittedRefCode}</span>.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#040814] border border-[#111D4A] max-w-md mx-auto text-left text-xs font-mono space-y-1.5 text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Selected Type:</span>
                      <span className="text-white font-medium">{selectedProjectType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Budget Tier:</span>
                      <span className="text-[#00F5D4] font-medium">{selectedBudget}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Sender Email:</span>
                      <span className="text-white font-medium">{clientEmail}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Target Timeline:</span>
                      <span className="text-white font-medium">{clientTimeline}</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-[#111D4A]/50">
                      <span className="text-slate-500">Response Window:</span>
                      <span className="text-emerald-400 font-semibold">Within 12 Hours</span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={handleResetForm}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111D4A] hover:bg-[#00F5D4] hover:text-[#040814] text-xs font-mono text-slate-200 transition-colors"
                    >
                      <span>Submit Another Project Brief</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Interactive Scoping Form */
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-bold text-white">Project Scoping Brief</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Configure your architecture requirements for an accurate estimate.
                    </p>
                  </div>

                  {/* 1. Project Type Selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 block">
                      01. Select System Type
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {PROJECT_TYPES.map((pt) => {
                        const isSelected = selectedProjectType === pt;
                        return (
                          <button
                            type="button"
                            key={pt}
                            onClick={() => setSelectedProjectType(pt)}
                            className={`p-2.5 text-xs font-mono text-left rounded-xl border transition-all ${
                              isSelected
                                ? 'bg-[#111D4A] border-[#00F5D4] text-[#00F5D4] font-bold shadow-[0_0_12px_rgba(0,245,212,0.2)]'
                                : 'bg-[#040814] border-[#111D4A] text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {pt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Budget Range Selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 block">
                      02. Budget Range
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {BUDGET_RANGES.map((b) => {
                        const isSelected = selectedBudget === b;
                        return (
                          <button
                            type="button"
                            key={b}
                            onClick={() => setSelectedBudget(b)}
                            className={`py-2 px-3 text-xs font-mono text-center rounded-xl border transition-all ${
                              isSelected
                                ? 'bg-[#00F5D4] text-[#040814] font-bold border-[#00F5D4] shadow-[0_0_15px_rgba(0,245,212,0.3)]'
                                : 'bg-[#040814] border-[#111D4A] text-slate-400 hover:text-white'
                            }`}
                          >
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Name & Email Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 block">
                        Your Name / Team
                      </label>
                      <input
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Alex Vance (Nexus Labs)"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#040814] border border-[#111D4A] text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-[#00F5D4] transition-colors font-mono"
                      />
                      {formErrors.name && (
                        <p className="text-[11px] text-rose-400 font-mono">{formErrors.name}</p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 block">
                        Work Email
                      </label>
                      <input
                        type="email"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#040814] border border-[#111D4A] text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-[#00F5D4] transition-colors font-mono"
                      />
                      {formErrors.email && (
                        <p className="text-[11px] text-rose-400 font-mono">{formErrors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* 4. Timeline */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 block">
                      Desired Timeline
                    </label>
                    <select
                      value={clientTimeline}
                      onChange={(e) => setClientTimeline(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#040814] border border-[#111D4A] text-white text-xs focus:outline-none focus:border-[#00F5D4] transition-colors font-mono"
                    >
                      <option value="Immediate / Next 2 Weeks">Immediate Sprint (&lt; 2 Weeks)</option>
                      <option value="Next 3-4 Weeks">Within Next 3–4 Weeks</option>
                      <option value="Flexible / Q4">Flexible / Planning Phase</option>
                    </select>
                  </div>

                  {/* 5. Message */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 block">
                      Scope Overview & Objectives
                    </label>
                    <textarea
                      rows={4}
                      value={clientMessage}
                      onChange={(e) => setClientMessage(e.target.value)}
                      placeholder="Describe the data format, user stories, or AI capabilities you need built..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#040814] border border-[#111D4A] text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-[#00F5D4] transition-colors font-mono"
                    />
                    {formErrors.message && (
                      <p className="text-[11px] text-rose-400 font-mono">{formErrors.message}</p>
                    )}
                  </div>

                  {/* Error Banner with mailto fallback */}
                  {submitError && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-200 space-y-2.5 shadow-lg"
                    >
                      <div className="flex items-center gap-2 font-semibold font-mono text-rose-300">
                        <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                        <span>Delivery Notification: {submitError}</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                        You can email me directly with your pre-filled inquiry details:
                      </p>
                      <a
                        href={`mailto:${PORTFOLIO_OWNER.email}?subject=${encodeURIComponent(
                          `Freelance Inquiry: ${selectedProjectType}`
                        )}&body=${encodeURIComponent(
                          `Hi Ayan,\n\nName: ${clientName || 'N/A'}\nEmail: ${clientEmail || 'N/A'}\nProject Type: ${selectedProjectType}\nBudget Tier: ${selectedBudget}\nTimeline: ${clientTimeline}\n\nProject Scope:\n${clientMessage || 'N/A'}`
                        )}`}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 font-mono text-xs transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open Direct Mailto Draft ({PORTFOLIO_OWNER.email})</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </motion.div>
                  )}

                  {/* Submit Button with Loading Spinner */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#00F5D4] hover:bg-[#00F5D4]/90 text-[#040814] text-xs font-mono font-bold transition-all shadow-[0_0_20px_rgba(0,245,212,0.35)] disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin text-[#040814]" />
                        <span>Dispatching to Gmail via Web3Forms...</span>
                      </div>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

          </div>

          {/* Honest Scope & Workflow Note Card */}
          <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-[#0A1128]/85 backdrop-blur-xl border border-[#111D4A] hover:border-[#00F5D4]/30 transition-all duration-300 shadow-lg space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-[#111D4A]/70 text-[#00F5D4] border border-[#00F5D4]/20">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white tracking-tight">
                Honest Scope & Workflow Note
              </h4>
            </div>

            <div className="space-y-2 text-xs text-slate-300 leading-relaxed font-sans">
              <p className="flex items-start gap-2">
                <span className="text-[#00F5D4] font-bold select-none">•</span>
                <span>
                  <strong className="text-white font-semibold">What I Do:</strong> I build responsive analytics dashboards, data tools, and AI-powered web apps using Python, React, Tailwind CSS, and AI-accelerated development—backed by thorough manual testing.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-amber-400 font-bold select-none">•</span>
                <span>
                  <strong className="text-white font-semibold">What I Don't Do:</strong> I am not a large enterprise agency, and all financial metrics in my demos are simulated data. I specialize in practical, focused web apps and data dashboards rather than massive enterprise systems.
                </span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
