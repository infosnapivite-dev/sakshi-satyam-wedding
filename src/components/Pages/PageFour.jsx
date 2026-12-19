import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import page4Bg from '../../assets/page4.jpg';
import dividerImg from '../../assets/divider.webp';
import bandhaniBazarBg from '../../assets/event backgrounds/bandhani bazar.webp';
import aceOfHeartsBg from '../../assets/event backgrounds/Ace of Hearts.webp';
import safariTalesBg from '../../assets/event backgrounds/Safari tales.webp';
import lunarWhisperBg from '../../assets/event backgrounds/Lunar Whisper.webp';
import rajbaghBg from '../../assets/event backgrounds/rajbagh.webp';

const ITINERARY_CARDS = [
  {
    id: 'bandhani-bazar',
    title: 'BANDHANI BAZAAR',
    topPct: '36.5%',
    bgImage: bandhaniBazarBg,
    details: {
      day: 'FRIDAY',
      date: '22',
      month: 'JANUARY',
      heading: 'BANDHANI BAZAAR',
      time: '11:00 am - 4:00 pm',
      preposition: 'at',
      venue: 'Courtyard and Poolside',
      dressCodeLabel: 'Dress Code:',
      dressCode: 'Simple Rajasthani Traditional Attire',
      offsetTop: '4.5%',
    },
  },
  {
    id: 'ace-of-hearts',
    title: 'ACE OF HEARTS',
    topPct: '45.7%',
    bgImage: aceOfHeartsBg,
    details: {
      day: 'FRIDAY',
      date: '22',
      month: 'JANUARY',
      heading: 'ACE OF HEARTS',
      time: '8:00 pm onwards',
      preposition: 'at',
      venue: 'Aravali Lawn',
      dressCodeLabel: 'Dress Code:',
      dressCode: 'Western Formals - Elegant & Sophisticated',
      offsetTop: '4%',
      colors: {
        primary: '#6d1a21',
        date: '#e06c88',
        accent: '#e06c88',
        preposition: '#6d1a21',
      },
    },
  },
  {
    id: 'safari-tales',
    title: 'SAFARI TALES',
    topPct: '53.8%',
    bgImage: safariTalesBg,
    details: {
      day: 'SATURDAY',
      date: '23',
      month: 'JANUARY',
      heading: 'SAFARI TALES',
      time: '12:00 pm - 4:00 pm',
      preposition: 'at',
      venue: 'Tent Suite Lawn',
      dressCodeLabel: 'Dress Code:',
      dressCode: 'Playful Pastels, Vibrant Colours &\nAnimal-Inspired Prints',
      offsetLeft: '18%',
      colors: {
        primary: '#b82937',
        date: '#4f6632',
        accent: '#4f6632',
        preposition: '#b82937',
      },
    },
  },
  {
    id: 'lunar-whisper',
    title: 'LUNAR WHISPER',
    topPct: '61.9%',
    bgImage: lunarWhisperBg,
    details: {
      day: 'SATURDAY',
      date: '23',
      month: 'JANUARY',
      heading: 'LUNAR WHISPER',
      time: '7:00 pm onwards\n(Followed by After Party)',
      preposition: 'at',
      venue: 'Aravali Lawns',
      dressCodeLabel: 'Dress Code:',
      dressCode: 'Aurora-Inspired Glamour - Lehenga &\nFestive Indian Wear',
      offsetTop: '16%',
      colors: {
        primary: '#f3ebd3',
        date: '#f3ebd3',
        accent: '#f3ebd3',
        preposition: '#f3ebd3',
      },
    },
  },
  {
    id: 'rajbagh',
    title: 'RAJBAGH',
    topPct: '70.0%',
    bgImage: rajbaghBg,
    details: {
      day: 'SUNDAY',
      date: '24',
      month: 'JANUARY',
      heading: 'RAJBAGH',
      time: 'Wedding Ceremony',
      preposition: 'at',
      venue: 'Bawari',
      dressCodeLabel: 'Dress Code:',
      dressCode: 'Traditional Indian Wedding Attire',
      offsetTop: '2.2%',
      colors: {
        primary: '#8b1e24',
        date: '#787124',
        accent: '#787124',
        preposition: '#787124',
      },
    },
  },
];

export default function PageFour({ onSelectEvent }) {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  // Preload and pre-decode all 5 event background images so opening any event has zero lag
  useEffect(() => {
    ITINERARY_CARDS.forEach((card) => {
      const img = new Image();
      img.src = card.bgImage;
      if (img.decode) {
        img.decode().catch(() => {});
      }
    });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // GSAP entrance timeline triggered when Page 4 scrolls into view
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(
        cardsRef.current,
        { autoAlpha: 0, y: 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power2.out',
          force3D: true,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="page-4"
      className="relative w-full h-[100dvh] md:h-[100cqh] min-h-[100dvh] md:min-h-[100cqh] flex-shrink-0 gpu-layer overflow-hidden select-none"
    >
      {/* Background Illustration (Envelope & Stepped Cards) */}
      <img
        src={page4Bg}
        alt="Wedding Events Itinerary"
        className="w-full h-full object-cover pointer-events-none select-none gpu-layer"
        draggable={false}
        decoding="async"
      />

      {/* 5 Event Titles & Dividers Layered on Each Card */}
      {ITINERARY_CARDS.map((card, index) => (
        <div
          key={card.id}
          className="absolute inset-x-0 w-full flex justify-center pointer-events-none select-none z-20"
          style={{ top: card.topPct, transform: 'translateY(-50%)' }}
        >
          <button
            type="button"
            ref={(el) => (cardsRef.current[index] = el)}
            onClick={() => onSelectEvent?.(card)}
            aria-label={`View ${card.title}`}
            className="group flex flex-col items-center justify-center text-center w-[80%] max-w-[310px] py-1 pointer-events-auto cursor-pointer bg-transparent border-0 focus:outline-none transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] gpu-layer"
          >
            {/* Card Event Title */}
            <span className="font-cinzel font-semibold text-[#382419] text-[14px] sm:text-[15px] md:text-[13.5px] tracking-[0.15em] uppercase leading-none drop-shadow-[0_1px_1px_rgba(255,255,255,0.35)]">
              {card.title}
            </span>

            {/* Ornamental Divider */}
            <img
              src={dividerImg}
              alt="Divider"
              className="w-[115px] sm:w-[128px] md:w-[104px] h-auto object-contain pointer-events-none select-none opacity-95 -mt-3 gpu-layer"
              draggable={false}
            />
          </button>
        </div>
      ))}
    </section>
  );
}
