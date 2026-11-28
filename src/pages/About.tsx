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
        {/* Left Column: Portrait & Live Telemetry Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-square max-w-md mx-auto rounded-3xl overflow-hidden border border-[#111D4A] shadow-[0_20px_50px_rgba(4,8,20,0.8)] group">
            <img
              src="/src/assets/images/hero_developer_portrait_1794463256351.jpg"
              alt={PORTFOLIO_OWNER.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#040814] via-transparent to-transparent opacity-80" />

            {/* Float badge */}
            <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-[#0A1128]/90 backdrop-blur-md border border-[#111D4A] flex items-center justify-between">
              <div>
                <div className="text-xs font-mono text-[#00F5D4] font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse" />
                  <span>{PORTFOLIO_OWNER.status}</span>
                </div>
                <div className="text-xs text-slate-300 mt-0.5">{PORTFOLIO_OWNER.location}</div>
              </div>
              <div className="text-right font-mono">
                <div className="text-xs text-slate-400">Experience</div>
                <div className="text-sm font-bold text-white">{PORTFOLIO_OWNER.experienceYears}</div>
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
            <span>ANALYTICAL PROFILE & CORE PHILOSOPHY</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug">
            Bridging Data Analytics, AI Engineering, and High-Speed Web Interfaces
          </h1>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            <p>
              I am an AI, Data Science & Intelligent Web Systems Builder. Most technical products suffer from a critical chasm: powerful machine learning pipelines and complex SQL datasets are often trapped behind clunky, sluggish interfaces that obscure value.
            </p>
            <p>
              My practice is built on closing that gap. By combining the mathematical rigor of <strong className="text-white">Data Analytics & ML modeling</strong> with <strong className="text-[#00F5D4]">modern React 19 / TypeScript</strong> architectures, I deliver freelance systems that don't just compute correctly—they present insights with sub-second latency and visual elegance.
            </p>
            <p>
              Whether engineering prompt chains that calibrate AI cadence to achieve &lt;10% detection, or composing multi-axis Recharts dashboards for real-time MRR analytics, I focus exclusively on production-grade deliverables that founders and teams can rely on from day one.
            </p>
          </div>

          {/* Core Strengths Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-[#0A1128] border border-[#111D4A]">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Speed</span>
              <div className="text-sm font-bold text-white mt-0.5">Sub-85ms Render</div>
            </div>
            <div className="p-3 rounded-xl bg-[#0A1128] border border-[#111D4A]">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Integrity</span>
              <div className="text-sm font-bold text-white mt-0.5">Strict TypeScript</div>
            </div>
            <div className="p-3 rounded-xl bg-[#0A1128] border border-[#111D4A]">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Delivery</span>
              <div className="text-sm font-bold text-[#00F5D4] mt-0.5">&lt; 7-Day Sprint</div>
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
            Skill & Stack Proficiency Visualizer
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Select a core engineering pillar to inspect proficiency distributions and domain expertise.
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
              <span className="text-xs font-mono text-slate-400 uppercase">Proficiency Index</span>
              <span className="text-xs font-mono text-[#00F5D4]">{activePillar.title}</span>
            </div>

            <div className="w-full h-[260px] bg-[#040814]/60 p-3 rounded-xl border border-[#111D4A]">
              <ResponsiveContainer width="100%" height={235}>
                <BarChart
                  layout="vertical"
                  data={activePillar.skills}
                  margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                >
                  <XAxis type="number" domain={[0, 100]} stroke="#64748B" tick={{ fontSize: 10, fill: '#94A3B8' }} />
                  <YAxis
                    dataKey="name"
                    type="category"
                    stroke="#64748B"
                    tick={{ fontSize: 10, fill: '#E2E8F0', width: 90 }}
                    width={90}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0A1128',
                      borderColor: '#111D4A',
                      color: '#FFF',
                      fontSize: '12px',
                      fontFamily: 'JetBrains Mono'
                    }}
                  />
                  <Bar
                    dataKey="level"
                    radius={[0, 4, 4, 0]}
                    isAnimationActive={true}
                    animationDuration={700}
                    animationEasing="ease-out"
                  >
                    {activePillar.skills.map((entry, index) => (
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
              <span className="text-[11px] font-mono text-slate-500">6 Verified Invariants</span>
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
                {activePillar.skills.map((skill, i) => (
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
                    className="p-3 rounded-xl bg-[#040814]/70 border border-[#111D4A] flex items-center justify-between hover:border-[#00F5D4]/40 transition-colors group"
                  >
                    <div>
                      <div className="text-xs font-semibold text-white group-hover:text-[#00F5D4] transition-colors">
                        {skill.name}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">
                        Domain: <span className="text-[#3B82F6]">{skill.category}</span> · Tenure: {skill.experience}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-xs font-bold text-[#00F5D4] tabular-nums">
                        {skill.level}%
                      </span>
                      <div className="w-20 bg-[#111D4A] h-1.5 rounded-full overflow-hidden mt-1">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: pillarColors[activePillarIndex % pillarColors.length] }}
                          initial={{ width: '0%' }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{
                            duration: 0.75,
                            delay: 0.1 + i * 0.06,
                            ease: [0.16, 1, 0.3, 1]
                          }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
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
