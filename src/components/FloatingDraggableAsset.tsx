import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

interface FloatingDraggableAssetProps {
  children: React.ReactNode;
  constraintsRef: React.RefObject<HTMLElement | null>;
  baseX?: number;
  baseY?: number;
  baseRotate?: number;
  orbitRadiusX?: number;
  orbitRadiusY?: number;
  floatDistance?: number;
  floatDuration?: number;
  floatDelay?: number;
  returnDelayMs?: number;
  className?: string;
}

export const FloatingDraggableAsset: React.FC<FloatingDraggableAssetProps> = ({
  children,
  constraintsRef,
  baseX = 0,
  baseY = 0,
  baseRotate = 0,
  orbitRadiusX = 14,
  orbitRadiusY = 12,
  floatDistance = 8,
  floatDuration = 5.5,
  floatDelay = 0,
  returnDelayMs = 2200,
  className = '',
}) => {
  const controls = useAnimation();
  const timerRef = useRef<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const rx = orbitRadiusX;
  const ry = orbitRadiusY || floatDistance;

  const startOrbit = () => {
    controls.start({
      x: [baseX, baseX + rx, baseX, baseX - rx, baseX],
      y: [baseY - ry, baseY, baseY + ry, baseY, baseY - ry],
      rotate: [baseRotate, baseRotate + 4, baseRotate, baseRotate - 4, baseRotate],
      transition: {
        x: { duration: floatDuration, repeat: Infinity, ease: 'easeInOut', delay: floatDelay },
        y: { duration: floatDuration, repeat: Infinity, ease: 'easeInOut', delay: floatDelay },
        rotate: {
          duration: floatDuration * 1.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: floatDelay,
        },
      },
    });
  };

  useEffect(() => {
    startOrbit();
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseX, baseY, baseRotate, rx, ry]);

  const handleDragStart = () => {
    setIsDragging(true);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    controls.stop();
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      controls
        .start({
          x: baseX,
          y: baseY - ry,
          rotate: baseRotate,
          transition: { type: 'spring', stiffness: 150, damping: 18 },
        })
        .then(() => {
          startOrbit();
        });
    }, returnDelayMs);
  };

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.16}
      dragMomentum={false}
      initial={{ x: baseX, y: baseY - ry, rotate: baseRotate, opacity: 0, scale: 0.9 }}
      animate={controls}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.09 }}
      whileDrag={{ scale: 1.14, rotate: 0, zIndex: 50 }}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`pointer-events-auto cursor-grab touch-none select-none active:cursor-grabbing ${
        isDragging ? 'z-50' : 'z-30'
      } ${className}`}
    >
      {children}
    </motion.div>
  );
};
