import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Grid3X3, GripVertical, MousePointer, Sparkles } from 'lucide-react';
import { ACCENT_THEMES } from '../data/portfolioData';
import { AccentKey } from '../types/portfolio';

interface FloatingToolbarProps {
  activeThemeKey: AccentKey;
  onSelectTheme: (key: AccentKey) => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  onShuffleDraggables: () => void;
}

export const FloatingToolbar: React.FC<FloatingToolbarProps> = ({
  activeThemeKey,
  onSelectTheme,
  showGrid,
  onToggleGrid,
  onShuffleDraggables,
}) => {
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
      <motion.div
        layout
        drag
        dragMomentum={false}
        dragElastic={0.12}
        whileDrag={{ scale: 1.03 }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ layout: { type: 'spring', stiffness: 420, damping: 30 }, duration: 0.45 }}
        className="pointer-events-auto cursor-grab active:cursor-grabbing"
      >
        <motion.div
          layout
          role="toolbar"
          aria-label="Design Canvas Controls"
          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
          className="flex max-w-[calc(100vw-1rem)] items-center overflow-hidden rounded-2xl border border-slate-800 bg-[#18181B]/95 px-2 py-1.5 shadow-[0_14px_40px_rgba(15,23,42,0.28)] backdrop-blur-xl sm:px-3 sm:py-2"
        >
          {/* Left Dots Button: Click to Fold/Unfold Left, or Drag Toolbar */}
          <button
            type="button"
            onClick={() => setIsMinimized((prev) => !prev)}
            title={isMinimized ? 'Buka toolbar' : 'Lipat toolbar ke kiri'}
            aria-label={isMinimized ? 'Buka toolbar' : 'Lipat toolbar ke kiri'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <GripVertical className="h-4 w-4" />
          </button>

          {/* Compact Indicator Dot when Minimized */}
          <AnimatePresence initial={false} mode="popLayout">
            {isMinimized ? (
              <motion.button
                key="minimized-pill"
                type="button"
                onClick={() => setIsMinimized(false)}
                initial={{ opacity: 0, scale: 0.6, x: -12 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.6, x: -12 }}
                transition={{ type: 'spring', stiffness: 460, damping: 28 }}
                title="Klik untuk membuka toolbar"
                className="ml-1 flex h-8 items-center gap-2 rounded-xl bg-white/10 px-2.5 text-xs font-semibold text-white hover:bg-white/15"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </motion.button>
            ) : (
              <motion.div
                key="expanded-controls"
                initial={{ opacity: 0, scaleX: 0.2, x: -24 }}
                animate={{ opacity: 1, scaleX: 1, x: 0 }}
                exit={{ opacity: 0, scaleX: 0.15, x: -24 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                style={{ transformOrigin: 'left center' }}
                className="ml-1 flex items-center gap-2 sm:gap-3"
              >
                {/* Select Tool Indicator */}
                <div
                  className="hidden items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-2 text-xs font-medium text-white sm:flex"
                  title="Move / Drag Elements"
                >
                  <MousePointer className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span>Move</span>
                </div>

                <span className="hidden h-5 w-px bg-white/10 sm:block" />

                {/* Live Accent Color Switcher */}
                <div
                  className="flex items-center gap-1.5"
                  aria-label="Theme Accent Switcher"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  {ACCENT_THEMES.map((theme) => {
                    const isActive = theme.key === activeThemeKey;
                    return (
                      <button
                        key={theme.key}
                        type="button"
                        onClick={() => onSelectTheme(theme.key)}
                        aria-label={`Ubah warna tema ke ${theme.label}`}
                        title={`${theme.label} (${theme.hex})`}
                        className={`relative flex h-8 w-8 items-center justify-center rounded-xl transition-transform hover:scale-105 ${
                          isActive
                            ? 'ring-2 ring-white ring-offset-2 ring-offset-[#18181B]'
                            : 'opacity-80 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: theme.hex }}
                      />
                    );
                  })}
                </div>

                <span className="h-5 w-px bg-white/10" />

                {/* Grid Lines Toggle */}
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={onToggleGrid}
                  aria-pressed={showGrid}
                  aria-label="Toggle background grid lines"
                  title={showGrid ? 'Matikan Grid Lines' : 'Nyalakan Grid Lines'}
                  style={
                    showGrid
                      ? {
                          backgroundColor: 'var(--accent)',
                          boxShadow: '0 4px 14px rgba(var(--accent-rgb), 0.35)',
                        }
                      : undefined
                  }
                  className={`flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-all duration-200 ${
                    showGrid
                      ? 'text-white ring-1 ring-white/30'
                      : 'bg-white/[0.04] text-slate-400 hover:bg-white/[0.1] hover:text-white'
                  }`}
                >
                  <Grid3X3 className="h-4 w-4" />
                  <span className="hidden sm:inline">Grid</span>
                </button>

                {/* Shuffle / Reset Elements Button */}
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={onShuffleDraggables}
                  aria-label="Reset atau acak posisi elemen dekoratif"
                  title="Reset / Shuffle Elemen"
                  className="flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold text-white transition-transform hover:scale-[1.03] active:scale-[0.97]"
                  style={{
                    backgroundColor: 'var(--accent)',
                    boxShadow: '0 4px 16px rgba(var(--accent-rgb), 0.35)',
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Shuffle</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
};
