import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code,
  Cpu,
  Database,
  Layers,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  GitBranch,
  Terminal,
  Activity,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { PORTFOLIO_OWNER, SKILL_PILLARS, WORKFLOW_STEPS } from '../data/portfolioData';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const [activePillarIndex, setActivePillarIndex] = useState(0);

  const activePillar = SKILL_PILLARS[activePillarIndex];

  // Colors for skill level bars
  const pillarColors = ['#00F5D4', '#3B82F6', '#8B5CF6'];

  return (
    <div className="pt-24 pb-24 max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
      {/* ===================== EDITORIAL BIO & PHILOSOPHY ===================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Interactive System Telemetry / HUD Monogram Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-square max-w-md mx-auto rounded-3xl overflow-hidden bg-[#040814] border border-[#111D4A] shadow-[0_20px_50px_rgba(4,8,20,0.85)] p-6 flex flex-col justify-between group">
            {/* Subtle Ambient Radial Glows */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(0,245,212,0.12),rgba(139,92,246,0.08)_45%,transparent_75%)] pointer-events-none" />
            <div className="absolute inset-0 bg-grid-cyber opacity-40 pointer-events-none" />

            {/* Top HUD Header */}
            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#00F5D4] tracking-wider font-semibold">
                PULSELABS // AYAN SHAYAN
              </span>
              <span className="text-slate-400">SYS.PROFILE</span>
            </div>

            {/* Center Animated Geometric Rings & Monogram */}
            <div className="relative z-10 flex-1 flex items-center justify-center my-2">
              <div className="relative w-52 h-52 sm:w-56 sm:h-56 flex items-center justify-center">
                {/* Outer Rotating Cyan Ring */}
                <motion.svg
                  viewBox="0 0 220 220"
                  className="absolute inset-0 w-full h-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="102"
                    fill="none"
                    stroke="rgba(0, 245, 212, 0.25)"
                    strokeWidth="1"
                    strokeDasharray="10 8 2 8"
                  />
                  <circle
                    cx="110"
                    cy="8"
                    r="2.5"
                    fill="#00F5D4"
                  />
                </motion.svg>

                {/* Middle Counter-Rotating Violet Ring */}
                <motion.svg
                  viewBox="0 0 220 220"
                  className="absolute inset-0 w-full h-full"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="82"
                    fill="none"
                    stroke="rgba(139, 92, 246, 0.35)"
                    strokeWidth="1.25"
                    strokeDasharray="24 12"
                  />
                  <circle
                    cx="192"
                    cy="110"
                    r="2.5"
                    fill="#8B5CF6"
                  />
                </motion.svg>

                {/* Inner Subtle Static Ring */}
                <div className="absolute w-32 h-32 rounded-full border border-[#3B82F6]/30 bg-[#0A1128]/70 backdrop-blur-md shadow-[0_0_30px_rgba(0,245,212,0.12)] group-hover:border-[#00F5D4]/60 group-hover:shadow-[0_0_40px_rgba(0,245,212,0.22)] transition-all duration-500 flex flex-col items-center justify-center">
                  <span className="font-mono text-2xl font-extrabold tracking-tight bg-gradient-to-r from-[#00F5D4] via-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
                    PL
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 tracking-widest mt-0.5">
                    PULSELABS
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Live Telemetry Readout Card */}
            <div className="relative z-10 p-3.5 rounded-2xl bg-[#0A1128]/90 backdrop-blur-md border border-[#111D4A] flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <div className="text-[11px] font-mono text-[#00F5D4] font-semibold flex items-center gap-1.5 truncate">
                  <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse shrink-0" />
                  <span className="truncate">AVAILABLE FOR FREELANCE · REMOTE / GLOBAL</span>
                </div>
              </div>
              <div className="pt-2 border-t border-[#111D4A]/70 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Focus:</span>
                <span className="text-white font-semibold">AI &amp; Data Systems</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Editorial Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111D4A]/80 border border-[#00F5D4]/40 text-[#00F5D4] text-xs font-mono">
            <UserCheck className="w-3.5 h-3.5" />
            <span>ANALYTICAL PROFILE &amp; CORE PHILOSOPHY</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug text-balance">
            Turning Raw Datasets and AI Models Into Focused, Interactive Web Apps
          </h1>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            <p>
              I run <strong className="text-white">PULSELABS</strong> as an independent builder focused on Data Analytics, statistical tooling, and practical AI web applications. Too often, valuable CSV datasets and scientific workflows sit locked inside notebooks instead of clean interfaces people can actually explore.
            </p>
            <p>
              My workflow pairs <strong className="text-white">deterministic TypeScript and Python math</strong> with <strong className="text-[#00F5D4]">React, Tailwind CSS, and Recharts</strong>. In live builds like <strong className="text-white">MetricPulse AI</strong> and <strong className="text-white">DataPulse AI</strong>, calculations like schema profiling, KDE curves, hexbin aggregation, and currency conversion run reliably in-browser alongside stateless serverless Gemini proxies.
            </p>
            <p>
              For scientific and domain-specific products like <strong className="text-white">BioLens AI</strong>, I keep statistical computation—OLS linear regression, Pearson correlation, and Z-score outlier detection—strictly separate from LLM synthesis so every chart, brief, and export stays grounded in verifiable numbers.
            </p>
          </div>

          {/* Core Strengths Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-[#0A1128] border border-[#111D4A]">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Architecture</span>
              <div className="text-sm font-bold text-white mt-0.5">Client + Serverless</div>
            </div>
            <div className="p-3 rounded-xl bg-[#0A1128] border border-[#111D4A]">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Integrity</span>
              <div className="text-sm font-bold text-white mt-0.5">Strict TypeScript</div>
            </div>
            <div className="p-3 rounded-xl bg-[#0A1128] border border-[#111D4A]">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Focus</span>
              <div className="text-sm font-bold text-[#00F5D4] mt-0.5">AI &amp; Data Systems</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================== INTERACTIVE SKILL & STACK VISUALIZER ===================== */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{
          hidden: { opacity: 0, y: 25 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
              staggerChildren: 0.12,
              delayChildren: 0.05
            }
          }
        }}
        className="space-y-8"
      >
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }
          }}
        >
          <div className="font-mono text-xs text-[#00F5D4] uppercase tracking-wider mb-1">
            Technical Matrix
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Skill &amp; Stack Proficiency Visualizer
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Select a core engineering pillar to inspect live system coverage and applied production workflows.
          </p>
        </motion.div>

        {/* Pillar Selection Tabs with Staggered Entrance */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08
              }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          {SKILL_PILLARS.map((pillar, idx) => {
            const isSelected = activePillarIndex === idx;
            return (
              <motion.button
                key={pillar.pillar}
                onClick={() => setActivePillarIndex(idx)}
                variants={{
                  hidden: { opacity: 0, y: 16, scale: 0.98 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                  }
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                className={`p-4 rounded-xl text-left border transition-all duration-200 relative cursor-pointer ${
                  isSelected
                    ? 'bg-[#0A1128] border-[#00F5D4] shadow-[0_0_20px_rgba(0,245,212,0.15)]'
                    : 'bg-[#040814] border-[#111D4A] hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-mono text-[#00F5D4] font-semibold">{pillar.pillar}</div>
                <div className="text-sm font-bold text-white mt-1">{pillar.title}</div>
                <div className="text-xs text-slate-400 mt-1 line-clamp-2">{pillar.description}</div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Selected Pillar Detailed Visualizer */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
            }
          }}
          className="p-6 sm:p-8 rounded-2xl bg-[#0A1128] border border-[#111D4A] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_15px_45px_rgba(4,8,20,0.7)]"
        >
          {/* Left: Recharts Bar Visualization */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400 uppercase">Applied System Coverage</span>
              <span className="text-xs font-mono text-[#00F5D4]">{activePillar.title}</span>
            </div>

            <div className="w-full h-[270px] bg-[#040814]/60 p-3 rounded-xl border border-[#111D4A]">
              <ResponsiveContainer width="100%" height={245}>
                <BarChart
                  layout="vertical"
                  data={activePillar.skills}
                  margin={{ top: 8, right: 24, left: 8, bottom: 8 }}
                >
                  <XAxis
                    type="number"
                    domain={[0, 5]}
                    allowDecimals={false}
                    stroke="#64748B"
                    tick={{ fontSize: 10, fill: '#94A3B8', fontFamily: 'JetBrains Mono' }}
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    stroke="#64748B"
                    tick={{ fontSize: 11, fill: '#E2E8F0', fontFamily: 'JetBrains Mono' }}
                    width={140}
                    interval={0}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(17, 29, 74, 0.4)' }}
                    content={({ active, payload }) => {
                      if (!active || !payload || !payload.length) return null;
                      const item = payload[0].payload;
                      return (
                        <div className="p-2.5 rounded-lg bg-[#0A1128] border border-[#111D4A] shadow-xl font-mono text-xs space-y-1">
                          <div className="text-white font-semibold">{item.name}</div>
                          <div className="text-[#00F5D4] text-[11px]">{item.badge}</div>
                          <div className="text-slate-400 text-[10px]">
                            Applied Across: {item.appliedAcross}
                          </div>
                        </div>
                      );
                    }}
                  />
                  <Bar
                    dataKey="appliedCount"
                    radius={[0, 4, 4, 0]}
                    barSize={18}
                    isAnimationActive={true}
                    animationDuration={700}
                    animationEasing="ease-out"
                  >
                    {activePillar.skills.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={pillarColors[activePillarIndex % pillarColors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right: Detailed Skill Breakdown Cards with Staggered Framer Motion Reveal */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400 uppercase">Skill Breakdown</span>
              <span className="text-[11px] font-mono text-slate-500">Live Project Stack</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePillarIndex}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.05,
                      delayChildren: 0.05
                    }
                  }
                }}
                className="space-y-2.5"
              >
                {activePillar.skills.map((skill) => {
                  const badgeStyles =
                    skill.badge === 'Core Stack'
                      ? 'bg-[#00F5D4]/10 text-[#00F5D4] border-[#00F5D4]/30'
                      : skill.badge === 'Serverless'
                      ? 'bg-[#8B5CF6]/10 text-[#A78BFA] border-[#8B5CF6]/30'
                      : 'bg-[#3B82F6]/10 text-[#60A5FA] border-[#3B82F6]/30';

                  return (
                    <motion.div
                      key={skill.name}
                      variants={{
                        hidden: { opacity: 0, x: 14, scale: 0.98 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          scale: 1,
                          transition: {
                            duration: 0.35,
                            ease: [0.16, 1, 0.3, 1]
                          }
                        }
                      }}
                      className="p-3 rounded-xl bg-[#040814]/70 border border-[#111D4A] flex items-center justify-between gap-3 hover:border-[#00F5D4]/40 transition-colors group"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-white group-hover:text-[#00F5D4] transition-colors truncate">
                          {skill.name}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                          Applied Across: <span className="text-slate-200">{skill.appliedAcross}</span>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-lg border font-mono text-[10px] font-semibold whitespace-nowrap shrink-0 ${badgeStyles}`}
                      >
                        {skill.badge}
                      </span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

        </motion.div>
      </motion.section>

      {/* ===================== EXECUTION WORKFLOW TIMELINE ===================== */}
      <section className="space-y-8">
        <div>
          <div className="font-mono text-xs text-[#00F5D4] uppercase tracking-wider mb-1">
            Systematic Methodology
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Execution Workflow Pipeline
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            A battle-tested 4-step delivery pipeline ensuring zero technical debt and fast delivery.
          </p>
        </div>

        {/* 4 Steps Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORKFLOW_STEPS.map((wf, idx) => (
            <div
              key={wf.step}
              className="p-5 rounded-2xl bg-[#0A1128] border border-[#111D4A] hover:border-[#00F5D4]/40 transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xl font-extrabold text-[#00F5D4]">
                    {wf.step}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#111D4A] text-slate-300">
                    {wf.badge}
                  </span>
                </div>
                <h3 className="font-bold text-white text-base group-hover:text-[#00F5D4] transition-colors">
                  {wf.title}
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {wf.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#111D4A]/50 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Phase {idx + 1}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00F5D4]" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
