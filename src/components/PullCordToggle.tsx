import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'motion/react';
import { PULL_CORD_TRIGGER_PX, shouldTriggerCordToggle, ThemeMode } from '../utils/siteConfig';

interface PullCordToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function PullCordToggle({ theme, onToggle }: PullCordToggleProps) {
  const [isDragging, setIsDragging] = useState(false);

  const startYRef = useRef<number | null>(null);
  const hasDraggedRef = useRef(false);
  const triggeredInDragRef = useRef(false);
  const swayTimerRef = useRef<number | null>(null);
  const clickPullTimerRef = useRef<number | null>(null);

  const pullY = useSpring(0, {
    stiffness: 420,
    damping: 20,
    mass: 0.72,
  });

  const swayRotate = useSpring(0, {
    stiffness: 180,
    damping: 9,
    mass: 0.9,
  });

  const nudgePendulum = useCallback(
    (initialAngle = 6.5) => {
      swayRotate.set(initialAngle);
      if (swayTimerRef.current !== null) {
        window.clearTimeout(swayTimerRef.current);
      }
      swayTimerRef.current = window.setTimeout(() => {
        swayRotate.set(0);
        swayTimerRef.current = null;
      }, 90);
    },
    [swayRotate]
  );

  useEffect(() => {
    return () => {
      if (swayTimerRef.current !== null) {
        window.clearTimeout(swayTimerRef.current);
      }
      if (clickPullTimerRef.current !== null) {
        window.clearTimeout(clickPullTimerRef.current);
      }
    };
  }, []);

  const triggerClickPull = useCallback(() => {
    pullY.set(40);
    if (clickPullTimerRef.current !== null) {
      window.clearTimeout(clickPullTimerRef.current);
    }
    clickPullTimerRef.current = window.setTimeout(() => {
      onToggle();
      pullY.set(0);
      nudgePendulum(7.5);
      clickPullTimerRef.current = null;
    }, 125);
  }, [nudgePendulum, onToggle, pullY]);

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (startYRef.current === null) return;
      const deltaY = Math.max(0, event.clientY - startYRef.current);
      if (deltaY > 6) {
        hasDraggedRef.current = true;
      }
      const clamped =
        deltaY <= 48 ? deltaY : 48 + Math.min(28, (deltaY - 48) * 0.35);
      pullY.set(clamped);

      if (!triggeredInDragRef.current && shouldTriggerCordToggle(clamped, PULL_CORD_TRIGGER_PX)) {
        triggeredInDragRef.current = true;
        onToggle();
      }
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      startYRef.current = null;
      if (hasDraggedRef.current) {
        pullY.set(0);
        nudgePendulum(6.5);
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isDragging, nudgePendulum, onToggle, pullY]);

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    startYRef.current = event.clientY;
    hasDraggedRef.current = false;
    triggeredInDragRef.current = false;
    setIsDragging(true);
  };

  const handleClick = () => {
    if (hasDraggedRef.current) {
      hasDraggedRef.current = false;
      return;
    }
    triggerClickPull();
  };

  const beads = Array.from({ length: 19 }, (_, idx) => idx);

  return (
    <div
      className="fixed top-0 right-4 sm:right-7 md:right-10 z-[70] flex flex-col items-center select-none pointer-events-none"
      data-testid="pull-cord-wrapper"
    >
      <motion.div
        style={{
          transformOrigin: 'top center',
          y: pullY,
          rotate: swayRotate,
        }}
        className="flex flex-col items-center pointer-events-auto"
      >
        {/* Top hidden slack so pulling downward reveals continuous beaded chain */}
        <div
          aria-hidden="true"
          className="w-[3px] h-16 -mt-16 flex flex-col items-center justify-end gap-[3px]"
        >
          {Array.from({ length: 10 }, (_, i) => (
            <span
              key={i}
              className="w-[3px] h-[3px] rounded-full bg-gradient-to-br from-[#D6C29F] to-[#7D6344] sage:from-[#E1D0AC] sage:to-[#6E593B]"
            />
          ))}
        </div>

        {/* Ceiling brass eyelet anchor */}
        <div
          aria-hidden="true"
          className="w-3 h-1.5 rounded-b-full bg-gradient-to-b from-[#9E8055] to-[#5C4426] shadow-xs"
        />

        {/* Interactive Pull Cord Button (never remounted so click & drag both work reliably) */}
        <button
          type="button"
          onPointerDown={handlePointerDown}
          onClick={handleClick}
          onMouseEnter={() => nudgePendulum(2.4)}
          aria-label={
            theme === 'sage'
              ? 'Pull cord to switch to cream mode'
              : 'Pull cord to switch to sage green and cream mode'
          }
          aria-pressed={theme === 'sage'}
          className="group relative flex flex-col items-center px-3 pb-3 pt-0 cursor-grab active:cursor-grabbing touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4F26] sage:focus-visible:outline-[#465B3C] rounded-b-full"
        >
          {/* Beaded metallic chain */}
          <span
            aria-hidden="true"
            className="flex flex-col items-center gap-[2.5px] py-0.5"
          >
            {beads.map((bead) => (
              <span
                key={bead}
                className="block w-[3.5px] h-[3.5px] rounded-full bg-gradient-to-br from-[#E2D0AD] via-[#B49464] to-[#6B5232] shadow-[0_1px_1px_rgba(0,0,0,0.28)]"
              />
            ))}
          </span>

          {/* Sculpted Wooden Teardrop Pull Knob (Walnut Acorn) */}
          <span
            aria-hidden="true"
            className="relative -mt-0.5 transition-transform duration-150 group-hover:scale-105"
          >
            <svg
              width="28"
              height="40"
              viewBox="0 0 28 40"
              fill="none"
              className="drop-shadow-[0_8px_10px_rgba(24,18,12,0.42)] sage:drop-shadow-[0_8px_12px_rgba(28,34,22,0.45)]"
            >
              <defs>
                <radialGradient
                  id="walnutTeardrop"
                  cx="36%"
                  cy="42%"
                  r="64%"
                  fx="32%"
                  fy="34%"
                >
                  <stop offset="0%" stopColor="#B87E52" />
                  <stop offset="38%" stopColor="#85512F" />
                  <stop offset="78%" stopColor="#522F18" />
                  <stop offset="100%" stopColor="#2F190C" />
                </radialGradient>
                <linearGradient id="brassCollar" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7C5D2D" />
                  <stop offset="42%" stopColor="#F2DF9F" />
                  <stop offset="75%" stopColor="#B99147" />
                  <stop offset="100%" stopColor="#63481D" />
                </linearGradient>
              </defs>

              {/* Brass ferrule collar */}
              <rect x="10.5" y="0.5" width="7" height="4.5" rx="1.5" fill="url(#brassCollar)" />

              {/* Teardrop wooden weight */}
              <path
                d="M14 4.5C15.8 4.5 18.2 12 21.8 18.8C24.5 23.9 25.5 29.8 22.8 34.4C20.8 37.8 17.6 39.2 14 39.2C10.4 39.2 7.2 37.8 5.2 34.4C2.5 29.8 3.5 23.9 6.2 18.8C9.8 12 12.2 4.5 14 4.5Z"
                fill="url(#walnutTeardrop)"
              />

              {/* Subtle warm wood specular gleam */}
              <path
                d="M10.4 16.5C8.5 21 7.6 26.2 9.2 30.8"
                stroke="#F3D1AE"
                strokeOpacity="0.32"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </button>
      </motion.div>
    </div>
  );
}
