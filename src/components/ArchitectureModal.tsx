import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, Activity, Cpu, CheckCircle2, ExternalLink, ArrowRight } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { SimulatedDataTooltip } from './SimulatedDataTooltip';

interface ArchitectureModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#040814]/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 28, stiffness: 350 }}
          className="relative w-full max-w-3xl my-8 bg-[#0A1128] border border-[#111D4A] rounded-2xl shadow-[0_20px_60px_rgba(4,8,20,0.9)] overflow-hidden z-10"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#111D4A] bg-[#040814]/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#111D4A]/60 border border-[#00F5D4]/20 text-[#00F5D4]">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#00F5D4] uppercase tracking-wider">Architecture Blueprint</span>
                  <span className="text-slate-500">·</span>
                  <span className="text-xs text-slate-400">{project.category}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-100">{project.title} — Technical Deep Dive</h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#111D4A] transition-colors focus:outline-none"
              aria-label="Close architecture modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
            {/* Live Metrics Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.metrics.map((metric, i) => (
                <div key={i} className="p-3 rounded-xl bg-[#040814]/70 border border-[#111D4A] relative">
                  <div className="text-[10px] font-mono text-slate-400 truncate">{metric.label}</div>
                  <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                    <span className="text-sm sm:text-base font-bold text-white font-mono tabular-nums">{metric.value}</span>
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

            {/* System Overview */}
            <div>
              <h4 className="text-xs font-mono uppercase text-slate-400 mb-2 tracking-wider">01. Architectural Objective</h4>
              <p className="text-sm text-slate-300 leading-relaxed bg-[#040814]/40 p-4 rounded-xl border border-[#111D4A]/70">
                {project.architecture.overview}
              </p>
            </div>

            {/* Visual Pipeline Flow */}
            <div>
              <h4 className="text-xs font-mono uppercase text-slate-400 mb-3 tracking-wider flex items-center justify-between">
                <span>02. System Pipeline Stages</span>
                <span className="text-[#00F5D4] text-[11px] lowercase font-normal">{project.architecture.diagramTitle}</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {project.architecture.flowSteps.map((flow, index) => (
                  <div
                    key={index}
                    className="p-3.5 rounded-xl bg-[#040814]/60 border border-[#111D4A] hover:border-[#00F5D4]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#111D4A] text-[#00F5D4] font-bold">
                        {flow.step}
                      </span>
                      <span className="text-xs font-semibold text-slate-200">{flow.title}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-snug">{flow.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Pipeline Specs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#040814]/50 border border-[#111D4A]">
                <h5 className="text-xs font-mono uppercase text-slate-400 mb-2.5 flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-[#3B82F6]" />
                  <span>Pipeline Execution Spec</span>
                </h5>
                <ul className="space-y-2">
                  {project.architecture.pipeline.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <ArrowRight className="w-3 h-3 text-[#00F5D4] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#040814]/50 border border-[#111D4A]">
                <h5 className="text-xs font-mono uppercase text-slate-400 mb-2.5 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span>Engineering Invariants & Performance</span>
                </h5>
                <ul className="space-y-2">
                  {project.architecture.performanceHighlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3 h-3 text-[#8B5CF6] mt-0.5 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="pt-2 border-t border-[#111D4A] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-400">Stack:</span>
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#111D4A]/70 text-[#00F5D4] border border-[#00F5D4]/20"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-medium rounded-lg bg-[#00F5D4] text-[#040814] hover:bg-[#00F5D4]/90 transition-colors shadow-[0_0_15px_rgba(0,245,212,0.3)]"
                >
                  <span>Launch Live System</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
