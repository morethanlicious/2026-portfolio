import React, { useEffect, useRef, useState } from 'react';
import { Move3d, RotateCw } from 'lucide-react';

interface InteractiveIDCard3DProps {
  portraitUrl: string;
  fullName: string;
  role: string;
  flipHint: string;
}

export const InteractiveIDCard3D: React.FC<InteractiveIDCard3DProps> = ({
  portraitUrl,
  fullName,
  flipHint,
}) => {
  const [imgError, setImgError] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const assemblyRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef({
    swingX: 0,
    swingY: 0,
    vSwingX: 0,
    vSwingY: 0,
    orbitX: -3,
    orbitY: 10,
    vOrbitX: 0,
    vOrbitY: 0,
    flipTarget: 0,
    flipCurrent: 0,
    isDragging: false,
    lastClientX: 0,
    lastClientY: 0,
    moved: 0,
    time: 0,
  });

  useEffect(() => {
    stateRef.current.flipTarget = isFlipped ? 180 : 0;
  }, [isFlipped]);

  useEffect(() => {
    let rafId: number;

    const tick = () => {
      const s = stateRef.current;
      s.time += 0.025;

      if (!s.isDragging) {
        const idleY = Math.sin(s.time * 0.9) * 8;
        const idleX = Math.cos(s.time * 0.7) * 4;

        s.vSwingX = (s.vSwingX + (idleX - s.swingX) * 0.06) * 0.88;
        s.vSwingY = (s.vSwingY + (idleY - s.swingY) * 0.06) * 0.88;
        s.swingX += s.vSwingX;
        s.swingY += s.vSwingY;

        s.vOrbitX = (s.vOrbitX + (-3 - s.orbitX) * 0.04) * 0.86;
        s.vOrbitY = (s.vOrbitY + (idleY * 0.5 - s.orbitY) * 0.03) * 0.88;
        s.orbitX += s.vOrbitX;
        s.orbitY += s.vOrbitY;
      }

      s.flipCurrent += (s.flipTarget - s.flipCurrent) * 0.12;

      const totalRotX = Math.max(-42, Math.min(42, s.orbitX + s.swingX * 0.6));
      const totalRotY = s.orbitY + s.flipCurrent;
      const totalRotZ = Math.max(-22, Math.min(22, -s.swingY * 0.55));

      if (assemblyRef.current) {
        assemblyRef.current.style.transform = `rotateX(${totalRotX}deg) rotateY(${totalRotY}deg) rotateZ(${totalRotZ}deg)`;
      }

      if (glareRef.current) {
        const gx = 50 + Math.sin((totalRotY * Math.PI) / 180) * 40;
        const gy = 50 - Math.sin((totalRotX * Math.PI) / 180) * 40;
        glareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.1) 45%, transparent 72%)`;
      }

      if (shadowRef.current) {
        const sx = -totalRotZ * 1.4;
        const scaleX = 0.85 + Math.abs(Math.cos((totalRotY * Math.PI) / 180)) * 0.25;
        shadowRef.current.style.transform = `translate3d(${sx}px, 0, 0) scaleX(${scaleX})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    const s = stateRef.current;
    s.isDragging = true;
    s.lastClientX = e.clientX;
    s.lastClientY = e.clientY;
    s.moved = 0;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - s.lastClientX;
      const dy = ev.clientY - s.lastClientY;
      s.lastClientX = ev.clientX;
      s.lastClientY = ev.clientY;
      s.moved += Math.hypot(dx, dy);

      s.vOrbitY = dx * 0.75;
      s.vOrbitX = -dy * 0.55;
      s.orbitY += s.vOrbitY;
      s.orbitX = Math.max(-40, Math.min(40, s.orbitX + s.vOrbitX));

      s.vSwingY = dx * 0.5;
      s.vSwingX = dy * 0.35;
      s.swingY = Math.max(-36, Math.min(36, s.swingY + s.vSwingY));
      s.swingX = Math.max(-24, Math.min(24, s.swingX + s.vSwingX));
    };

    const onUp = () => {
      s.isDragging = false;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (s.moved < 6) {
        setIsFlipped((prev) => !prev);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* 3D Interactive Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        className="relative flex h-[470px] w-full max-w-[310px] cursor-grab flex-col items-center justify-center select-none touch-none active:cursor-grabbing sm:h-[630px] sm:max-w-[440px]"
        style={{ perspective: '1200px' }}
      >
        {/* Unified 3D Assembly */}
        <div
          ref={assemblyRef}
          className="relative h-[440px] w-[290px] sm:h-[600px] sm:w-[415px]"
          style={{ transformStyle: 'preserve-3d', transformOrigin: '50% 8%' }}
        >
          {/* Realistic 5px PVC Card & Lanyard Thickness Slices */}
          {[-1.5, -0.5, 0.5, 1.5].map((z) => (
            <img
              key={z}
              src="/idcard-lanyard.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain"
              style={{
                transform: `translateZ(${z}px)`,
                filter: 'var(--asterisk-filter) brightness(0.88)',
              }}
            />
          ))}

          {/* FRONT FACE (flush at +2.5px Z) */}
          <div
            style={{
              transform: 'translateZ(2.5px)',
              backfaceVisibility: 'hidden',
            }}
            className="absolute inset-0"
          >
            <img
              src="/idcard-lanyard.png"
              alt="ID Card & Lanyard"
              draggable={false}
              className="pointer-events-none h-full w-full object-contain drop-shadow-[0_22px_36px_rgba(6,13,20,0.22)]"
              style={{ filter: 'var(--asterisk-filter)' }}
            />

            {/* Flush Content Overlay printed directly on the White PVC Card */}
            <div className="absolute inset-x-[24%] bottom-[12%] top-[36.5%] flex flex-col justify-between overflow-hidden rounded-lg p-2.5 text-[#060D14]">
              <div
                ref={glareRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 mix-blend-soft-light"
              />

              {/* Card Header */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-tight text-[#060D14] sm:text-sm">
                  rangga<span style={{ color: 'var(--accent)' }}>.</span>
                </span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  CREATIVE 2026
                </span>
              </div>

              {/* Portrait Window */}
              <div
                className="relative z-10 mx-auto my-1.5 flex w-full flex-1 items-end justify-center overflow-hidden rounded-xl border border-slate-200/90 pt-1 shadow-inner"
                style={{
                  background:
                    'linear-gradient(155deg, var(--accent-soft) 0%, rgba(var(--accent-rgb), 0.2) 100%)',
                }}
              >
                {!imgError ? (
                  <img
                    src={portraitUrl}
                    alt={fullName}
                    draggable={false}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top drop-shadow-[0_8px_12px_rgba(6,13,20,0.2)]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xl font-extrabold text-[#060D14]">
                    RSG
                  </div>
                )}
              </div>

              {/* Bottom Nameplate */}
              <div className="relative z-10 flex items-center justify-between gap-1.5 border-t border-slate-200/80 pt-1.5 sm:gap-2 sm:pt-2">
                <div className="min-w-0 flex-1">
                  <div className="text-[7.5px] font-extrabold uppercase leading-tight tracking-tight text-[#060D14] sm:text-[9px]">
                    {fullName}
                  </div>
                  <div
                    className="mt-0.5 text-[7.5px] font-bold sm:text-[9px]"
                    style={{ color: 'var(--accent)' }}
                  >
                    Media &amp; Creative
                  </div>
                </div>
                <div className="grid shrink-0 grid-cols-3 gap-0.5 rounded border border-slate-200 bg-white p-1">
                  <span className="h-1 w-1 bg-slate-900" />
                  <span className="h-1 w-1 bg-transparent" />
                  <span className="h-1 w-1 bg-slate-900" />
                  <span className="h-1 w-1 bg-transparent" />
                  <span className="h-1 w-1 bg-slate-900" />
                  <span className="h-1 w-1 bg-transparent" />
                  <span className="h-1 w-1 bg-slate-900" />
                  <span className="h-1 w-1 bg-slate-900" />
                  <span className="h-1 w-1 bg-slate-900" />
                </div>
              </div>
            </div>
          </div>

          {/* BACK FACE (flush at -2.5px Z, rotated 180deg) */}
          <div
            style={{
              transform: 'translateZ(-2.5px) rotateY(180deg)',
              backfaceVisibility: 'hidden',
            }}
            className="absolute inset-0"
          >
            <img
              src="/idcard-lanyard.png"
              alt="ID Card Back"
              draggable={false}
              className="pointer-events-none h-full w-full object-contain drop-shadow-[0_22px_36px_rgba(6,13,20,0.22)]"
              style={{ filter: 'var(--asterisk-filter)' }}
            />

            <div className="absolute inset-x-[25%] bottom-[12.5%] top-[36.5%] flex flex-col justify-between overflow-hidden rounded-lg p-3.5 text-[#060D14]">
              <div>
                <div className="-mx-3 mb-3 h-6 bg-[#060D14]" />
                <div className="space-y-2 text-left">
                  <div className="rounded-lg border border-slate-200 bg-white/90 p-2">
                    <div
                      className="text-[8px] font-bold uppercase tracking-wider"
                      style={{ color: 'var(--accent)' }}
                    >
                      Specialties
                    </div>
                    <div className="mt-0.5 text-[9px] font-semibold text-slate-800">
                      Graphic Design • Web Dev • Photography • Social Media
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white/90 p-2">
                    <div
                      className="text-[8px] font-bold uppercase tracking-wider"
                      style={{ color: 'var(--accent)' }}
                    >
                      Education
                    </div>
                    <div className="mt-0.5 text-[9px] font-semibold text-slate-800">
                      Jakarta Global University, Informatics Engineering
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 pt-1.5 text-[8px] font-bold text-slate-500">
                <span>ID #RSG-2026</span>
                <span style={{ color: 'var(--accent)' }}>VERIFIED</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic 3D Floor Shadow */}
        <div
          ref={shadowRef}
          aria-hidden="true"
          className="pointer-events-none mt-1 h-3.5 w-40 rounded-full bg-slate-950/20 blur-md dark:bg-black/50"
        />
      </div>

      {/* Interactive Hint + Quick Flip Button */}
      <div className="mt-1 flex items-center gap-3">
        <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
          <Move3d className="h-3.5 w-3.5" />
          <span>{flipHint}</span>
        </span>
        <button
          type="button"
          onClick={() => setIsFlipped((prev) => !prev)}
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-white/10 dark:text-slate-200"
        >
          <RotateCw className="h-3 w-3" />
          <span>Flip</span>
        </button>
      </div>
    </div>
  );
};
