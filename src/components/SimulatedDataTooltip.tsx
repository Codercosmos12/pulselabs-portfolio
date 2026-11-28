import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Info, Sparkles } from 'lucide-react';

interface SimulatedDataTooltipProps {
  label?: string;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

export const SimulatedDataTooltip: React.FC<SimulatedDataTooltipProps> = ({
  label = "(Demo Data)",
  className = "",
  align = 'center'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close tooltip when clicking outside (crucial for mobile tap experience)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  const alignmentClasses = {
    left: 'left-0 translate-x-0',
    center: 'left-1/2 -translate-x-1/2',
    right: 'right-0 translate-x-0'
  }[align];

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center ${className}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Trigger Button with Amber / Cyan Glow */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        aria-label="Simulated demo data disclaimer"
        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 hover:text-amber-300 transition-colors cursor-pointer group focus:outline-none focus:ring-1 focus:ring-amber-400"
      >
        <AlertCircle className="w-3 h-3 text-amber-400 group-hover:scale-110 transition-transform shrink-0" />
        <span className="text-[10px] font-mono tracking-tight font-medium select-none">
          {label}
        </span>
      </button>

      {/* Sleek Dark-Navy Glassmorphic Tooltip */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={`absolute bottom-full mb-2.5 ${alignmentClasses} w-64 sm:w-72 p-3.5 rounded-xl bg-[#0A1128]/95 backdrop-blur-xl border border-amber-500/40 shadow-[0_12px_40px_rgba(4,8,20,0.95),0_0_15px_rgba(245,158,11,0.2)] text-left z-50 pointer-events-auto`}
          >
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />

            {/* Tooltip Header */}
            <div className="flex items-center gap-1.5 mb-1.5 pb-1 border-b border-[#111D4A]">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="text-[11px] font-mono uppercase font-semibold text-amber-300 tracking-wider">
                Simulated Metric Notice
              </span>
            </div>

            {/* Tooltip Content */}
            <p className="text-xs text-slate-200 leading-relaxed font-sans">
              Simulated demo metrics for portfolio showcase purposes — not real commercial revenue.
            </p>

            {/* Small Monospace Clarification */}
            <div className="mt-2 text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span>SANDBOX ENVIRONMENT</span>
              <span className="text-[#00F5D4]">ACTIVE SIMULATION</span>
            </div>

            {/* Downward Arrow Caret */}
            <div
              className={`absolute top-full ${
                align === 'left' ? 'left-4' : align === 'right' ? 'right-4' : 'left-1/2 -translate-x-1/2'
              } w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-amber-500/40`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
