import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useDragControls, useMotionValue } from 'framer-motion';
import { ArrowDownRight, GripHorizontal, Lasso, MousePointer2 } from 'lucide-react';
import { AccentTheme, DraggableItemConfig } from '../types/portfolio';
import { INITIAL_DRAGGABLES } from '../data/portfolioData';
import { FloatingDraggableAsset } from './FloatingDraggableAsset';
import { useCMS } from '../context/CMSContext';
import { UI_COPY } from '../data/translations';

interface HeroSectionProps {
  activeTheme: AccentTheme;
  dragResetKey: number;
  customPositions: Record<string, { x: number; y: number }>;
}

type CornerHandle = 'nw' | 'ne' | 'sw' | 'se';

const ORBIT_PARAMS = [
  { rx: 22, ry: 18, dur: 6.2 },
  { rx: -24, ry: 16, dur: 5.8 },
  { rx: 18, ry: -22, dur: 6.6 },
  { rx: -20, ry: -18, dur: 5.4 },
  { rx: 16, ry: 20, dur: 6.0 },
  { rx: -18, ry: 22, dur: 6.8 },
];

const AsteriskSticker: React.FC = () => (
  <img
    src="/asterisk-17.png"
    alt=""
    draggable={false}
    className="h-12 w-12 select-none drop-shadow-[0_10px_18px_rgba(var(--accent-rgb),0.28)] transition-all duration-300"
    style={{ filter: 'var(--asterisk-filter)' }}
  />
);

const AsteriskBlurSticker: React.FC = () => (
  <img
    src="/asterisk-16.png"
    alt=""
    draggable={false}
    className="h-14 w-14 select-none opacity-90 transition-all duration-300"
    style={{ filter: 'var(--asterisk-filter)' }}
  />
);

const PhotoshopToolFlyout: React.FC = () => (
  <div className="w-44 rounded-xl border border-slate-800 bg-[#18181B] p-1.5 text-[11px] text-slate-200 shadow-2xl">
    <div className="flex items-center justify-between rounded-lg bg-white/10 px-2.5 py-1.5 font-medium text-white">
      <span className="flex items-center gap-2">
        <Lasso className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
        <span>Lasso Tool</span>
      </span>
      <span className="text-[10px] font-light text-slate-400">L</span>
    </div>
    <div className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-slate-400">
      <span>Polygonal Tool</span>
      <span className="text-[10px] font-light">L</span>
    </div>
    <div className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-slate-400">
      <span>Magnetic Tool</span>
      <span className="text-[10px] font-light">L</span>
    </div>
  </div>
);

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeTheme,
  dragResetKey,
  customPositions,
}) => {
  const { state, language } = useCMS();
  const profile = state.profile;
  const copy = UI_COPY[language].hero;
  const canvasRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxScale, setBoxScale] = useState(1);
  const [boxSize, setBoxSize] = useState({ width: 576, height: 203 });
  const [tipIndex, setTipIndex] = useState(0);
  const boxX = useMotionValue(0);
  const boxY = useMotionValue(0);
  const dragControls = useDragControls();
  const snapBackTimerRef = useRef<number | null>(null);

  const clearSnapBackTimer = () => {
    if (snapBackTimerRef.current !== null) {
      window.clearTimeout(snapBackTimerRef.current);
      snapBackTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearSnapBackTimer();
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTipIndex((prev) => (prev + 1) % copy.tips.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [copy.tips.length]);

  useEffect(() => {
    setBoxScale(1);
    clearSnapBackTimer();
    animate(boxX, 0, { type: 'spring', stiffness: 260, damping: 22 });
    animate(boxY, 0, { type: 'spring', stiffness: 260, damping: 22 });
  }, [boxX, boxY, dragResetKey]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.round(entry.contentRect.width);
        const h = Math.round(entry.contentRect.height);
        if (w > 0 && h > 0) {
          setBoxSize({
            width: Math.round(w * boxScale),
            height: Math.round(h * boxScale),
          });
        }
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [boxScale]);

  const handleResizeStart = (corner: CornerHandle, e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    const startScale = boxScale;
    const xSign = corner === 'ne' || corner === 'se' ? 1 : -1;
    const ySign = corner === 'sw' || corner === 'se' ? 1 : -1;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = (moveEvent.clientX - startX) * xSign;
      const dy = (moveEvent.clientY - startY) * ySign;
      const delta = (dx + dy) / 360;
      const nextScale = Math.min(1.32, Math.max(0.75, startScale + delta));
      setBoxScale(Number(nextScale.toFixed(3)));
    };

    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  const getOrbitPosition = (item: DraggableItemConfig) => {
    if (customPositions[item.id]) return customPositions[item.id];
    // Push default positions slightly wider so orbiting assets never cover headline text
    const xPush = item.defaultPos.x < 0 ? item.defaultPos.x - 75 : item.defaultPos.x + 75;
    const yPush = item.defaultPos.y < 0 ? item.defaultPos.y - 30 : item.defaultPos.y + 30;
    return { x: xPush, y: yPush };
  };

  return (
    <section
      id="hero"
      ref={canvasRef}
      className="relative flex min-h-[calc(100vh-68px)] flex-col items-center justify-center overflow-hidden px-4 pb-28 pt-14 sm:px-6"
    >
      {/* Top-Layer (z-30) Orbital Floating & Draggable Assets around outer perimeter */}
      <div className="pointer-events-none absolute inset-0 z-30 hidden items-center justify-center lg:flex">
        <FloatingDraggableAsset
          key={`ps-flyout-${dragResetKey}`}
          constraintsRef={canvasRef}
          baseX={-440}
          baseY={175}
          baseRotate={-6}
          orbitRadiusX={18}
          orbitRadiusY={14}
          floatDuration={6.4}
          className="absolute"
        >
          <PhotoshopToolFlyout />
        </FloatingDraggableAsset>

        {INITIAL_DRAGGABLES.map((item, idx) => {
          const pos = getOrbitPosition(item);
          const orbit = ORBIT_PARAMS[idx % ORBIT_PARAMS.length];
          return (
            <FloatingDraggableAsset
              key={`${item.id}-${dragResetKey}`}
              constraintsRef={canvasRef}
              baseX={pos.x}
              baseY={pos.y}
              orbitRadiusX={orbit.rx}
              orbitRadiusY={orbit.ry}
              floatDuration={orbit.dur}
              floatDelay={idx * 0.35}
              className="absolute"
            >
              {item.kind === 'badge' && (
                <div className="group flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur-md transition-colors hover:border-slate-300 dark:border-white/15 dark:bg-[#0D0E1A]/90 dark:text-slate-100">
                  <GripHorizontal className="h-3.5 w-3.5 text-slate-400 group-hover:text-slate-700" />
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <span>{item.label}</span>
                </div>
              )}
              {item.kind === 'star' && <AsteriskSticker />}
              {item.kind === 'pixel' && <AsteriskBlurSticker />}
            </FloatingDraggableAsset>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm dark:bg-emerald-500/10 dark:text-emerald-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>{copy.availability}</span>
        </motion.div>

        {/* Figma-style Color Swatch Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mb-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-[#0D0E1A]/90 dark:text-slate-200"
        >
          <span
            className="h-3.5 w-3.5 rounded-[4px] border border-slate-300 transition-colors duration-300"
            style={{ backgroundColor: activeTheme.hex }}
          />
          <span className="tracking-wider">{activeTheme.hex.replace('#', '')}</span>
          <span className="h-3.5 w-px bg-slate-200" />
          <span className="font-light text-slate-500">{Math.round(boxScale * 100)} %</span>
        </motion.div>

        {/* Draggable & Resizable Figma Interactive Bounding Box around Headline */}
        <motion.div
          drag
          dragControls={dragControls}
          dragListener={false}
          dragMomentum={false}
          dragElastic={0.18}
          whileDrag={{ scale: 1.02 }}
          onDragStart={() => {
            clearSnapBackTimer();
          }}
          onDragEnd={() => {
            clearSnapBackTimer();
            snapBackTimerRef.current = window.setTimeout(() => {
              animate(boxX, 0, { type: 'spring', stiffness: 240, damping: 20 });
              animate(boxY, 0, { type: 'spring', stiffness: 240, damping: 20 });
            }, 2200);
          }}
          style={{ x: boxX, y: boxY }}
          className="relative z-20 my-2 flex items-center justify-center"
        >
          <div
            className="relative flex items-center justify-center transition-transform duration-75"
            style={{ transform: `scale(${boxScale})` }}
          >
          <motion.div
            ref={boxRef}
            onPointerDown={(e) => dragControls.start(e)}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="relative mx-auto w-full max-w-[640px] cursor-grab border-2 bg-white/80 px-5 py-7 backdrop-blur-md touch-none active:cursor-grabbing dark:bg-[#0A0B14]/75 sm:px-10 sm:py-9"
            style={{
              borderColor: 'var(--accent)',
              boxShadow: '0 20px 50px rgba(var(--accent-rgb), 0.12)',
            }}
          >
            {/* 4 Interactive Corner Resize Handles */}
            <button
              type="button"
              onPointerDown={(e) => handleResizeStart('nw', e)}
              aria-label="Resize bounding box top-left"
              title="Tarik untuk memperbesar/memperkecil"
              className="absolute -left-2 -top-2 z-20 h-4 w-4 cursor-nwse-resize border-2 bg-white touch-none transition-transform hover:scale-125 dark:bg-[#05050A]"
              style={{ borderColor: 'var(--accent)' }}
            />
            <button
              type="button"
              onPointerDown={(e) => handleResizeStart('ne', e)}
              aria-label="Resize bounding box top-right"
              title="Tarik untuk memperbesar/memperkecil"
              className="absolute -right-2 -top-2 z-20 h-4 w-4 cursor-nesw-resize border-2 bg-white touch-none transition-transform hover:scale-125 dark:bg-[#05050A]"
              style={{ borderColor: 'var(--accent)' }}
            />
            <button
              type="button"
              onPointerDown={(e) => handleResizeStart('sw', e)}
              aria-label="Resize bounding box bottom-left"
              title="Tarik untuk memperbesar/memperkecil"
              className="absolute -bottom-2 -left-2 z-20 h-4 w-4 cursor-nesw-resize border-2 bg-white touch-none transition-transform hover:scale-125 dark:bg-[#05050A]"
              style={{ borderColor: 'var(--accent)' }}
            />
            <button
              type="button"
              onPointerDown={(e) => handleResizeStart('se', e)}
              aria-label="Resize bounding box bottom-right"
              title="Tarik untuk memperbesar/memperkecil"
              className="absolute -bottom-2 -right-2 z-20 h-4 w-4 cursor-nwse-resize border-2 bg-white touch-none transition-transform hover:scale-125 dark:bg-[#05050A]"
              style={{ borderColor: 'var(--accent)' }}
            />

            {/* Top Center Anchor Handle */}
            <span
              className="absolute -top-3.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />

            {/* Floating Collaborator Cursor Tag */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-2 -top-7 hidden items-center gap-1 sm:flex"
            >
              <MousePointer2
                className="h-4 w-4 -rotate-12 fill-current"
                style={{ color: 'var(--accent)' }}
              />
              <span
                className="rounded-md px-2 py-0.5 text-[11px] font-bold text-white shadow-md"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Creative
              </span>
            </motion.div>

            {/* Headline: Portfolio 2026 */}
            <h1 className="flex flex-col items-center justify-center gap-3 leading-none select-none">
              <span className="flex flex-wrap items-center justify-center gap-3 text-4xl tracking-tight text-[#060D14] dark:text-white sm:text-6xl">
                <span className="font-extrabold">{profile.headlineTitle}</span>
                <span className="relative inline-flex items-center">
                  <span
                    className="rounded-2xl px-4 py-1 text-3xl font-light tracking-tight text-white shadow-lg sm:text-5xl"
                    style={{
                      backgroundColor: 'var(--accent)',
                      boxShadow: '0 10px 28px rgba(var(--accent-rgb), 0.35)',
                    }}
                  >
                    {profile.headlineBadge}
                  </span>
                  <MousePointer2 className="absolute -bottom-3 -right-3 h-5 w-5 -rotate-12 fill-[#060D14] text-white drop-shadow-sm" />
                </span>
              </span>

              <span className="mt-1 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 sm:text-sm sm:tracking-[0.22em]">
                <img
                  src="/asterisk-17.png"
                  alt=""
                  className="h-4 w-4 transition-all duration-300"
                  style={{ filter: 'var(--asterisk-filter)' }}
                />
                <span>{copy.tagline}</span>
              </span>
            </h1>

            {/* Dimension Badge at Bottom */}
            <div
              className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white shadow-md"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {boxSize.width} × {boxSize.height}
            </div>
          </motion.div>
          </div>
        </motion.div>

        {/* Sub-headline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-10 flex max-w-2xl flex-col items-center gap-1.5"
        >
          <p className="text-lg font-bold text-[#060D14] dark:text-white sm:text-xl">
            {profile.fullName}
          </p>
          <p className="text-sm font-normal text-slate-500 dark:text-slate-400 sm:text-base">
            {copy.role}
          </p>
        </motion.div>

        {/* Mobile/Tablet Floating & Draggable Pills Row */}
        <div className="relative z-30 mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:hidden">
          {INITIAL_DRAGGABLES.filter((d) => d.kind === 'badge').map((badge, idx) => (
            <FloatingDraggableAsset
              key={`${badge.id}-mobile-${dragResetKey}`}
              constraintsRef={canvasRef}
              orbitRadiusX={4}
              orbitRadiusY={4}
              floatDuration={3.2 + idx * 0.3}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                {badge.label}
              </span>
            </FloatingDraggableAsset>
          ))}
        </div>

        {/* Hero CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#experience"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
            style={{
              backgroundColor: 'var(--accent)',
              boxShadow: '0 10px 26px rgba(var(--accent-rgb), 0.32)',
            }}
          >
            <span>{copy.viewProjects}</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white/30 dark:hover:bg-white/10"
          >
            {copy.aboutMe}
          </a>
        </motion.div>

        <div className="mt-5 flex min-h-[24px] items-center justify-center overflow-hidden px-2">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${language}-${tipIndex}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="text-center text-xs font-light text-slate-500 dark:text-slate-400"
            >
              {copy.tips[tipIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
