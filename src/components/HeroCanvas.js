import React, { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { Observer } from 'gsap/Observer';
import './HeroCanvas.css';

gsap.registerPlugin(Observer);

// ============================================================================
// CONFIGURATION CONSTANTS — Tweak speeds, durations & strengths easily here
// ============================================================================
export const HERO_CONFIG = {
  // --- Parallax Strengths ---
  PARALLAX_GLOW_MAX: 30, // Background glow movement WITH mouse (px)
  PARALLAX_TEXT_MAX: 20, // "Hi, I'm" and "SARFAS" movement OPPOSITE to mouse (px)
  PARALLAX_PHOTO_MAX: 10, // Photo movement WITH mouse (px)
  PARALLAX_PHOTO_TILT_Y: 4, // Photo 3D tilt Y (degrees)
  PARALLAX_PHOTO_TILT_X: 3, // Photo 3D tilt X (degrees)
  PARALLAX_LERP: 0.08, // Easing smoothing rate for requestAnimationFrame loop

  // --- Scroll Transition Durations & Easing ---
  TRANSITION_EXIT_DURATION: 1.2, // Hero exit duration (seconds)
  TRANSITION_ENTER_DURATION: 1.2, // Next section enter duration (seconds)
  TRANSITION_OVERLAP: 0.4, // Overlap between hero exit and next section enter (seconds)
  TRANSITION_EASE_EXIT: 'power3.inOut',
  TRANSITION_EASE_ENTER: 'power3.out',
  TRANSITION_DEBOUNCE_MS: 1200, // Lock scroll duration (ms)
};

const FRAME_COUNT = 150;

export default function HeroCanvas() {
  const heroRef = useRef(null);
  const pinnedContentRef = useRef(null);
  const compositionRef = useRef(null);

  // Transition refs (outer wrappers animated by GSAP)
  const textLeftRef = useRef(null);
  const textRightRef = useRef(null);
  const figureStageRef = useRef(null);
  const glowWrapRef = useRef(null);
  const studioLightRef = useRef(null);
  const actionsRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  // Parallax refs (inner wrappers animated by requestAnimationFrame)
  const textLeftInnerRef = useRef(null);
  const textRightInnerRef = useRef(null);
  const figureInnerRef = useRef(null);
  const glowInnerRef = useRef(null);

  // Canvas & Frame Sequence
  const canvasRef = useRef(null);
  const framesRef = useRef([]);
  const fallbackImgRef = useRef(null);
  const currentFrameRef = useRef(0);

  // State refs for lock and active section (no re-renders)
  const isHeroActiveRef = useRef(true);
  const isTransitioningRef = useRef(false);
  const timelineRef = useRef(null);

  // Studio light & mouse parallax state
  const mousePosRef = useRef({
    current: { x: 0, y: 0, nx: 0, ny: 0 },
    target: { x: 0, y: 0, nx: 0, ny: 0 },
  });
  const rafId = useRef(null);
  const isHoveredRef = useRef(false);

  // --------------------------------------------------------------------------
  // Canvas Rendering (sharp 2x DPR buffer, transparent background)
  // --------------------------------------------------------------------------
  const renderFrame = useCallback((frameIdx) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Clear canvas so text behind stays visible
    ctx.clearRect(0, 0, w, h);

    let img = framesRef.current[frameIdx];
    if (!img || !img.complete || img.naturalWidth === 0) {
      img = fallbackImgRef.current;
    }

    if (img && img.complete && img.naturalWidth > 0) {
      const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const drawX = (w - drawW) / 2;
      const drawY = h - drawH; // Anchor figure to bottom of stage

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    }
  }, []);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.max(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    renderFrame(currentFrameRef.current);
  }, [renderFrame]);

  // Preload frame cutout sequence + fallback portrait image
  useEffect(() => {
    const fallback = new Image();
    fallback.src = `${process.env.PUBLIC_URL}/images/portrait.webp`;
    fallback.onload = () => {
      renderFrame(0);
    };
    fallbackImgRef.current = fallback;

    const frames = [];
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const num = String(i).padStart(3, '0');
      const img = new Image();
      img.src = `${process.env.PUBLIC_URL}/frames-cutout/frame_${num}.webp`;
      img.onload = () => {
        if (i === 1) renderFrame(0);
      };
      frames.push(img);
    }
    framesRef.current = frames;

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [renderFrame, resizeCanvas]);

  // --------------------------------------------------------------------------
  // GSAP Entrance & One-Scroll Transition to Next Section (#about)
  // --------------------------------------------------------------------------
  useEffect(() => {
    const heroEl = heroRef.current;
    const figure = figureStageRef.current;
    const textLeft = textLeftRef.current;
    const textRight = textRightRef.current;
    const actions = actionsRef.current;
    const indicator = scrollIndicatorRef.current;
    const glowWrap = glowWrapRef.current;
    const studioLight = studioLightRef.current;
    const pinnedContent = pinnedContentRef.current;
    const aboutEl = document.getElementById('about');

    if (!heroEl || !figure || !textLeft || !textRight) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Initial Page Load Entrance Animation
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        const tlIntro = gsap.timeline();
        tlIntro.fromTo(
          textLeft,
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.0, ease: 'power3.out' }
        );
        tlIntro.fromTo(
          textRight,
          { x: 50, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.0, ease: 'power3.out' },
          '-=0.9'
        );
        tlIntro.fromTo(
          figure,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' },
          '-=0.9'
        );
        if (actions) {
          tlIntro.fromTo(
            actions,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
            '-=0.7'
          );
        }
        if (indicator) {
          tlIntro.fromTo(
            indicator,
            { opacity: 0 },
            { opacity: 1, duration: 0.8, ease: 'power3.out' },
            '-=0.6'
          );
        }
      }
    }, heroRef);

    // 2. Master Transition Timeline (Hero Exit -> Next Section Enter)
    const EXIT_DUR = HERO_CONFIG.TRANSITION_EXIT_DURATION;
    const ENTER_DUR = HERO_CONFIG.TRANSITION_ENTER_DURATION;
    const OVERLAP = HERO_CONFIG.TRANSITION_OVERLAP;
    const enterStart = EXIT_DUR - OVERLAP;

    const aboutChildren = aboutEl
      ? aboutEl.querySelectorAll('.about__container, .spotlight-card, .about__spotlight-card')
      : [];

    const masterTl = gsap.timeline({
      paused: true,
      onStart: () => {
        isTransitioningRef.current = true;
        if (pinnedContent) {
          pinnedContent.classList.add('hero__pinned-content--locked');
        }
      },
      onComplete: () => {
        isHeroActiveRef.current = false;
        isTransitioningRef.current = false;
        if (pinnedContent) {
          pinnedContent.classList.remove('hero__pinned-content--locked');
        }
      },
      onReverseComplete: () => {
        isHeroActiveRef.current = true;
        isTransitioningRef.current = false;
        if (pinnedContent) {
          pinnedContent.classList.remove('hero__pinned-content--locked');
        }
      },
    });

    if (prefersReducedMotion) {
      // Reduced motion: quick simple fade transition
      masterTl.to(pinnedContent, { opacity: 0, duration: 0.4, ease: 'power2.inOut' }, 0);
      if (aboutEl) {
        masterTl.fromTo(aboutEl, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.inOut' }, 0.3);
      }
      const scrollObj = { y: 0 };
      masterTl.to(
        scrollObj,
        {
          y: () => (aboutEl ? aboutEl.offsetTop : window.innerHeight),
          duration: 0.4,
          ease: 'power2.inOut',
          onUpdate: () => window.scrollTo(0, scrollObj.y),
        },
        0.2
      );
    } else {
      // --- Hero Exit Animation (~1.2s, ease "power3.inOut") ---
      // Photo: moves back (scale 1 -> 0.8, y -> -40px, opacity 1 -> 0, blur 0 -> 6px)
      masterTl.to(
        figure,
        {
          scale: 0.8,
          y: -40,
          opacity: 0,
          filter: 'blur(6px)',
          duration: EXIT_DUR,
          ease: HERO_CONFIG.TRANSITION_EASE_EXIT,
        },
        0
      );

      // "Hi, I'm": slides left and fades out (x -> -120px, opacity -> 0)
      masterTl.to(
        textLeft,
        {
          x: -120,
          opacity: 0,
          duration: EXIT_DUR,
          ease: HERO_CONFIG.TRANSITION_EASE_EXIT,
        },
        0
      );

      // "SARFAS": slides right and fades out (x -> 120px, opacity -> 0)
      masterTl.to(
        textRight,
        {
          x: 120,
          opacity: 0,
          duration: EXIT_DUR,
          ease: HERO_CONFIG.TRANSITION_EASE_EXIT,
        },
        0
      );

      // Background glow & studio light dims
      if (glowWrap) {
        masterTl.to(
          glowWrap,
          {
            opacity: 0,
            duration: EXIT_DUR,
            ease: HERO_CONFIG.TRANSITION_EASE_EXIT,
          },
          0
        );
      }
      if (studioLight) {
        masterTl.to(
          studioLight,
          {
            opacity: 0,
            duration: EXIT_DUR,
            ease: HERO_CONFIG.TRANSITION_EASE_EXIT,
          },
          0
        );
      }

      // Actions & indicator fade out
      if (actions) {
        masterTl.to(
          actions,
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: HERO_CONFIG.TRANSITION_EASE_EXIT,
          },
          0
        );
      }
      if (indicator) {
        masterTl.to(
          indicator,
          {
            opacity: 0,
            y: 15,
            duration: 0.8,
            ease: HERO_CONFIG.TRANSITION_EASE_EXIT,
          },
          0
        );
      }

      // Frame-sequence animation in sync with transition
      const frameObj = { frame: 0 };
      masterTl.to(
        frameObj,
        {
          frame: FRAME_COUNT - 1,
          duration: EXIT_DUR,
          ease: HERO_CONFIG.TRANSITION_EASE_EXIT,
          onUpdate: () => {
            const idx = Math.min(Math.floor(frameObj.frame), FRAME_COUNT - 1);
            if (idx !== currentFrameRef.current) {
              currentFrameRef.current = idx;
              renderFrame(idx);
            }
          },
        },
        0
      );

      // Window scroll to next section
      const scrollObj = { y: 0 };
      masterTl.to(
        scrollObj,
        {
          y: () => (aboutEl ? aboutEl.offsetTop : window.innerHeight),
          duration: EXIT_DUR,
          ease: HERO_CONFIG.TRANSITION_EASE_EXIT,
          onUpdate: () => {
            window.scrollTo(0, scrollObj.y);
          },
        },
        0.2
      );

      // --- Next Section Enter Animation (overlaps exit by ~0.4s) ---
      // Fades in and rises slowly (y: 80px -> 0, opacity: 0 -> 1, 1.2s, ease "power3.out")
      if (aboutEl) {
        masterTl.fromTo(
          aboutEl,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: ENTER_DUR,
            ease: HERO_CONFIG.TRANSITION_EASE_ENTER,
          },
          enterStart
        );
      }

      // Children staggering in by 0.1s
      if (aboutChildren.length > 0) {
        masterTl.fromTo(
          aboutChildren,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: HERO_CONFIG.TRANSITION_EASE_ENTER,
          },
          enterStart + 0.1
        );
      }
    }

    timelineRef.current = masterTl;

    // Check if user reloaded page while already scrolled down past hero
    if (window.scrollY > 80) {
      isHeroActiveRef.current = false;
      masterTl.progress(1);
    }

    // Forward & Reverse Transition Triggers
    const triggerForward = () => {
      if (isTransitioningRef.current || !isHeroActiveRef.current) return;
      if (timelineRef.current) {
        timelineRef.current.play();
      }
    };

    const triggerReverse = () => {
      if (isTransitioningRef.current || isHeroActiveRef.current) return;
      if (pinnedContent) {
        pinnedContent.classList.add('hero__pinned-content--locked');
      }
      if (timelineRef.current) {
        timelineRef.current.reverse();
      }
    };

    // 3. Observer Plugin Integration for Unified Gesture Detection
    const observer = Observer.create({
      target: window,
      type: 'wheel,touch,pointer',
      tolerance: 10,
      preventDefault: false,
      onDown: () => {
        // DeltaY > 0: user scrolled down
        if (isTransitioningRef.current) return;
        if (isHeroActiveRef.current && window.scrollY <= 20) {
          triggerForward();
        }
      },
      onUp: () => {
        // DeltaY < 0: user scrolled up
        if (isTransitioningRef.current) return;
        const aboutTop = aboutEl ? aboutEl.offsetTop : window.innerHeight;
        if (!isHeroActiveRef.current && window.scrollY <= aboutTop + 15) {
          triggerReverse();
        }
      },
    });

    // 4. Strict Lock & Single Gesture Wheel / Keyboard Handlers
    const handleWheel = (e) => {
      if (isTransitioningRef.current) {
        e.preventDefault();
        return;
      }

      if (isHeroActiveRef.current && window.scrollY <= 15) {
        if (e.deltaY > 12) {
          e.preventDefault();
          triggerForward();
        } else if (e.deltaY < 0) {
          e.preventDefault();
        }
      } else {
        const aboutTop = aboutEl ? aboutEl.offsetTop : window.innerHeight;
        if (window.scrollY <= aboutTop + 10 && e.deltaY < -12) {
          e.preventDefault();
          triggerReverse();
        }
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e) => {
      if (e.touches && e.touches[0]) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e) => {
      if (isTransitioningRef.current) {
        if (e.cancelable) e.preventDefault();
        return;
      }
      if (!e.touches || !e.touches[0]) return;
      const dy = touchStartY - e.touches[0].clientY; // positive = swipe up (scroll down)

      if (isHeroActiveRef.current && window.scrollY <= 15) {
        if (dy > 20) {
          if (e.cancelable) e.preventDefault();
          triggerForward();
        }
      } else {
        const aboutTop = aboutEl ? aboutEl.offsetTop : window.innerHeight;
        if (window.scrollY <= aboutTop + 10 && dy < -20) {
          if (e.cancelable) e.preventDefault();
          triggerReverse();
        }
      }
    };

    const handleKeyDown = (e) => {
      if (isTransitioningRef.current) {
        if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space'].includes(e.code)) {
          e.preventDefault();
        }
        return;
      }

      if (isHeroActiveRef.current && window.scrollY <= 15) {
        if (['ArrowDown', 'PageDown', 'Space'].includes(e.code)) {
          e.preventDefault();
          triggerForward();
        }
      } else {
        const aboutTop = aboutEl ? aboutEl.offsetTop : window.innerHeight;
        if (window.scrollY <= aboutTop + 10 && ['ArrowUp', 'PageUp'].includes(e.code)) {
          e.preventDefault();
          triggerReverse();
        }
      }
    };

    // 5. Handle Anchor Links (Navbar links, Hero CTA buttons)
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');

      if (href === '#about') {
        e.preventDefault();
        if (isHeroActiveRef.current) {
          triggerForward();
        } else {
          window.scrollTo({ top: aboutEl ? aboutEl.offsetTop : window.innerHeight, behavior: 'smooth' });
        }
      } else if (href === '#home') {
        e.preventDefault();
        if (!isHeroActiveRef.current) {
          triggerReverse();
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (href && href !== '#') {
        if (isHeroActiveRef.current && timelineRef.current) {
          timelineRef.current.progress(1);
          isHeroActiveRef.current = false;
          isTransitioningRef.current = false;
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleAnchorClick);

    return () => {
      ctx.revert();
      observer.kill();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleAnchorClick);
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, [renderFrame]);

  // --------------------------------------------------------------------------
  // Mouse Parallax & Studio Light Effect (single requestAnimationFrame loop)
  // --------------------------------------------------------------------------
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const getDefaultPos = () => {
      const rect = heroEl.getBoundingClientRect();
      return {
        x: rect.width * 0.5,
        y: rect.height * 0.38,
        nx: 0,
        ny: 0,
      };
    };

    const initial = getDefaultPos();
    mousePosRef.current = {
      current: { ...initial },
      target: { ...initial },
    };

    heroEl.style.setProperty('--mx', `${initial.x}px`);
    heroEl.style.setProperty('--my', `${initial.y}px`);

    // Disable parallax on touch devices and reduced motion
    if (isTouch || prefersReducedMotion) return;

    const LERP = HERO_CONFIG.PARALLAX_LERP;

    const animateParallax = () => {
      const { current, target } = mousePosRef.current;

      current.x += (target.x - current.x) * LERP;
      current.y += (target.y - current.y) * LERP;
      current.nx += (target.nx - current.nx) * LERP;
      current.ny += (target.ny - current.ny) * LERP;

      // Studio light coordinates
      heroEl.style.setProperty('--mx', `${current.x.toFixed(1)}px`);
      heroEl.style.setProperty('--my', `${current.y.toFixed(1)}px`);

      // Parallax calculations:
      // 1. Background glow: moves WITH mouse, up to 30px
      const glowX = current.nx * HERO_CONFIG.PARALLAX_GLOW_MAX;
      const glowY = current.ny * HERO_CONFIG.PARALLAX_GLOW_MAX;

      // 2. "Hi, I'm" and "SARFAS": move OPPOSITE to mouse, up to 20px
      const textX = -current.nx * HERO_CONFIG.PARALLAX_TEXT_MAX;
      const textY = -current.ny * HERO_CONFIG.PARALLAX_TEXT_MAX;

      // 3. Photo: moves slightly WITH mouse up to 10px + 3D tilt
      const photoX = current.nx * HERO_CONFIG.PARALLAX_PHOTO_MAX;
      const photoY = current.ny * HERO_CONFIG.PARALLAX_PHOTO_MAX;
      const rotY = current.nx * HERO_CONFIG.PARALLAX_PHOTO_TILT_Y;
      const rotX = -current.ny * HERO_CONFIG.PARALLAX_PHOTO_TILT_X;

      // Apply transforms via refs (no React state re-renders)
      if (glowInnerRef.current) {
        glowInnerRef.current.style.transform = `translate3d(${glowX.toFixed(2)}px, ${glowY.toFixed(2)}px, 0)`;
      }
      if (textLeftInnerRef.current) {
        textLeftInnerRef.current.style.transform = `translate3d(${textX.toFixed(2)}px, ${textY.toFixed(2)}px, 0)`;
      }
      if (textRightInnerRef.current) {
        textRightInnerRef.current.style.transform = `translate3d(${textX.toFixed(2)}px, ${textY.toFixed(2)}px, 0)`;
      }
      if (figureInnerRef.current) {
        figureInnerRef.current.style.transform = `translate3d(${photoX.toFixed(2)}px, ${photoY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      rafId.current = requestAnimationFrame(animateParallax);
    };

    rafId.current = requestAnimationFrame(animateParallax);

    const handleMouseMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const nx = Math.max(-1, Math.min(1, (mouseX - centerX) / (centerX || 1)));
      const ny = Math.max(-1, Math.min(1, (mouseY - centerY) / (centerY || 1)));

      mousePosRef.current.target = { x: mouseX, y: mouseY, nx, ny };

      if (!isHoveredRef.current) {
        isHoveredRef.current = true;
        heroEl.style.setProperty('--studio-opacity', '1');
      }
    };

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      heroEl.style.setProperty('--studio-opacity', '1');
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
      heroEl.style.setProperty('--studio-opacity', '0.55');
      const def = getDefaultPos();
      mousePosRef.current.target = def;
    };

    const handleResize = () => {
      if (!isHoveredRef.current) {
        const def = getDefaultPos();
        mousePosRef.current.target = def;
      }
    };

    heroEl.addEventListener('mousemove', handleMouseMove, { passive: true });
    heroEl.addEventListener('mouseenter', handleMouseEnter);
    heroEl.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      heroEl.removeEventListener('mousemove', handleMouseMove);
      heroEl.removeEventListener('mouseenter', handleMouseEnter);
      heroEl.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      {/* Layer 1: Background & glow effects (z-index: 1) */}
      <div className="hero__studio-light" ref={studioLightRef} aria-hidden="true" />
      <div className="hero__ambient-glow-wrap" ref={glowWrapRef} aria-hidden="true">
        <div className="hero__ambient-glow-inner" ref={glowInnerRef} />
      </div>

      {/* Pinned Content Wrapper */}
      <div className="hero__pinned-content" ref={pinnedContentRef}>
        {/* Main Composition: "Hi, I'm" (Left) + Center Photo + "SARFAS" (Right) */}
        <div className="hero__composition" ref={compositionRef}>
          {/* Baseline Grid Row — Both text blocks on the same baseline, behind photo (z-index: 2) */}
          <div className="hero__text-row">
            {/* Left side: "Hi, I'm" — right-aligned, bone #F5F1EA */}
            <div className="hero__text-side hero__text-side--left" ref={textLeftRef}>
              <div className="hero__text-parallax-inner" ref={textLeftInnerRef}>
                <span className="hero__greeting">Hi, I'm</span>
              </div>
            </div>

            {/* Spacer Column matching center photo width */}
            <div className="hero__spacer-col" aria-hidden="true" />

            {/* Right side: "SARFAS" — left-aligned, real h1 for SEO */}
            <div className="hero__text-side hero__text-side--right" ref={textRightRef}>
              <div className="hero__text-parallax-inner" ref={textRightInnerRef}>
                <h1 className="hero__name">SARFAS</h1>
              </div>
            </div>
          </div>

          {/* Center Photo: Canvas Sequence / Portrait — In front of text (z-index: 3) */}
          <div className="hero__figure-stage" ref={figureStageRef}>
            <div className="hero__figure-parallax-inner" ref={figureInnerRef}>
              <canvas ref={canvasRef} className="hero__canvas" />
            </div>
          </div>
        </div>

        {/* Bottom Actions & Scroll Indicator (z-index: 5) */}
        <div className="hero__bottom">
          <div className="hero__actions" ref={actionsRef}>
            <a href="#projects" className="btn-primary">View My Work</a>
            <a href="#contact" className="btn-outline">Get In Touch</a>
          </div>

          <a
            href="#about"
            className="hero__scroll-indicator"
            ref={scrollIndicatorRef}
            aria-label="Scroll to about section"
          >
            <span className="hero__scroll-mouse">
              <span className="hero__scroll-wheel"></span>
            </span>
            <span className="hero__scroll-text">Scroll to explore</span>
          </a>
        </div>
      </div>
    </section>
  );
}
