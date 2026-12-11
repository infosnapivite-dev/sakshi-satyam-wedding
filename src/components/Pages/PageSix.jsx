import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import page6Bg from '../../assets/page6.jpg';
import sakshiTitle from '../../assets/sakshi-title.png';
import satyamTitle from '../../assets/satyam-title.png';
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
        className="absolute left-[16%] right-[1.5%] flex flex-col items-center justify-center text-center pointer-events-none select-none gpu-layer z-20 px-1"
        style={{ top: '2%' }}
      >
        {/* Sacred Om Emblem */}
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer" style={{ marginBottom: '0.3cqh' }}>
          <img
            src={omLogo}
            alt="Om Emblem"
            className="h-auto object-contain pointer-events-none select-none drop-shadow-sm gpu-layer"
            style={{ width: 'clamp(24px, min(3.8cqh, 8.2cqw), 38px)' }}
            draggable={false}
          />
        </div>

        {/* Auspicious Lord Ganesha Emblem */}
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer" style={{ marginBottom: '0.3cqh' }}>
          <img
            src={ganeshaLogo}
            alt="Lord Ganesha Emblem"
            className="h-auto object-contain pointer-events-none select-none drop-shadow-sm gpu-layer"
            style={{ width: 'clamp(34px, min(5.2cqh, 11.5cqw), 52px)' }}
            draggable={false}
          />
        </div>

        {/* Divine Invocation in Hindi */}
        <p
          ref={addToRefs}
          className="font-hindi text-[#3a2216] tracking-wider font-normal leading-tight gpu-layer"
          style={{
            fontSize: 'clamp(13.5px, min(2.15cqh, 4.6cqw), 19.5px)',
            marginBottom: '0.8cqh',
          }}
        >
          ॥ श्री गणेशाय नमः ॥
        </p>

        {/* Blessings Header */}
        <p
          ref={addToRefs}
          className="font-cormorant italic text-[#5c4033] leading-tight gpu-layer"
          style={{
            fontSize: 'clamp(14px, min(2.25cqh, 4.8cqw), 20px)',
            marginBottom: '0.35cqh',
          }}
        >
          With the grace of almighty <br />and heavenly blessings of
        </p>

        {/* Grandparents */}
        <h3
          ref={addToRefs}
          className="font-cormorant font-normal text-[#2e1d15] leading-snug gpu-layer"
          style={{ fontSize: 'clamp(16px, min(2.65cqh, 5.6cqw), 23.5px)' }}
        >
          LATE SHRI SATISH KR. KESHRI
        </h3>
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer" style={{ marginBlock: '0.15cqh' }}>
          <img
            src={kalashImg}
            alt="Kalash"
            className="h-auto object-contain pointer-events-none select-none drop-shadow-sm gpu-layer"
            style={{ width: 'clamp(22px, min(3.6cqh, 7.6cqw), 34px)' }}
            draggable={false}
          />
        </div>
        <h3
          ref={addToRefs}
          className="font-cormorant font-normal text-[#2e1d15] leading-snug gpu-layer"
          style={{
            fontSize: 'clamp(16px, min(2.65cqh, 5.6cqw), 23.5px)',
            marginBottom: '0.8cqh',
          }}
        >
          &amp; SMT. RITA KESHRI
        </h3>

        {/* Formal Invitation Request */}
        <div style={{ marginBottom: '0.7cqh' }}>
          <p
            ref={addToRefs}
            className="font-cormorant font-normal text-[#442f25] leading-snug tracking-wide gpu-layer"
            style={{ fontSize: 'clamp(12.5px, min(2.05cqh, 4.25cqw), 17.5px)' }}
          >
            together with her loved ones, the Keshri family
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-normal text-[#442f25] leading-snug tracking-wide gpu-layer"
            style={{ fontSize: 'clamp(12.5px, min(2.05cqh, 4.25cqw), 17.5px)' }}
          >
            requests the honour of your presence
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-normal text-[#442f25] leading-snug tracking-wide gpu-layer"
            style={{ fontSize: 'clamp(12.5px, min(2.05cqh, 4.25cqw), 17.5px)' }}
          >
            at the wedding of her beloved granddaughter
          </p>
        </div>

        {/* Bride Name */}
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer" style={{ marginBlock: '0.15cqh' }}>
          <img
            src={sakshiTitle}
            alt="Sakshi"
            className="h-auto object-contain pointer-events-none select-none drop-shadow-sm gpu-layer"
            style={{ width: 'clamp(110px, min(16.8cqh, 36cqw), 158px)' }}
            draggable={false}
          />
        </div>

        {/* Bride Family Details */}
        <div style={{ marginBottom: '0.7cqh' }}>
          <p
            ref={addToRefs}
            className="font-cormorant font-normal text-[#38251b] leading-snug gpu-layer"
            style={{ fontSize: 'clamp(12.5px, min(2.05cqh, 4.25cqw), 17.5px)' }}
          >
            Daughter of Mrs. Sangeeta &amp; Mr. Shekhar Keshri
          </p>
        </div>

        {/* Connecting Word */}
        <p
          ref={addToRefs}
          className="font-cormorant italic text-[#5c4033] leading-none gpu-layer"
          style={{
            fontSize: 'clamp(14.5px, min(2.35cqh, 5cqw), 21px)',
            marginBlock: '0.15cqh',
          }}
        >
          with
        </p>

        {/* Groom Name */}
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer" style={{ marginBlock: '0.15cqh' }}>
          <img
            src={satyamTitle}
            alt="Satyam"
            className="h-auto object-contain pointer-events-none select-none drop-shadow-sm gpu-layer"
            style={{ width: 'clamp(118px, min(18cqh, 38.5cqw), 168px)' }}
            draggable={false}
          />
        </div>

        {/* Groom Family Details */}
        <div>
          <p
            ref={addToRefs}
            className="font-cormorant font-normal text-[#38251b] leading-snug gpu-layer"
            style={{ fontSize: 'clamp(12.5px, min(2.05cqh, 4.25cqw), 17.5px)' }}
          >
            Grand Son of Late Shri Sunil KR. Mehrotra
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-normal text-[#38251b] leading-snug gpu-layer"
            style={{ fontSize: 'clamp(12.5px, min(2.05cqh, 4.25cqw), 17.5px)' }}
          >
            &amp; Smt. Madhu Mehrotra
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-normal text-[#38251b] leading-snug gpu-layer"
            style={{ fontSize: 'clamp(12.5px, min(2.05cqh, 4.25cqw), 17.5px)' }}
          >
            Son of Mrs. Roli &amp; Mr. Kishan Mehrotra
          </p>
        </div>
      </div>
    </section>
  );
}
