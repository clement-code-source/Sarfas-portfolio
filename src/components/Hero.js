import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const FRAME_BORDER = 10; // burgundy frame around the portrait, px
const TRIGGER_AT = 4; // how far the page has to scroll to set the animation off, px

/*
 * One scroll plays the whole animation; returning to the top plays it back.
 * Scrolling only starts it. Nothing here intercepts the wheel, touch or
 * keyboard, or moves the page: the stage is position: sticky inside a slightly
 * taller section, which keeps it on screen while the animation runs.
 */
export default function Hero() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const archRef = useRef(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const arch = archRef.current;

    // The burgundy panel starts exactly behind the portrait, then opens to full screen.
    const measure = () => {
      const s = stage.getBoundingClientRect();
      const a = arch.getBoundingClientRect();
      const set = (name, value) => stage.style.setProperty(name, `${Math.max(0, value)}px`);
      set('--panel-top', a.top - s.top - FRAME_BORDER);
      set('--panel-left', a.left - s.left - FRAME_BORDER);
      set('--panel-right', s.right - a.right - FRAME_BORDER);
      set('--panel-bottom', s.bottom - a.bottom - FRAME_BORDER);
      set('--panel-radius', a.width / 2 + FRAME_BORDER);
    };
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(stage);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduced) return;
      const timeline = gsap
        .timeline({ paused: true })
        .to(stage, { '--open': 1, duration: 1.15, ease: 'power3.inOut' }, 0)
        .to('.hero__portrait', { scale: 1.12, duration: 1.5, ease: 'power2.inOut' }, 0)
        .to('.hero__intro', { autoAlpha: 0, duration: 0.2 }, 0.5)
        .fromTo(
          '.hero__detail',
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.09, ease: 'power3.out' },
          0.8
        );

      ScrollTrigger.create({
        trigger: hero,
        start: TRIGGER_AT,
        end: 'bottom top',
        onEnter: () => timeline.timeScale(1).play(),
        onLeaveBack: () => timeline.timeScale(1.3).reverse(),
      });
    }, hero);

    return () => {
      resizeObserver.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero__stage" ref={stageRef}>
        <div className="hero__intro hero__intro--hello">
          <p className="hero__hello">Hi, I’m</p>
        </div>
        <h1 className="hero__name">Sarfas</h1>
        <div className="hero__intro hero__intro--role">
          <p className="hero__role">
            A graphic designer making logos, posters and full brand identities.
          </p>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--solid">View my work</a>
            <a href="#contact" className="btn">Get in touch</a>
          </div>
        </div>

        <div className="hero__panel on-burgundy">
          <div className="hero__arch" ref={archRef}>
            <img
              className="hero__portrait"
              src={`${process.env.PUBLIC_URL}/images/hero-portrait.webp`}
              width="1024"
              height="1400"
              alt="Sarfas, arms crossed, smiling slightly"
            />
          </div>
          <p className="hero__name" aria-hidden="true">Sarfas</p>
          <p className="hero__side hero__side--left hero__detail">I enjoy the little details.</p>
          <ul className="hero__side hero__side--right">
            <li className="hero__detail">Choosing the right font</li>
            <li className="hero__detail">Playing with layout</li>
            <li className="hero__detail">Finding the perfect balance</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
