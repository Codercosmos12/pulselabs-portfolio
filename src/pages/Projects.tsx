import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Layers,
  ArrowUpRight,
  TrendingUp,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Code2,
  Sparkles,
  BarChart3,
  Sliders,
  Download,
  Eye
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { PROJECTS, Project } from '../data/portfolioData';
import { SimulatedDataTooltip } from '../components/SimulatedDataTooltip';

interface ProjectsProps {
  onInspectArchitecture: (project: Project) => void;
  onNavigate: (page: string) => void;
}

const CATEGORIES = [
  'All Systems',
  'Data Analytics',
  'Statistical AI',
  'Scientific AI',
  'SaaS Dashboards',
  'Generative AI'
] as const;

export const Projects: React.FC<ProjectsProps> = ({ onInspectArchitecture, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Systems');
  const [activeInteractiveTab, setActiveInteractiveTab] = useState<'nexora' | 'assetstudio' | 'client'>('nexora');

  // Nexora interactive time-frame state
  const [nexoraTimeframe, setNexoraTimeframe] = useState<'24h' | '7d' | '30d'>('7d');
  
  // AssetStudio interactive cadence test state
  const [cadenceLevel, setCadenceLevel] = useState<number>(6);

  const filteredProjects = selectedCategory === 'All Systems'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  const nexoraChartData = {
    '24h': [
      { time: '00:00', orders: 12, rev: 1420 },
      { time: '04:00', orders: 6, rev: 890 },
      { time: '08:00', orders: 34, rev: 4120 },
      { time: '12:00', orders: 68, rev: 7850 },
      { time: '16:00', orders: 85, rev: 9400 },
      { time: '20:00', orders: 52, rev: 6150 },
      { time: '23:59', orders: 28, rev: 3200 },
    ],
    '7d': [
      { time: 'Mon', orders: 320, rev: 38400 },
      { time: 'Tue', orders: 410, rev: 46200 },
      { time: 'Wed', orders: 490, rev: 55400 },
      { time: 'Thu', orders: 460, rev: 51200 },
      { time: 'Fri', orders: 580, rev: 69800 },
      { time: 'Sat', orders: 690, rev: 84200 },
      { time: 'Sun', orders: 620, rev: 76500 },
    ],
    '30d': [
      { time: 'W1', orders: 2100, rev: 245000 },
      { time: 'W2', orders: 2650, rev: 312000 },
      { time: 'W3', orders: 2980, rev: 360000 },
      { time: 'W4', orders: 3400, rev: 410000 },
    ],
  };

  return (
    <div className="pt-24 pb-24 max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111D4A]/80 border border-[#00F5D4]/40 text-[#00F5D4] text-xs font-mono">
          <Layers className="w-3.5 h-3.5" />
          <span>PRODUCTION-READY SYSTEMS</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Engineered Proof-of-Work
        </h1>
        <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
          Deep-dive into flagship production architectures. Each system is designed with rigorous type safety, sub-second data streaming, and human-crafted visual aesthetics.
        </p>

        {/* Filter Pills with layoutId */}
        <div className="flex flex-wrap items-center gap-2 pt-4">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 text-xs font-mono font-medium rounded-xl transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#00F5D4] font-bold'
                    : 'text-slate-400 hover:text-slate-200 bg-[#0A1128] border border-[#111D4A]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-xl bg-[#111D4A] border border-[#00F5D4]/50 shadow-[0_0_15px_rgba(0,245,212,0.25)] -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Showcase Cards */}
      <div className="space-y-12">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl bg-[#0A1128] border border-[#111D4A] hover:border-[#00F5D4]/40 transition-all duration-300 shadow-[0_15px_45px_rgba(4,8,20,0.7)] group relative"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Visual Mockup Column */}
                <div className="lg:col-span-6 relative aspect-video lg:aspect-auto min-h-[300px] rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none overflow-hidden bg-[#040814]">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0A1128] via-transparent to-transparent opacity-90 lg:opacity-60" />

                  {/* Top Category Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#040814]/85 backdrop-blur-md border border-[#111D4A] text-xs font-mono text-[#00F5D4]">
                    {project.category}
                  </div>
                </div>

                {/* Details Column */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-[#3B82F6]">{project.tagline}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-[#00F5D4] transition-colors mt-1">
                      {project.title}
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed mt-3">
                      {project.summary}
                    </p>
                  </div>

                  {/* Key Impact Metrics Grid */}
                  <div className="grid grid-cols-3 gap-3 py-3 border-y border-[#111D4A] relative">
                    {project.metrics.map((metric, i) => (
                      <div key={i} className="p-3 rounded-xl bg-[#040814]/70 border border-[#111D4A]/60 relative">
                        <div className="text-[11px] font-mono text-slate-400 truncate">{metric.label}</div>
                        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                          <span className="text-base font-bold text-white font-mono tabular-nums">{metric.value}</span>
                          {metric.isSimulated && (
                            <SimulatedDataTooltip align={i === 0 ? 'left' : i === 2 ? 'right' : 'center'} />
                          )}
                        </div>
                        {metric.change && (
                          <div className="text-[10px] font-mono text-[#00F5D4] truncate mt-0.5">{metric.change}</div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Architecture Tags */}
                  <div className="space-y-2">
                    <span className="text-xs font-mono text-slate-400">Integrated Stack:</span>
                    <div className="flex flex-wrap items-center gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 text-xs font-mono rounded-lg bg-[#111D4A]/50 text-slate-200 border border-[#111D4A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => onInspectArchitecture(project)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111D4A] text-[#00F5D4] hover:bg-[#00F5D4] hover:text-[#040814] text-xs font-mono font-medium transition-all duration-200 shadow-md"
                    >
                      <Layers className="w-4 h-4" />
                      <span>Inspect Architecture Blueprint</span>
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#00F5D4] text-[#040814] text-xs font-mono font-bold hover:bg-[#00F5D4]/90 transition-all shadow-[0_0_15px_rgba(0,245,212,0.3)]"
                      >
                        <span>Launch Live System</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                </div>

              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ===================== LIVE SYSTEM BENCHMARK SIMULATOR ===================== */}
      <section className="p-6 sm:p-8 rounded-2xl bg-[#0A1128] border border-[#111D4A] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#111D4A] pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00F5D4]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>LIVE INTERACTIVE SIMULATOR</span>
            </div>
            <h3 className="text-xl font-bold text-white mt-1">Interactive Feature Sandbox</h3>
          </div>

          {/* Sandbox project selector */}
          <div className="flex items-center gap-2 bg-[#040814] p-1 rounded-xl border border-[#111D4A]">
            <button
              onClick={() => setActiveInteractiveTab('nexora')}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-colors ${
                activeInteractiveTab === 'nexora' ? 'bg-[#111D4A] text-[#00F5D4] font-bold' : 'text-slate-400'
              }`}
            >
              NEXORA Metrics
            </button>
            <button
              onClick={() => setActiveInteractiveTab('assetstudio')}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-colors ${
                activeInteractiveTab === 'assetstudio' ? 'bg-[#111D4A] text-[#00F5D4] font-bold' : 'text-slate-400'
              }`}
            >
              AI Cadence Meter
            </button>
          </div>
        </div>

        {/* Tab 1: NEXORA Interactive Timeframe Analytics */}
        {activeInteractiveTab === 'nexora' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-slate-400">Simulating live e-commerce transaction velocity</span>
                <h4 className="text-lg font-bold text-slate-100">Revenue Velocity Stream</h4>
              </div>

              {/* Timeframe switch */}
              <div className="flex items-center gap-1.5 bg-[#040814] p-1 rounded-lg border border-[#111D4A]">
                {(['24h', '7d', '30d'] as const).map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setNexoraTimeframe(tf)}
                    className={`px-3 py-1 text-xs font-mono rounded-md transition-colors ${
                      nexoraTimeframe === tf ? 'bg-[#00F5D4] text-[#040814] font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tf.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Recharts Area/Bar View */}
            <div className="w-full h-[220px] bg-[#040814]/70 p-4 rounded-xl border border-[#111D4A]">
              <ResponsiveContainer width="100%" height={190}>
                <AreaChart data={nexoraChartData[nexoraTimeframe]}>
                  <defs>
                    <linearGradient id="nexoraGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00F5D4" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#00F5D4" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#64748B" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                  <YAxis stroke="#64748B" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0A1128',
                      borderColor: '#111D4A',
                      borderRadius: '8px',
                      color: '#FFF',
                      fontFamily: 'JetBrains Mono',
                      fontSize: '12px'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="rev"
                    name="Revenue ($)"
                    stroke="#00F5D4"
                    strokeWidth={2}
                    fill="url(#nexoraGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Tab 2: AssetStudio AI Cadence Meter */}
        {activeInteractiveTab === 'assetstudio' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-slate-400">Entropy and sentence burstiness scoring simulation</span>
                <h4 className="text-lg font-bold text-slate-100">Human Cadence vs Robotic Detection</h4>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-slate-400">Audited Score:</span>
                <span className="font-mono text-sm font-bold text-[#00F5D4] bg-[#040814] px-3 py-1 rounded-lg border border-[#00F5D4]/30">
                  {cadenceLevel}% AI Probability
                </span>
              </div>
            </div>

            {/* Slider */}
            <div className="p-4 rounded-xl bg-[#040814] border border-[#111D4A] space-y-3">
              <div className="flex justify-between text-xs font-mono text-slate-400">
                <span>Natural Human Prose (1%–9%)</span>
                <span>Hybrid Synthesized (10%–40%)</span>
                <span>Standard Raw LLM (70%–100%)</span>
              </div>
              <input
                type="range"
                min="1"
                max="95"
                value={cadenceLevel}
                onChange={(e) => setCadenceLevel(Number(e.target.value))}
                className="w-full accent-[#00F5D4] cursor-pointer"
              />

              <div className="p-3 rounded-lg bg-[#0A1128] border border-[#111D4A] text-xs font-mono text-slate-300">
                {cadenceLevel <= 9 ? (
                  <div className="text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>PASSED: AssetStudio calibrated entropy creates natural clause lengths that pass Turnitin and GPTZero.</span>
                  </div>
                ) : (
                  <div className="text-amber-400 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>WARNING: Higher detection flags detected due to uniform clause rhythm. AssetStudio algorithm automatically randomizes burstiness.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
