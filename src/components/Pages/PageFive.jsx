import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import page5Bg from '../../assets/page5.jpg';

// Target wedding date: 22 Jan (handles live countdown dynamically)
const TARGET_WEDDING_DATE = (() => {
  const target2026 = new Date('2026-01-22T10:00:00').getTime();
  const target2027 = new Date('2027-01-22T10:00:00').getTime();
  const now = Date.now();
  return now > target2026 ? target2027 : target2026;
})();

function calculateTimeLeft() {
  const now = new Date().getTime();
  const diff = Math.max(0, TARGET_WEDDING_DATE - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

export default function PageFive() {
  const containerRef = useRef(null);
  const inscriptionRef = useRef(null);
  const daysRef = useRef(null);
  const hoursRef = useRef(null);
  const minutesRef = useRef(null);
  const secondsRef = useRef(null);
  const dividersRef = useRef([]);
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  // Live real-time countdown timer running continuously every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Smooth appearing animation staggered for each and every text element
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });

      // 1. Inscription smoothly floats and fades in
      tl.fromTo(
        inscriptionRef.current,
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 1.05, ease: 'power2.out', force3D: true }
      )
        // 2. Countdown columns stagger into view
        .fromTo(
          [daysRef.current, hoursRef.current, minutesRef.current, secondsRef.current],
          { autoAlpha: 0, y: 20, scale: 0.95 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.95,
            stagger: 0.1,
            ease: 'power2.out',
            force3D: true,
          },
          '-=0.55'
        )
        // 3. Vertical dividers expand vertically
        .fromTo(
          dividersRef.current,
          { autoAlpha: 0, scaleY: 0 },
          {
            autoAlpha: 0.6,
            scaleY: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power2.out',
            force3D: true,
          },
          '-=0.75'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="page-5"
      className="relative w-full h-[100dvh] md:h-[100cqh] min-h-[100dvh] md:min-h-[100cqh] flex-shrink-0 gpu-layer overflow-hidden select-none"
    >
      {/* Background Image: Fort Ramparts, Lantern & Hills */}
      <img
        src={page5Bg}
        alt="Wedding Countdown Backdrop"
        className="w-full h-full object-cover pointer-events-none select-none gpu-layer"
        draggable={false}
        decoding="async"
      />

      {/* Countdown Content Overlay (Centered in Upper Open Sky) */}
      <div className="absolute inset-x-0 top-[22%] sm:top-[23%] flex flex-col items-center justify-center text-center pointer-events-none select-none gpu-layer z-20 px-4">
        {/* Poetic Inscription - Scaled Up with Smooth Entrance */}
        <p
          ref={inscriptionRef}
          className="font-cormorant text-[#382419] text-[20px] sm:text-[23px] md:text-[19.5px] tracking-wide mb-8 sm:mb-10 md:mb-6 font-normal leading-tight gpu-layer"
        >
          The wait for forever is almost over
        </p>

        {/* 4-Unit Live Countdown Clock Matching Reference Image Typography */}
        <div className="flex items-start justify-center gap-2.5 sm:gap-4 md:gap-3.5 w-full max-w-[360px]">
          {/* DAYS */}
          <div
            ref={daysRef}
            className="countdown-card flex flex-col items-center min-w-[54px] sm:min-w-[62px] md:min-w-[50px] gpu-layer"
          >
            <span className="countdown-num font-cormorant font-medium text-[44px] sm:text-[50px] md:text-[42px] leading-none text-[#382419]">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="font-cormorant font-medium text-[11px] sm:text-[12px] md:text-[10.5px] uppercase tracking-[0.18em] text-[#382419] mt-2 md:mt-1.5">
              DAYS
            </span>
          </div>

          {/* Vertical Divider */}
          <div
            ref={(el) => (dividersRef.current[0] = el)}
            className="countdown-divider w-[1px] h-[36px] sm:h-[42px] md:h-[34px] bg-[#382419]/60 mt-1 sm:mt-1.5 gpu-layer origin-center"
          />

          {/* HOURS */}
          <div
            ref={hoursRef}
            className="countdown-card flex flex-col items-center min-w-[54px] sm:min-w-[62px] md:min-w-[50px] gpu-layer"
          >
            <span className="countdown-num font-cormorant font-medium text-[44px] sm:text-[50px] md:text-[42px] leading-none text-[#382419]">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="font-cormorant font-medium text-[11px] sm:text-[12px] md:text-[10.5px] uppercase tracking-[0.18em] text-[#382419] mt-2 md:mt-1.5">
              HOURS
            </span>
          </div>

          {/* Vertical Divider */}
          <div
            ref={(el) => (dividersRef.current[1] = el)}
            className="countdown-divider w-[1px] h-[36px] sm:h-[42px] md:h-[34px] bg-[#382419]/60 mt-1 sm:mt-1.5 gpu-layer origin-center"
          />

          {/* MINUTES */}
          <div
            ref={minutesRef}
            className="countdown-card flex flex-col items-center min-w-[54px] sm:min-w-[62px] md:min-w-[50px] gpu-layer"
          >
            <span className="countdown-num font-cormorant font-medium text-[44px] sm:text-[50px] md:text-[42px] leading-none text-[#382419]">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="font-cormorant font-medium text-[11px] sm:text-[12px] md:text-[10.5px] uppercase tracking-[0.18em] text-[#382419] mt-2 md:mt-1.5">
              MINUTES
            </span>
          </div>

          {/* Vertical Divider */}
          <div
            ref={(el) => (dividersRef.current[2] = el)}
            className="countdown-divider w-[1px] h-[36px] sm:h-[42px] md:h-[34px] bg-[#382419]/60 mt-1 sm:mt-1.5 gpu-layer origin-center"
          />

          {/* SECONDS */}
          <div
            ref={secondsRef}
            className="countdown-card flex flex-col items-center min-w-[54px] sm:min-w-[62px] md:min-w-[50px] gpu-layer"
          >
            <span className="countdown-num font-cormorant font-medium text-[44px] sm:text-[50px] md:text-[42px] leading-none text-[#382419]">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="font-cormorant font-medium text-[11px] sm:text-[12px] md:text-[10.5px] uppercase tracking-[0.18em] text-[#382419] mt-2 md:mt-1.5">
              SECONDS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
