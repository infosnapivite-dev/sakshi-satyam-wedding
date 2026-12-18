import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import IPhoneFrame from './components/Chassis/IPhoneFrame';
import OpeningScreen from './components/Opening/OpeningScreen';
import PageThree from './components/Pages/PageThree';
import PageFour from './components/Pages/PageFour';
import PageFive from './components/Pages/PageFive';
import PageSix from './components/Pages/PageSix';
import PageSeven from './components/Pages/PageSeven';
import PageEight from './components/Pages/PageEight';
import AudioPlayer from './components/Audio/AudioPlayer';
import EventModal from './components/Events/EventModal';

import './styles/iphone-mockup.css';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const scrollContainerRef = useRef(null);
  const lenisRef = useRef(null);
  const autoScrollTimerRef = useRef(null);
  const [isOpened, setIsOpened] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const scrollerEl = scrollContainerRef.current;
    if (!scrollerEl) return;

    // Synchronize Lenis smooth scroll targeting the active inner app viewport
    const lenis = new Lenis({
      wrapper: scrollerEl,
      content: scrollerEl.firstElementChild,
      lerp: 0.08,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    // Initially stop scroll until user clicks to open
    lenis.stop();

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Bind GSAP ScrollTrigger to track the inner mockup container
    ScrollTrigger.defaults({
      scroller: scrollerEl,
    });

    const handleResize = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      gsap.ticker.remove(updateLenis);
      if (autoScrollTimerRef.current) {
        clearTimeout(autoScrollTimerRef.current);
      }
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // When invitation is opened, unlock Lenis and update scroll dimensions
  useEffect(() => {
    if (isOpened && lenisRef.current) {
      if (selectedEvent) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
        const timer = setTimeout(() => {
          lenisRef.current?.resize();
          ScrollTrigger.refresh();
        }, 60);
        return () => clearTimeout(timer);
      }
    }
  }, [isOpened, selectedEvent]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
  };

  const scrollToPageThree = () => {
    if (autoScrollTimerRef.current) {
      clearTimeout(autoScrollTimerRef.current);
      autoScrollTimerRef.current = null;
    }

    const page3El = document.getElementById('page-3');
    const scrollerEl = scrollContainerRef.current;
    if (!page3El) return;

    if (lenisRef.current) {
      lenisRef.current.resize();
      ScrollTrigger.refresh();
      lenisRef.current.scrollTo('#page-3', {
        duration: 3.5,
        easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      });
    } else if (scrollerEl) {
      scrollerEl.scrollTo({
        top: page3El.offsetTop,
        behavior: 'smooth',
      });
    }
  };

  // Called when the second image is fully visible: waits 1 second then slowly auto-scrolls to Page 3
  const handleSecondImageVisible = () => {
    if (autoScrollTimerRef.current) {
      clearTimeout(autoScrollTimerRef.current);
    }
    autoScrollTimerRef.current = setTimeout(() => {
      scrollToPageThree();
    }, 1000);
  };

  // Cancel pending auto-scroll if the user manually starts scrolling with wheel or touch
  useEffect(() => {
    const scrollerEl = scrollContainerRef.current;
    if (!scrollerEl) return;

    const cancelAutoScroll = () => {
      if (autoScrollTimerRef.current) {
        clearTimeout(autoScrollTimerRef.current);
        autoScrollTimerRef.current = null;
      }
    };

    scrollerEl.addEventListener('wheel', cancelAutoScroll, { passive: true });
    scrollerEl.addEventListener('touchmove', cancelAutoScroll, { passive: true });

    return () => {
      scrollerEl.removeEventListener('wheel', cancelAutoScroll);
      scrollerEl.removeEventListener('touchmove', cancelAutoScroll);
      if (autoScrollTimerRef.current) {
        clearTimeout(autoScrollTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="desktop-viewport-container">
      <IPhoneFrame>
        {/* Floating Luxury Volume Toggle (Pinned in Top-Left Corner) */}
        <AudioPlayer />

        <main
          id="mockup-scroll-container"
          ref={scrollContainerRef}
          className={`inner-app-scroll gpu-layer ${!isOpened || selectedEvent ? 'overflow-y-hidden' : 'overflow-y-auto'}`}
        >
          <div id="scroll-content" className="w-full flex flex-col min-h-full gpu-layer">
            {/* Opening Page Section (img1 smoothly blends into img2) */}
            <section
              id="opening-page"
              className="relative w-full h-[100dvh] md:h-[100cqh] min-h-[100dvh] md:min-h-[100cqh] flex-shrink-0 gpu-layer overflow-hidden"
            >
              <OpeningScreen
                onOpen={handleOpenInvitation}
                onSecondImageVisible={handleSecondImageVisible}
                onManualScrollRequest={scrollToPageThree}
              />
            </section>

            {/* Subsequent Invitation Pages in single page scroll */}
            {isOpened && (
              <>
                {/* Page 3: Couple photo with typography & ornament divider */}
                <PageThree />

                {/* Page 6: Formal Wedding Invitation Announcement */}
                <PageSix />

                {/* Page 4: Events itinerary cards inside envelope */}
                <PageFour onSelectEvent={setSelectedEvent} />

                {/* Page 5: Running Countdown Clock */}
                <PageFive />

                {/* Page 8: Fullscreen Background Page */}
                <PageEight />

                {/* Page 7: Grand Finale & Official Wedding Hashtag */}
                <PageSeven />
              </>
            )}
          </div>
        </main>

        {/* Fullscreen Event Background Viewer (Paper Unroll From Bottom-Left & Roll-Back Close) */}
        {selectedEvent && (
          <EventModal
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
          />
        )}
      </IPhoneFrame>
    </div>
  );
}

