import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import page3Bg from '../../assets/page3.jpg';
import dividerImg from '../../assets/divider.webp';

export default function PageThree() {
  const containerRef = useRef(null);
  const namesRef = useRef(null);
  const dividerRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth appearing animation staggered for each and every text element
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(
        namesRef.current,
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 1.15, ease: 'power2.out', force3D: true }
      )
        .fromTo(
          dividerRef.current,
          { autoAlpha: 0, scaleX: 0.4 },
          { autoAlpha: 0.95, scaleX: 1, duration: 0.95, ease: 'power2.out', force3D: true },
          '-=0.65'
        )
        .fromTo(
          line1Ref.current,
          { autoAlpha: 0, y: 15 },
          { autoAlpha: 1, y: 0, duration: 1.0, ease: 'power2.out', force3D: true },
          '-=0.55'
        )
        .fromTo(
          line2Ref.current,
          { autoAlpha: 0, y: 15 },
          { autoAlpha: 1, y: 0, duration: 1.0, ease: 'power2.out', force3D: true },
          '-=0.7'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="page-3"
      className="relative w-full h-[100dvh] md:h-[100cqh] min-h-[100dvh] md:min-h-[100cqh] flex-shrink-0 gpu-layer overflow-hidden select-none"
    >
      {/* Background Image */}
      <img
        src={page3Bg}
        alt="Sakshi & Satyam at Timeless Walls"
        className="w-full h-full object-cover pointer-events-none select-none gpu-layer"
        draggable={false}
        decoding="async"
      />

      {/* Elegant Typography Overlay (Upper Right Quadrant matching reference) */}
      <div className="absolute top-[8.5%] right-[4%] w-[52%] max-w-[235px] flex flex-col items-center text-center pointer-events-none select-none gpu-layer z-20">
        {/* Couple Names (SAKSHI / & / SATYAM) in Cormorant Garamond Font */}
        <div
          ref={namesRef}
          className="gpu-layer flex flex-col items-center w-full text-[#382419]"
          style={{
            letterSpacing: '0px',
            fontVariantLigatures: 'common-ligatures contextual',
            fontFeatureSettings: '"liga" 1, "clig" 1, "calt" 1',
          }}
        >
          <span className="font-couple font-normal text-[33px] sm:text-[37px] md:text-[32px] leading-[1.05] uppercase">
            SAKSHI
          </span>
          <span className="font-couple font-normal text-[23px] sm:text-[26px] md:text-[22px] leading-[1.1] my-0.5">
            &amp;
          </span>
          <span className="font-couple font-normal text-[33px] sm:text-[37px] md:text-[32px] leading-[1.05] uppercase">
            SATYAM
          </span>
        </div>

        {/* Ornamental Divider - Scaled Up */}
        <div ref={dividerRef} className="gpu-layer flex justify-center w-full my-0.5 sm:my-1 md:my-0.5">
          <img
            src={dividerImg}
            alt="Ornamental Divider"
            className="w-[98px] sm:w-[110px] md:w-[100px] h-auto object-contain pointer-events-none select-none opacity-95 gpu-layer"
            draggable={false}
          />
        </div>

        {/* Timeless Walls Poetic Inscription - Line by Line Animated with Increased Text Size */}
        <div className="gpu-layer flex flex-col items-center w-full">
          <p
            ref={line1Ref}
            className="font-cormorant italic font-medium text-[#382419] text-[13px] sm:text-[14.5px] md:text-[12.5px] leading-[1.35] tracking-wide"
          >
            And amidst these timeless
          </p>
          <p
            ref={line2Ref}
            className="font-cormorant italic font-medium text-[#382419] text-[13px] sm:text-[14.5px] md:text-[12.5px] leading-[1.35] tracking-wide"
          >
            walls, a new story begins.
          </p>
        </div>
      </div>
    </section>
  );
}
