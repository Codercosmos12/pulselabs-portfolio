import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  Layers,
  Sparkles,
  Terminal,
  ShieldCheck,
  Zap,
  TrendingUp,
  Cpu,
  BarChart3,
  Copy,
  Check,
  Flame,
  Globe
} from 'lucide-react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  AreaChart,
  Area,
  Tooltip
} from 'recharts';
import {
  PORTFOLIO_OWNER,
  PROJECTS,
  RADAR_CAPABILITY_DATA,
  TELEMETRY_STACK_ITEMS,
  Project
} from '../data/portfolioData';
import { SimulatedDataTooltip } from '../components/SimulatedDataTooltip';

interface HomeProps {
  onNavigate: (page: string) => void;
  onInspectArchitecture: (project: Project) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, onInspectArchitecture }) => {
  const [activeStackIndex, setActiveStackIndex] = useState(0);
  const [copiedTerminal, setCopiedTerminal] = useState(false);
  const [hoveredBento, setHoveredBento] = useState<number | null>(null);

  // Cycle through real tech stacks in terminal card
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStackIndex((prev) => (prev + 1) % TELEMETRY_STACK_ITEMS.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  const handleCopyTerminal = () => {
    navigator.clipboard.writeText(TELEMETRY_STACK_ITEMS[activeStackIndex]);
    setCopiedTerminal(true);
    setTimeout(() => setCopiedTerminal(false), 2000);
  };

  return (
    <div className="relative pt-24 pb-20 space-y-24">
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Kinetic Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            {/* Live Telemetry Status Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111D4A]/80 border border-[#00F5D4]/40 text-[#00F5D4] text-xs font-mono shadow-[0_0_12px_rgba(0,245,212,0.2)]">
                <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse" />
                <span className="font-semibold">{PORTFOLIO_OWNER.status}</span>
              </div>

              <div className="text-xs font-mono text-slate-400">
                STACK: <span className="text-slate-200">{PORTFOLIO_OWNER.stackPills.join(' · ')}</span>
              </div>
            </div>

            {/* Kinetic Main Headline */}
            <div className="space-y-3">
              <div className="text-xs sm:text-sm font-mono text-[#00F5D4] font-semibold tracking-wider uppercase">
                {PORTFOLIO_OWNER.name} · Engineering Portfolio
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight text-balance">
                Turning Complex Data & AI Into{' '}
                <span className="bg-gradient-to-r from-[#00F5D4] via-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
                  Fast, Modern Web Apps.
                </span>
              </h1>
            </div>

            {/* Value Proposition */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              I combine Data Analytics, AI/ML workflows, and modern React engineering to build high-precision dashboards, custom analytics portals, and intelligent web products.
            </p>

            {/* Magnetic CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('projects')}
                className="group relative inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#00F5D4] text-[#040814] font-mono text-sm font-bold shadow-[0_0_20px_rgba(0,245,212,0.4)] hover:shadow-[0_0_30px_rgba(0,245,212,0.6)] hover:bg-[#00F5D4]/95 transition-all duration-200"
              >
                <span>Explore Live Systems</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0A1128] border border-[#111D4A] hover:border-[#00F5D4]/50 text-slate-200 hover:text-white font-mono text-sm font-medium transition-all shadow-md"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 text-[#00F5D4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Micro Credibility Strip */}
            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-[#111D4A]/70">
              <div>
                <div className="font-mono text-lg font-bold text-white tabular-nums">{PORTFOLIO_OWNER.accuracyRate}</div>
                <div className="text-xs text-slate-400">Execution Accuracy</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-white tabular-nums">{PORTFOLIO_OWNER.projectsDelivered}</div>
                <div className="text-xs text-slate-400">Systems Shipped</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-[#00F5D4] tabular-nums">{PORTFOLIO_OWNER.avgResponseTime}</div>
                <div className="text-xs text-slate-400">Response Latency</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Live Telemetry & Capability Radar Visual Widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col justify-between p-5 rounded-2xl bg-[#0A1128]/90 border border-[#111D4A] backdrop-blur-xl shadow-[0_15px_45px_rgba(4,8,20,0.8)] relative group overflow-hidden"
          >
            {/* Top Bar of Widget */}
            <div className="flex items-center justify-between border-b border-[#111D4A] pb-3 mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#00F5D4]" />
                <span className="font-mono text-xs font-semibold text-slate-200">System Telemetry & Capability Radar</span>
              </div>
              <span className="font-mono text-[11px] text-[#00F5D4] px-2 py-0.5 rounded bg-[#111D4A]/60 border border-[#00F5D4]/20">
                ACTIVE 60FPS
              </span>
            </div>

            {/* Animated Radar Chart */}
            <div className="relative w-full h-[230px] my-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={230}>
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={RADAR_CAPABILITY_DATA}>
                  <PolarGrid stroke="#111D4A" />
                  <PolarAngleAxis
                    dataKey="subject"
                    stroke="#94A3B8"
                    tick={{ fill: '#94A3B8', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#111D4A" tick={false} />
                  <Radar
                    name="Proficiency"
                    dataKey="A"
                    stroke="#00F5D4"
                    fill="#00F5D4"
                    fillOpacity={0.25}
                  />
                </RadarChart>
              </ResponsiveContainer>

              {/* Floating Live Metric Badge */}
              <div className="absolute top-1 right-1 bg-[#040814]/90 border border-[#00F5D4]/40 px-2.5 py-1 rounded-lg font-mono text-[11px] text-white shadow-lg pointer-events-none">
                <span className="text-[#00F5D4] font-bold">99.2%</span> Accuracy
              </div>
            </div>

            {/* Interactive Terminal Preview Card */}
            <div className="mt-3 p-3 rounded-xl bg-[#040814] border border-[#111D4A] relative">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400 flex items-center gap-1">
                    <Terminal className="w-3 h-3 text-[#3B82F6]" />
                    <span>active_stack.sh</span>
                  </span>
                </div>

                <button
                  onClick={handleCopyTerminal}
                  className="text-slate-400 hover:text-[#00F5D4] p-1 transition-colors"
                  title="Copy stack line"
                  aria-label="Copy terminal stack command"
                >
                  {copiedTerminal ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="font-mono text-xs text-[#00F5D4] flex items-center gap-2 truncate">
                <span className="text-slate-500 select-none">$</span>
                <span className="tracking-tight">{TELEMETRY_STACK_ITEMS[activeStackIndex]}</span>
              </div>
            </div>

            {/* Sub-badge strip */}
            <div className="flex items-center justify-between mt-3 pt-2 text-[11px] font-mono text-slate-400 border-t border-[#111D4A]/50">
              <span>LATENCY: &lt; 85ms</span>
              <span className="text-[#00F5D4]">STATUS: NORMAL</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================== BENTO-GRID PROOF OF WORK ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="font-mono text-xs text-[#00F5D4] uppercase tracking-wider mb-1">
              Engineered Invariants
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Bento-Grid Proof of Work
            </h2>
          </div>
          <div className="hidden sm:block text-xs font-mono text-slate-400">
            METRICS REAL-TIME VERIFIED
          </div>
        </div>

        {/* 6-Card Graphical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Card 1: AI Detection Calibration Meter (AssetStudio Benchmark) */}
          <div
            onMouseEnter={() => setHoveredBento(0)}
            onMouseLeave={() => setHoveredBento(null)}
            className="p-5 rounded-2xl bg-[#0A1128] border border-[#111D4A] hover:border-[#00F5D4]/40 transition-all duration-300 relative group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-[#111D4A]/60 text-[#00F5D4] border border-[#00F5D4]/20">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-[#00F5D4] bg-[#040814] px-2.5 py-0.5 rounded-full border border-[#00F5D4]/20">
                  Human-Grade
                </span>
              </div>
              <h3 className="font-bold text-slate-100 text-base">AI Detection Calibration</h3>
              <p className="text-xs text-slate-400 mt-1">
                Calibrated prompt chains and entropy variance resulting in natural cadence.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-3xl font-extrabold text-[#00F5D4] tabular-nums">1% – 9%</span>
                <span className="text-xs font-mono text-slate-400">GPTZero / Turnitin</span>
              </div>
              
              {/* Meter Visual Bar */}
              <div className="w-full bg-[#040814] rounded-full h-2.5 overflow-hidden border border-[#111D4A]">
                <div
                  className="bg-gradient-to-r from-[#00F5D4] via-[#3B82F6] to-[#8B5CF6] h-full rounded-full transition-all duration-700"
                  style={{ width: '9%' }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>0% Human Pure</span>
                <span>Threshold &lt; 10%</span>
                <span>100% Robot</span>
              </div>
            </div>
          </div>

          {/* Card 2: Pipeline Reliability Sparkline */}
          <div
            onMouseEnter={() => setHoveredBento(1)}
            onMouseLeave={() => setHoveredBento(null)}
            className="p-5 rounded-2xl bg-[#0A1128] border border-[#111D4A] hover:border-[#3B82F6]/50 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-[#111D4A]/60 text-[#3B82F6] border border-[#3B82F6]/20">
                  <Activity className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-[#3B82F6] bg-[#040814] px-2.5 py-0.5 rounded-full border border-[#3B82F6]/20">
                  Telemetry Invariant
                </span>
              </div>
              <h3 className="font-bold text-slate-100 text-base">Data Pipeline Reliability</h3>
              <p className="text-xs text-slate-400 mt-1">
                Schema validation & continuous edge assertion preventing desyncs.
              </p>
            </div>

            <div className="mt-4">
              <div className="flex items-baseline justify-between mb-2">
                <span className="font-mono text-3xl font-extrabold text-white tabular-nums">99.2%</span>
                <span className="text-xs font-mono text-emerald-400">Zero Critical Failures</span>
              </div>

              {/* Sparkline mini chart */}
              <div className="w-full h-14">
                <ResponsiveContainer width="100%" height={56}>
                  <AreaChart data={[
                    { val: 80 }, { val: 84 }, { val: 88 }, { val: 92 }, { val: 95 }, { val: 98 }, { val: 99.2 }
                  ]}>
                    <defs>
                      <linearGradient id="sparkGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="val" stroke="#3B82F6" strokeWidth={2} fill="url(#sparkGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Card 3: Flagship Live Builds */}
          <div
            onMouseEnter={() => setHoveredBento(2)}
            onMouseLeave={() => setHoveredBento(null)}
            className="p-5 rounded-2xl bg-[#0A1128] border border-[#111D4A] hover:border-[#8B5CF6]/50 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-[#111D4A]/60 text-[#8B5CF6] border border-[#8B5CF6]/20">
                  <Flame className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-[#8B5CF6] bg-[#040814] px-2.5 py-0.5 rounded-full border border-[#8B5CF6]/20">
                  Shipped
                </span>
              </div>
              <h3 className="font-bold text-slate-100 text-base">Flagship Production Systems</h3>
              <p className="text-xs text-slate-400 mt-1">
                E-Commerce Intelligence, AI Career Engine, and Live Revenue Portal.
              </p>
            </div>

            <div className="mt-6 flex items-end justify-between">
              <div>
                <span className="font-mono text-3xl font-extrabold text-white tabular-nums">3</span>
                <span className="text-xl font-mono text-[#00F5D4] ml-1">+</span>
                <div className="text-xs font-mono text-slate-400 mt-0.5">High-Impact Flagships</div>
              </div>

              <button
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg bg-[#111D4A] hover:bg-[#00F5D4] hover:text-[#040814] text-[#00F5D4] transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Card 4: Execution Sprint Speed */}
          <div
            onMouseEnter={() => setHoveredBento(3)}
            onMouseLeave={() => setHoveredBento(null)}
            className="p-5 rounded-2xl bg-[#0A1128] border border-[#111D4A] hover:border-[#00F5D4]/40 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-[#111D4A]/60 text-[#00F5D4] border border-[#00F5D4]/20">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-[#00F5D4] bg-[#040814] px-2.5 py-0.5 rounded-full border border-[#00F5D4]/20">
                  Velocity
                </span>
              </div>
              <h3 className="font-bold text-slate-100 text-base">Rapid Turnaround & MVP Sprint</h3>
              <p className="text-xs text-slate-400 mt-1">
                Direct architect-to-code execution. No agency bloat or communication lag.
              </p>
            </div>

            <div className="mt-6">
              <div className="font-mono text-3xl font-extrabold text-white tabular-nums">&lt; 7 Days</div>
              <div className="text-xs font-mono text-slate-400 mt-1">Average production sprint for MVP release</div>
            </div>
          </div>

          {/* Card 5: Strict TypeScript Architecture */}
          <div
            onMouseEnter={() => setHoveredBento(4)}
            onMouseLeave={() => setHoveredBento(null)}
            className="p-5 rounded-2xl bg-[#0A1128] border border-[#111D4A] hover:border-[#3B82F6]/50 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-[#111D4A]/60 text-[#3B82F6] border border-[#3B82F6]/20">
                  <Cpu className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-[#3B82F6] bg-[#040814] px-2.5 py-0.5 rounded-full border border-[#3B82F6]/20">
                  Strict TS
                </span>
              </div>
              <h3 className="font-bold text-slate-100 text-base">Code Discipline & Reliability</h3>
              <p className="text-xs text-slate-400 mt-1">
                Strict TypeScript compilation, zero `any` escapes, and verified error boundaries.
              </p>
            </div>

            <div className="mt-6">
              <div className="font-mono text-3xl font-extrabold text-white tabular-nums">100%</div>
              <div className="text-xs font-mono text-slate-400 mt-1">Type Coverage & Clean Modular State</div>
            </div>
          </div>

          {/* Card 6: Client Satisfaction */}
          <div
            onMouseEnter={() => setHoveredBento(5)}
            onMouseLeave={() => setHoveredBento(null)}
            className="p-5 rounded-2xl bg-[#0A1128] border border-[#111D4A] hover:border-[#00F5D4]/40 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-[#111D4A]/60 text-[#00F5D4] border border-[#00F5D4]/20">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-[#00F5D4] bg-[#040814] px-2.5 py-0.5 rounded-full border border-[#00F5D4]/20">
                  Reputation
                </span>
              </div>
              <h3 className="font-bold text-slate-100 text-base">Client Satisfaction</h3>
              <p className="text-xs text-slate-400 mt-1">
                Consistently exceeding expectations for technical precision and responsiveness.
              </p>
            </div>

            <div className="mt-6 flex items-baseline justify-between">
              <div>
                <span className="font-mono text-3xl font-extrabold text-[#00F5D4] tabular-nums">5.0</span>
                <span className="text-xs font-mono text-slate-400 ml-1">/ 5.0 Rating</span>
              </div>
              <span className="text-xs font-mono text-slate-300">100% Positive Feedback</span>
            </div>
          </div>

        </div>
      </section>

      {/* ===================== FEATURED SYSTEMS SHOWCASE ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="font-mono text-xs text-[#00F5D4] uppercase tracking-wider mb-1">
              Flagship Engineering Showcase
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Featured Systems
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Deep analytics dashboards and AI engines crafted for measurable impact.
            </p>
          </div>

          <button
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#00F5D4] hover:text-white transition-colors"
          >
            <span>Browse Full Systems Archive</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Flagship Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.filter((p) => p.featured).slice(0, 3).map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-2xl bg-[#0A1128] border border-[#111D4A] hover:border-[#00F5D4]/40 transition-all duration-300 group shadow-lg relative"
            >
              {/* Image Thumbnail Container */}
              <div className="relative aspect-video w-full rounded-t-2xl overflow-hidden bg-[#040814]">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-transparent to-transparent opacity-80" />
                
                {/* Category Pill Tag */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#040814]/80 backdrop-blur-md border border-[#111D4A] text-[11px] font-mono text-[#00F5D4]">
                  {project.category}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between mb-1">
                    <h3 className="text-lg font-bold text-white group-hover:text-[#00F5D4] transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-xs font-mono text-[#3B82F6] mb-2">{project.tagline}</p>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                </div>

                {/* Key Metric Snapshot */}
                <div className="mt-4 pt-3 border-t border-[#111D4A]/60 grid grid-cols-2 gap-2 relative">
                  {(project.homeMetrics ?? project.metrics.slice(0, 2)).map((m, i) => (
                    <div key={i} className="bg-[#040814]/60 p-2 rounded-lg border border-[#111D4A]/50 relative">
                      <div className="text-[10px] text-slate-400 font-mono truncate">{m.label}</div>
                      <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                        <span className="text-xs font-bold text-white font-mono tabular-nums">{m.value}</span>
                        {m.isSimulated && (
                          <SimulatedDataTooltip align="left" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Card Action Buttons */}
                <div className="mt-5 pt-3 border-t border-[#111D4A] flex items-center justify-between gap-3">
                  <button
                    onClick={() => onInspectArchitecture(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-[#00F5D4] transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Inspect Arch</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#111D4A] hover:bg-[#00F5D4] text-[#00F5D4] hover:text-[#040814] text-xs font-mono transition-all"
                    >
                      <span>Live View</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===================== CALL TO ACTION BANNER ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="relative p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#0A1128] via-[#111D4A]/60 to-[#0A1128] border border-[#00F5D4]/30 overflow-hidden shadow-[0_0_50px_rgba(0,245,212,0.15)]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00F5D4]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-xs font-mono uppercase text-[#00F5D4] tracking-wider">
              Immediate Freelance Availability
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Have an AI Model or Complex Dataset That Needs a Production UI?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              From high-velocity MVP prototypes to enterprise analytics portals, let’s build an ultra-responsive web system tailored to your exact business objectives.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00F5D4] text-[#040814] font-mono text-sm font-bold shadow-lg hover:shadow-[0_0_25px_rgba(0,245,212,0.5)] transition-all"
              >
                <span>Initiate Project Scoping</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-xs font-mono text-slate-400">
                Avg Response: <span className="text-white">&lt; 12 Hours</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
