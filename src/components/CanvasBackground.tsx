import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCMS } from '../context/CMSContext';

interface CanvasBackgroundProps {
  showGrid: boolean;
}

export const CanvasBackground: React.FC<CanvasBackgroundProps> = ({ showGrid }) => {
  const { state } = useCMS();
  const isDark = state.theme.isDarkMode;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: 'var(--canvas-bg, #FAFAFC)' }}
    >
      {/* Tilted/architectural grid lines */}
      <AnimatePresence>
        {showGrid && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute -inset-24 -rotate-12"
            style={{
              backgroundImage: isDark
                ? 'linear-gradient(to right, rgba(255, 255, 255, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.14) 1px, transparent 1px)'
                : 'linear-gradient(to right, rgba(15, 23, 42, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.045) 1px, transparent 1px)',
              backgroundSize: '76px 76px',
            }}
          />
        )}
      </AnimatePresence>

      {/* Soft accent corner blurs */}
      <div
        className="absolute -left-24 bottom-[-120px] h-[420px] w-[420px] rounded-full opacity-55 blur-[110px] transition-colors duration-500"
        style={{
          background:
            'radial-gradient(circle, rgba(var(--accent-rgb), 0.55) 0%, rgba(var(--accent-rgb), 0.15) 55%, transparent 78%)',
        }}
      />

      {isDark && (
        <div
          className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-40 blur-[120px] transition-colors duration-500"
          style={{
            background:
              'radial-gradient(circle, rgba(var(--accent-rgb), 0.45) 0%, rgba(30, 27, 75, 0.35) 55%, transparent 78%)',
          }}
        />
      )}
    </div>
  );
};
