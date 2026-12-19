import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import img1 from '../../assets/img1.jpg';
import img2 from '../../assets/img2.jpg';
import whiteDividerImg from '../../assets/opening page divider.webp';

export default function OpeningScreen({ onOpen, onSecondImageVisible, onManualScrollRequest }) {
  const [isRemoved, setIsRemoved] = useState(false);
  const [isBlending, setIsBlending] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const img1Ref = useRef(null);
  const promptRef = useRef(null);
  const promptItemsRef = useRef([]);

  promptItemsRef.current = [];
  const addPromptRef = (el) => {
    if (el && !promptItemsRef.current.includes(el)) {
      promptItemsRef.current.push(el);
    }
  };

  // Smooth line-by-line appearing animation (no floating loop)
  useEffect(() => {
    if (!promptItemsRef.current.length) return;

    const anim = gsap.fromTo(
      promptItemsRef.current,
      { autoAlpha: 0, y: 12 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        delay: 0.25,
        stagger: 0.22,
        ease: 'power2.out',
        force3D: true,
      }
    );

    return () => {
      anim.kill();
    };
  }, []);

  const handlePageClick = () => {
    // Ensure background music starts playing immediately on user gesture
    window.dispatchEvent(new CustomEvent('app:play-audio'));

    if (isRemoved) {
      // User tapped while second image is visible: scroll to Page 3 immediately
      if (onManualScrollRequest) onManualScrollRequest();
      return;
    }
    if (isBlending) return;
    setIsBlending(true);

    // Smoothly dissolve the prompt text as requested
    if (promptRef.current) {
      gsap.to(promptRef.current, {
        autoAlpha: 0,
        y: -14,
        scale: 0.96,
        duration: 0.5,
        ease: 'power2.in',
        overwrite: true,
        force3D: true,
        onComplete: () => {
          setShowPrompt(false);
        },
      });
    }

    // Notify parent to reveal subsequent pages & enable smooth scroll
    if (onOpen) onOpen();

    // Smooth GPU-accelerated blend transition adhering to PRD mandates
    gsap.to(img1Ref.current, {
      autoAlpha: 0,
      duration: 1.4,
      ease: 'power2.inOut',
      force3D: true,
      onComplete: () => {
        // Completely remove img1 from DOM after blend finishes
        setIsRemoved(true);
        if (onSecondImageVisible) {
          onSecondImageVisible();
        }
      },
    });
  };

  return (
    <div
      onClick={handlePageClick}
      className="relative w-full h-full min-h-[100dvh] md:min-h-[100cqh] overflow-hidden select-none gpu-layer cursor-pointer"
      aria-label="Opening Page"
    >
      {/* Underlying Image: img2 (Base Layer) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden gpu-layer z-0">
        <img
          src={img2}
          alt="Wedding Backdrop Revealed"
          className="w-full h-full object-cover pointer-events-none select-none gpu-layer"
          draggable={false}
          decoding="async"
        />
      </div>

      {/* Top Image: img1 (Overlaid on img2, fades/blends out on click then removed) */}
      {!isRemoved && (
        <div
          ref={img1Ref}
          className="absolute inset-0 w-full h-full overflow-hidden gpu-layer z-10"
        >
          <img
            src={img1}
            alt="Wedding Cover"
            className="w-full h-full object-cover pointer-events-none select-none gpu-layer"
            draggable={false}
            decoding="async"
          />
        </div>
      )}

      {/* "Tap to Illuminate the Celebrations of Sakshi and Satyam." Prompt Overlay */}
      {showPrompt && (
        <div
          ref={promptRef}
          className="absolute top-[7%] sm:top-[8%] md:top-[7%] inset-x-0 flex flex-col items-center justify-center pointer-events-none select-none z-20 px-6 text-center gpu-layer"
        >
          {/* Top White Divider */}
          <img
            ref={addPromptRef}
            src={whiteDividerImg}
            alt="Ornamental Divider"
            className="w-[150px] sm:w-[175px] md:w-[155px] h-auto object-contain -mb-3 opacity-95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] gpu-layer"
            draggable={false}
          />

          <p className="font-cormorant text-[27px] sm:text-[31px] md:text-[26px] font-medium leading-[1.18] tracking-[0.02em] text-[#faf6ee] drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
            <span ref={addPromptRef} className="block gpu-layer">Tap to Illuminate</span>
            <span ref={addPromptRef} className="block italic gpu-layer">the Celebrations of</span>
            <span ref={addPromptRef} className="block gpu-layer">
              Sakshi <span className="italic">and</span> Satyam.
            </span>
          </p>

          {/* Bottom White Divider */}
          <img
            ref={addPromptRef}
            src={whiteDividerImg}
            alt="Ornamental Divider"
            className="w-[150px] sm:w-[175px] md:w-[155px] h-auto object-contain -mt-3 opacity-95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] gpu-layer"
            draggable={false}
          />
        </div>
      )}
    </div>
  );
}
