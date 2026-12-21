import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';

// Returns the [top-left-side, bottom-right-side] boundary intersections of x + (100 - y) = kVal in [0,100]x[0,100]
function getDiagonalEndpoints(kVal) {
  const k = Math.max(0, Math.min(200, kVal));
  if (k <= 100) {
    return {
      top: [0, 100 - k],
      bot: [k, 100],
    };
  }
  return {
    top: [k - 100, 0],
    bot: [100, 200 - k],
  };
}

export default function EventModal({ event, onClose }) {
  const backdropRef = useRef(null);
  const sheetRef = useRef(null);
  const rollStripRef = useRef(null);
  const closeBtnRef = useRef(null);
  const sizeRef = useRef({ w: 393, h: 852, deg: 65.24, stripW: 1400 });
  const progressObj = useRef({ value: 0 });
  const tweenRef = useRef(null);
  const [isClosing, setIsClosing] = useState(false);

  // Measure container geometry once on mount/resize for exact GPU transform math
  const measureContainer = () => {
    const el = backdropRef.current;
    if (!el) return;
    const w = el.clientWidth || 393;
    const h = el.clientHeight || 852;
    const deg = (Math.atan2(h, w) * 180) / Math.PI;
    const stripW = Math.hypot(w, h) * 1.4;
    sizeRef.current = { w, h, deg, stripW };
  };

  // Update both the clipped sheet and GPU-composited paper curl strip
  const updateRollFrame = (p) => {
    const k = p * 200;
    const { top, bot } = getDiagonalEndpoints(k);

    // 1. Update clipped revealed paper sheet from bottom-left (0%, 100%) to top-right (100%, 0%)
    if (sheetRef.current) {
      if (k <= 0) {
        sheetRef.current.style.clipPath = 'polygon(0% 100%, 0% 100%, 0% 100%)';
      } else if (k <= 100) {
        sheetRef.current.style.clipPath = `polygon(0% 100%, ${top[0]}% ${top[1]}%, ${bot[0]}% ${bot[1]}%)`;
      } else {
        sheetRef.current.style.clipPath = `polygon(0% 100%, 0% 0%, ${top[0]}% ${top[1]}%, ${bot[0]}% ${bot[1]}%, 100% 100%)`;
      }
    }

    // 2. Position & scale the pure-CSS GPU-composited 3D paper roll strip along the diagonal crease
    if (rollStripRef.current) {
      if (p <= 0.003 || p >= 0.997) {
        rollStripRef.current.style.opacity = '0';
        return;
      }

      const { w, h, deg, stripW } = sizeRef.current;
      const midX = ((top[0] + bot[0]) * 0.5 * w) / 100;
      const midY = ((top[1] + bot[1]) * 0.5 * h) / 100;
      const swell = Math.pow(Math.sin(p * Math.PI), 0.72);
      const stripH = 120; // Fixed strip height scaled via GPU scaleY

      rollStripRef.current.style.opacity = '1';
      rollStripRef.current.style.width = `${stripW}px`;
      rollStripRef.current.style.transform = `translate3d(${midX - stripW * 0.5}px, ${midY - stripH * 0.5}px, 0) rotate(${deg}deg) scaleY(${0.15 + swell * 0.95})`;
    }
  };

  useEffect(() => {
    measureContainer();
    window.addEventListener('resize', measureContainer);

    progressObj.current.value = 0;
    updateRollFrame(0);

    // Fade in subtle dim backdrop
    gsap.fromTo(
      backdropRef.current,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.35, ease: 'power2.out', force3D: true }
    );

    // Fade in close button smoothly as the roll nears completion
    gsap.fromTo(
      closeBtnRef.current,
      { autoAlpha: 0, scale: 0.85 },
      { autoAlpha: 1, scale: 1, duration: 0.35, delay: 0.75, ease: 'power2.out', force3D: true }
    );

    // Smooth, hardware-accelerated unroll from bottom-left corner
    tweenRef.current = gsap.to(progressObj.current, {
      value: 1,
      duration: 1.65,
      ease: 'power2.inOut',
      onUpdate: () => {
        updateRollFrame(progressObj.current.value);
      },
    });

    return () => {
      window.removeEventListener('resize', measureContainer);
      tweenRef.current?.kill();
    };
  }, [event]);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    tweenRef.current?.kill();

    // Hide close button smoothly
    gsap.to(closeBtnRef.current, {
      autoAlpha: 0,
      scale: 0.85,
      duration: 0.2,
      ease: 'power2.in',
      force3D: true,
    });

    // Smooth roll-back into the bottom-left corner
    tweenRef.current = gsap.to(progressObj.current, {
      value: 0,
      duration: 1.4,
      ease: 'power2.inOut',
      onUpdate: () => {
        updateRollFrame(progressObj.current.value);
      },
      onComplete: () => {
        gsap.to(backdropRef.current, {
          autoAlpha: 0,
          duration: 0.2,
          ease: 'power2.out',
          onComplete: () => {
            onClose?.();
          },
        });
      },
    });
  };

  return (
    <div
      ref={backdropRef}
      className="absolute inset-0 z-40 w-full h-full bg-black/35 overflow-hidden select-none gpu-layer"
    >
      {/* Revealed Event Background Sheet (Clipped Diagonally From Bottom-Left) */}
      <div
        ref={sheetRef}
        className="absolute inset-0 w-full h-full overflow-hidden gpu-layer"
        style={{
          clipPath: 'polygon(0% 100%, 0% 100%, 0% 100%)',
          containerType: 'size',
          contain: 'layout style paint',
          willChange: 'clip-path',
        }}
      >
        <img
          src={event.bgImage}
          alt={event.title}
          className="w-full h-full object-cover object-center pointer-events-none select-none gpu-layer"
          draggable={false}
          decoding="sync"
        />

        {/* Event Details Overlay (Proportionally Scaled to Fit Any Screen Size Inside Upper Arch) */}
        {event.details && (() => {
          const colors = event.details.colors || {
            primary: '#9f2148',
            date: '#f58a1f',
            accent: '#d6931f',
            preposition: '#d6931f',
          };
          const isBandhani = event.id === 'bandhani-bazar';
          return (
            <div
              className="absolute right-0 flex flex-col items-center text-center px-4 pointer-events-none select-none z-20"
              style={{
                top: event.details.offsetTop || '7%',
                left: event.details.offsetLeft || '0%',
              }}
            >
              {/* Day / Date / Month */}
              <span
                className="font-donatora font-bold tracking-[0.22em] uppercase leading-none"
                style={{
                  fontSize: 'clamp(12px, min(2.05cqh, 4.3cqw), 19px)',
                  color: colors.primary,
                }}
              >
                {event.details.day}
              </span>
              <span
                className="font-donatora font-semibold leading-[0.88]"
                style={{
                  fontSize: 'clamp(42px, min(7.9cqh, 17cqw), 72px)',
                  color: colors.date,
                  marginBlock: isBandhani ? '-3px' : '-1px',
                }}
              >
                {event.details.date}
              </span>
              <span
                className="font-donatora font-bold tracking-[0.18em] uppercase leading-none"
                style={{
                  fontSize: 'clamp(12px, min(2.05cqh, 4.3cqw), 19px)',
                  color: colors.primary,
                }}
              >
                {event.details.month}
              </span>

              {/* Event Title in Wolmer (Zero letter-spacing so OpenType ligatures activate) */}
              <h2
                className="font-wolmer font-normal tracking-normal uppercase leading-none"
                style={{
                  fontSize: 'clamp(21px, min(3.75cqh, 7.9cqw), 35px)',
                  color: colors.primary,
                  marginTop: isBandhani ? 'calc(1.6cqh - 3px)' : 'calc(1.6cqh - 1px)',
                  marginBottom: isBandhani ? 'calc(1.1cqh - 3px)' : 'calc(1.1cqh - 1px)',
                  letterSpacing: '0px',
                  WebkitTextStroke: event.id === 'lunar-whisper' ? '0px' : '0.35px currentColor',
                  WebkitFontSmoothing: event.id === 'lunar-whisper' ? 'antialiased' : undefined,
                  fontVariantLigatures: 'common-ligatures contextual',
                  fontFeatureSettings: '"liga" 1, "clig" 1, "calt" 1',
                }}
              >
                {event.details.heading}
              </h2>

              {/* Time */}
              <p
                className="font-donatora font-bold whitespace-pre-line"
                style={{
                  fontSize: 'clamp(17px, min(2.85cqh, 6cqw), 25.5px)',
                  color: colors.accent,
                  lineHeight: isBandhani ? 'calc(1.25em - 3px)' : 'calc(1.25em - 1px)',
                }}
              >
                {event.details.time}
              </p>

              {/* Venue */}
              <p
                className="font-donatora font-semibold leading-none"
                style={{
                  fontSize: 'clamp(18.5px, min(3.1cqh, 6.5cqw), 27.5px)',
                  color: colors.preposition,
                  marginTop: isBandhani ? 'calc(1.1cqh - 5px)' : 'calc(1.1cqh - 1px)',
                }}
              >
                {event.details.preposition}
              </p>
              <p
                className="font-donatora font-bold"
                style={{
                  fontSize: 'clamp(15.5px, min(2.6cqh, 5.5cqw), 23.5px)',
                  color: colors.accent,
                  marginTop: isBandhani ? 'calc(0.35cqh - 3px)' : 'calc(0.35cqh - 1px)',
                  lineHeight: isBandhani ? 'calc(1.25em - 3px)' : 'calc(1.25em - 1px)',
                }}
              >
                {event.details.venue}
              </p>

              {/* Dress Code */}
              <p
                className="font-donatora font-bold leading-tight"
                style={{
                  fontSize: 'clamp(15.5px, min(2.6cqh, 5.5cqw), 23px)',
                  color: colors.primary,
                  marginTop: isBandhani ? 'calc(1.35cqh - 5px)' : 'calc(1.35cqh - 1px)',
                }}
              >
                {event.details.dressCodeLabel}
              </p>
              <p
                className="font-donatora font-semibold max-w-[92%] whitespace-pre-line"
                style={{
                  fontSize: 'clamp(12.5px, min(2.25cqh, 4.75cqw), 20.5px)',
                  color: colors.accent,
                  marginTop: isBandhani ? 'calc(0.35cqh - 3px)' : 'calc(0.35cqh - 1px)',
                  lineHeight: isBandhani ? 'calc(1.25em - 3px)' : 'calc(1.25em - 1px)',
                }}
              >
                {event.details.dressCode}
              </p>
            </div>
          );
        })()}
      </div>

      {/* Pure GPU-Composited 3D Paper Curl & Soft Cast Shadow Strip (Zero CPU Blur Filters) */}
      <div
        ref={rollStripRef}
        className="absolute top-0 left-0 pointer-events-none z-40"
        style={{
          height: '120px',
          opacity: 0,
          willChange: 'transform, opacity',
          backfaceVisibility: 'hidden',
          background: `linear-gradient(to bottom,
            rgba(0, 0, 0, 0) 0%,
            rgba(0, 0, 0, 0.14) 18%,
            rgba(0, 0, 0, 0.42) 33%,
            rgba(94, 68, 47, 0.92) 35%,
            rgba(181, 152, 118, 0.96) 40%,
            rgba(234, 217, 192, 0.98) 47%,
            rgba(255, 249, 239, 1) 55%,
            rgba(216, 195, 165, 0.98) 64%,
            rgba(79, 57, 38, 0.9) 69%,
            rgba(0, 0, 0, 0.28) 72%,
            rgba(0, 0, 0, 0.08) 86%,
            rgba(0, 0, 0, 0) 100%
          )`,
        }}
      />

      {/* Close (X) Button to Roll Back & Return to Event List */}
      <button
        ref={closeBtnRef}
        type="button"
        onClick={handleClose}
        aria-label="Back to event list"
        title="Close"
        className="absolute top-4 sm:top-5 right-4 sm:right-5 z-50 flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/25 text-[#faf6ee] shadow-[0_4px_16px_rgba(0,0,0,0.5)] transition-colors duration-200 active:scale-95 cursor-pointer gpu-layer"
      >
        <X className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </div>
  );
}
