import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin } from 'lucide-react';
import page8Bg from '../../assets/page 8.jpeg';
import dividerImg from '../../assets/divider.webp';

const WEATHER_ROWS = [
  { day: '22', suffix: 'nd', month: 'January', high: '21°C', low: '7°C' },
  { day: '23', suffix: 'rd', month: 'January', high: '21°C', low: '7°C' },
  { day: '24', suffix: 'th', month: 'January', high: '21°C', low: '7°C' },
];

export default function PageEight() {
  const containerRef = useRef(null);
  const itemsRef = useRef([]);

  itemsRef.current = [];
  const addToRefs = (el) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        itemsRef.current,
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.45,
          stagger: 0.22,
          ease: 'power1.out',
          force3D: true,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="page-8"
      className="relative w-full h-[100dvh] md:h-[100cqh] min-h-[100dvh] md:min-h-[100cqh] flex-shrink-0 gpu-layer overflow-hidden select-none"
      style={{ containerType: 'size' }}
    >
      {/* Background Image */}
      <img
        src={page8Bg}
        alt="The Venue and Weather"
        className="w-full h-full object-cover pointer-events-none select-none gpu-layer"
        draggable={false}
        decoding="async"
      />

      {/* Centered Content */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none select-none gpu-layer z-20 px-[6%] lining-nums tabular-nums"
        style={{ gap: '1.5cqh' }}
      >
        {/* The Venue */}
        <h2
          ref={addToRefs}
          className="font-cormorant italic font-normal text-[#382419] leading-none gpu-layer"
          style={{ fontSize: 'clamp(19px, min(3.1cqh, 6.4cqw), 28px)' }}
        >
          The Venue
        </h2>

        {/* Divider 1 */}
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer">
          <img
            src={dividerImg}
            alt="Ornamental Divider"
            className="h-auto object-contain pointer-events-none select-none opacity-95 gpu-layer"
            style={{ width: 'clamp(92px, min(14cqh, 28cqw), 135px)' }}
            draggable={false}
          />
        </div>

        {/* Venue Name in Wolmer */}
        <h3
          ref={addToRefs}
          className="font-wolmer font-normal text-[#382419] uppercase leading-tight gpu-layer"
          style={{
            fontSize: 'clamp(17px, min(2.75cqh, 5.5cqw), 25px)',
            letterSpacing: '0px',
            fontVariantLigatures: 'common-ligatures contextual',
            fontFeatureSettings: '"liga" 1, "clig" 1, "calt" 1',
          }}
        >
          ALILA FORT BISHANGARH
        </h3>

        {/* Venue Address */}
        <div
          ref={addToRefs}
          className="font-cormorant font-normal text-[#382419] gpu-layer"
          style={{
            fontSize: 'clamp(12.5px, min(2.05cqh, 4.1cqw), 17.5px)',
            lineHeight: '1.3',
          }}
        >
          <p>Off NH-8 at Manoharpur, Bishangarh</p>
          <p>Jaipur, Rajasthan 303104, India</p>
        </div>

        {/* Location Link */}
        <a
          ref={addToRefs}
          href="https://www.google.com/maps/search/?api=1&query=Alila+Fort+Bishangarh+Jaipur+Rajasthan"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex items-center justify-center gap-1.5 font-cormorant font-normal text-[#382419] hover:opacity-75 transition-opacity gpu-layer"
          style={{ fontSize: 'clamp(12.5px, min(2.05cqh, 4.1cqw), 17.5px)' }}
        >
          <MapPin
            className="fill-[#382419] text-[#f5e7d4] flex-shrink-0"
            style={{
              width: 'clamp(14px, min(2.2cqh, 4.5cqw), 19px)',
              height: 'clamp(14px, min(2.2cqh, 4.5cqw), 19px)',
            }}
          />
          <span>Click here for location</span>
        </a>

        {/* Divider 2 */}
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer" style={{ marginBlock: '0.4cqh' }}>
          <img
            src={dividerImg}
            alt="Ornamental Divider"
            className="h-auto object-contain pointer-events-none select-none opacity-95 gpu-layer"
            style={{ width: 'clamp(92px, min(14cqh, 28cqw), 135px)' }}
            draggable={false}
          />
        </div>

        {/* The Weather */}
        <div ref={addToRefs} className="flex flex-col items-center gpu-layer" style={{ gap: '0.5cqh' }}>
          <h2
            className="font-cormorant font-normal text-[#382419] leading-none"
            style={{ fontSize: 'clamp(18px, min(2.9cqh, 6cqw), 26px)' }}
          >
            The Weather
          </h2>
          <p
            className="font-cormorant font-normal text-[#382419] leading-tight"
            style={{ fontSize: 'clamp(14px, min(2.25cqh, 4.6cqw), 20px)' }}
          >
            22<sup className="text-[0.65em]">nd</sup> - 24<sup className="text-[0.65em]">th</sup> January 2027
          </p>
        </div>

        {/* Weather Table */}
        <div ref={addToRefs} className="w-[82%] max-w-[340px] gpu-layer" style={{ marginBlock: '0.4cqh' }}>
          <table
            className="w-full border-collapse font-cormorant text-[#382419]"
            style={{
              borderTop: '1px solid rgba(181, 145, 98, 0.55)',
              borderBottom: '1px solid rgba(181, 145, 98, 0.55)',
            }}
          >
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(181, 145, 98, 0.55)' }}>
                <th
                  className="font-normal tracking-wider uppercase"
                  style={{
                    width: '44%',
                    paddingBlock: '0.9cqh',
                    fontSize: 'clamp(11px, min(1.75cqh, 3.6cqw), 15px)',
                    borderRight: '1px solid rgba(181, 145, 98, 0.55)',
                  }}
                >
                  DATE
                </th>
                <th
                  className="font-normal tracking-wider uppercase"
                  style={{
                    width: '28%',
                    paddingBlock: '0.9cqh',
                    fontSize: 'clamp(11px, min(1.75cqh, 3.6cqw), 15px)',
                    borderRight: '1px solid rgba(181, 145, 98, 0.55)',
                  }}
                >
                  HIGH
                </th>
                <th
                  className="font-normal tracking-wider uppercase"
                  style={{
                    width: '28%',
                    paddingBlock: '0.9cqh',
                    fontSize: 'clamp(11px, min(1.75cqh, 3.6cqw), 15px)',
                  }}
                >
                  LOW
                </th>
              </tr>
            </thead>
            <tbody>
              {WEATHER_ROWS.map((row, idx) => (
                <tr
                  key={row.day}
                  style={{
                    borderBottom:
                      idx < WEATHER_ROWS.length - 1
                        ? '1px solid rgba(181, 145, 98, 0.55)'
                        : 'none',
                  }}
                >
                  <td
                    style={{
                      paddingBlock: '1.1cqh',
                      fontSize: 'clamp(13px, min(2.05cqh, 4.1cqw), 18px)',
                      borderRight: '1px solid rgba(181, 145, 98, 0.55)',
                    }}
                  >
                    {row.day}
                    <sup className="text-[0.65em]">{row.suffix}</sup> {row.month}
                  </td>
                  <td
                    style={{
                      paddingBlock: '1.1cqh',
                      fontSize: 'clamp(13px, min(2.05cqh, 4.1cqw), 18px)',
                      borderRight: '1px solid rgba(181, 145, 98, 0.55)',
                    }}
                  >
                    {row.high}
                  </td>
                  <td
                    style={{
                      paddingBlock: '1.1cqh',
                      fontSize: 'clamp(13px, min(2.05cqh, 4.1cqw), 18px)',
                    }}
                  >
                    {row.low}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Weather Note */}
        <div
          ref={addToRefs}
          className="font-cormorant italic font-normal text-[#382419] gpu-layer"
          style={{
            fontSize: 'clamp(11.5px, min(1.85cqh, 3.6cqw), 16px)',
            lineHeight: '1.4',
          }}
        >
          <p>Enjoy pleasant days and chilly evenings in Bishangarh.</p>
          <p>We recommend carrying warm layers for the celebrations.</p>
          <p>Temperatures shown are seasonal averages and may vary.</p>
        </div>

        {/* Divider 3 */}
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer" style={{ marginTop: '0.4cqh' }}>
          <img
            src={dividerImg}
            alt="Ornamental Divider"
            className="h-auto object-contain pointer-events-none select-none opacity-95 gpu-layer"
            style={{ width: 'clamp(92px, min(14cqh, 28cqw), 135px)' }}
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
}
