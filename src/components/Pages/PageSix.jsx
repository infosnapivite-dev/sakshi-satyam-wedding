import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import page6Bg from '../../assets/page6.jpg';
import omLogo from '../../assets/om logo.png';
import ganeshaLogo from '../../assets/ganesha logo.png';
import kalashImg from '../../assets/kalash.webp';

export default function PageSix() {
  const containerRef = useRef(null);
  const textItemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth cascade appearing animation for each and every element
      gsap.fromTo(
        textItemsRef.current,
        { autoAlpha: 0, y: 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power2.out',
          force3D: true,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !textItemsRef.current.includes(el)) {
      textItemsRef.current.push(el);
    }
  };

  return (
    <section
      ref={containerRef}
      id="page-6"
      className="relative w-full h-[100dvh] md:h-[100cqh] min-h-[100dvh] md:min-h-[100cqh] flex-shrink-0 gpu-layer overflow-hidden select-none"
      style={{ containerType: 'size' }}
    >
      {/* Background Image: Stone Pillar, Floral Urli, Ledge & Landscape */}
      <img
        src={page6Bg}
        alt="Wedding Invitation Formal Announcement"
        className="w-full h-full object-cover pointer-events-none select-none gpu-layer"
        draggable={false}
        decoding="async"
      />

      {/* Invitation Text Container (Proportionally Scaled for All Mobile & Desktop Screen Sizes) */}
      <div
        className="absolute left-[18%] right-[2%] flex flex-col items-center justify-center text-center pointer-events-none select-none gpu-layer z-20 px-1"
        style={{ top: '2%', transform: 'translateX(-6px)', gap: 'calc(0.68cqh - 2px)' }}
      >
        {/* Sacred Om Emblem */}
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer">
          <img
            src={omLogo}
            alt="Om Emblem"
            className="h-auto object-contain pointer-events-none select-none drop-shadow-sm gpu-layer"
            style={{ width: 'clamp(22px, min(3.5cqh, 7.6cqw), 35px)' }}
            draggable={false}
          />
        </div>

        {/* Auspicious Lord Ganesha Emblem */}
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer">
          <img
            src={ganeshaLogo}
            alt="Lord Ganesha Emblem"
            className="h-auto object-contain pointer-events-none select-none drop-shadow-sm gpu-layer"
            style={{ width: 'clamp(31px, min(4.8cqh, 10.6cqw), 48px)' }}
            draggable={false}
          />
        </div>

        {/* Divine Invocation in Hindi */}
        <p
          ref={addToRefs}
          className="font-hindi text-[#382419] tracking-wider font-normal leading-tight gpu-layer"
          style={{
            fontSize: 'clamp(13px, calc(min(1.95cqh, 3.8cqw) + 1px), 18px)',
          }}
        >
          ॥ श्री गणेशाय नमः ॥
        </p>

        {/* Blessings Header */}
        <p
          ref={addToRefs}
          className="font-cormorant italic font-medium text-[#382419] gpu-layer"
          style={{
            fontSize: 'clamp(13.5px, calc(min(2.05cqh, 3.9cqw) + 1px), 18.5px)',
            lineHeight: 'calc(1.25em - 2px)',
          }}
        >
          With the grace of the Almighty <br />and the heavenly blessings of
        </p>

        {/* Grandparents */}
        <h3
          ref={addToRefs}
          className="font-cormorant font-medium text-[#382419] leading-snug gpu-layer"
          style={{
            fontSize: 'clamp(14.5px, calc(min(2.35cqh, 4.3cqw) + 1px), 20.5px)',
            marginTop: '1px',
          }}
        >
          LATE SHRI SATISH Kr. KESHRI
        </h3>
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer">
          <img
            src={kalashImg}
            alt="Kalash"
            className="h-auto object-contain pointer-events-none select-none drop-shadow-sm gpu-layer"
            style={{ width: 'clamp(24px, min(3.9cqh, 8.3cqw), 36px)' }}
            draggable={false}
          />
        </div>
        <h3
          ref={addToRefs}
          className="font-cormorant font-medium text-[#382419] leading-snug gpu-layer"
          style={{
            fontSize: 'clamp(14.5px, calc(min(2.35cqh, 4.3cqw) + 1px), 20.5px)',
          }}
        >
          SMT. RITA KESHRI
        </h3>

        {/* Formal Invitation Request */}
        <div>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] tracking-wide gpu-layer"
            style={{ fontSize: 'clamp(12px, calc(min(1.85cqh, 3.35cqw) + 1px), 16px)', lineHeight: 'calc(1.15em - 2px)' }}
          >
            together with her loved ones,
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] tracking-wide gpu-layer"
            style={{ fontSize: 'clamp(12px, calc(min(1.85cqh, 3.35cqw) + 1px), 16px)', lineHeight: 'calc(1.15em - 2px)' }}
          >
            requests the honour of your presence
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] tracking-wide gpu-layer"
            style={{ fontSize: 'clamp(12px, calc(min(1.85cqh, 3.35cqw) + 1px), 16px)', lineHeight: 'calc(1.15em - 2px)' }}
          >
            at the wedding of her beloved granddaughter
          </p>
        </div>

        {/* Bride Name */}
        <h2
          ref={addToRefs}
          className="font-couple font-medium text-[#382419] uppercase leading-none gpu-layer"
          style={{
            fontSize: 'clamp(24px, calc(min(3.9cqh, 7.6cqw) + 1px), 35px)',
            marginTop: '1.05cqh',
            marginBottom: '-2px',
            letterSpacing: '0px',
            fontVariantLigatures: 'common-ligatures contextual',
            fontFeatureSettings: '"liga" 1, "clig" 1, "calt" 1',
          }}
        >
          SAKSHI
        </h2>

        {/* Bride Family Details */}
        <div>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] leading-snug gpu-layer"
            style={{ fontSize: 'clamp(12px, calc(min(1.85cqh, 3.35cqw) + 1px), 16px)' }}
          >
            Daughter of Mrs. Sangeeta &amp; Mr. Shekhar Keshri
          </p>
        </div>

        {/* Connecting Word */}
        <p
          ref={addToRefs}
          className="font-cormorant italic font-medium text-[#382419] leading-none gpu-layer"
          style={{
            fontSize: 'clamp(13.5px, calc(min(2.1cqh, 4.0cqw) + 1px), 19px)',
          }}
        >
          with
        </p>

        {/* Groom Name */}
        <h2
          ref={addToRefs}
          className="font-couple font-medium text-[#382419] uppercase leading-none gpu-layer"
          style={{
            fontSize: 'clamp(24px, calc(min(3.9cqh, 7.6cqw) + 1px), 35px)',
            marginTop: '1.05cqh',
            marginBottom: 'calc(0.45cqh - 2px)',
            letterSpacing: '0px',
            fontVariantLigatures: 'common-ligatures contextual',
            fontFeatureSettings: '"liga" 1, "clig" 1, "calt" 1',
          }}
        >
          SATYAM
        </h2>

        {/* Groom Family Details */}
        <div>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] gpu-layer"
            style={{ fontSize: 'clamp(12px, calc(min(1.85cqh, 3.35cqw) + 1px), 16px)', lineHeight: 'calc(1.375em - 2px)' }}
          >
            Grandson of Late Shri Sunil Kr. Mehrotra
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] gpu-layer"
            style={{ fontSize: 'clamp(12px, calc(min(1.85cqh, 3.35cqw) + 1px), 16px)', lineHeight: 'calc(1.375em - 2px)' }}
          >
            &amp; Smt. Madhu Mehrotra
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] gpu-layer"
            style={{ fontSize: 'clamp(12px, calc(min(1.85cqh, 3.35cqw) + 1px), 16px)', lineHeight: 'calc(1.375em - 2px)' }}
          >
            Son of Mrs. Roli &amp; Mr. Kishan Mehrotra
          </p>
        </div>
      </div>
    </section>
  );
}
