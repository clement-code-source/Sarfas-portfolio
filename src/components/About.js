import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const statement =
  'I’m a designer who genuinely loves what I do. For the past few years, I’ve been helping brands bring their ideas to life through visuals that actually speak.';

const brands = [
  'ABC Group', 'Bebeto Solutions', 'Granitogres', 'Majlis Restaurant', 'Vdad Holidays',
  'Abcademy', 'Travelogue International', 'ABC Emporio', 'ABC Experia', 'The Campaigner',
  'ABC My Home', 'Azyan Digital Marketing', 'ARP Wedding Company', 'Aneikas Perfumes',
];

export default function About() {
  const statementRef = useRef(null);

  // Words brighten as the statement is scrolled through
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about__word',
        { opacity: 0.28 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: statementRef.current, start: 'top 80%', end: 'bottom 82%', scrub: 0.3 },
        }
      );
    }, statementRef);

    // Trigger positions are measured once, so re-measure whenever the page
    // changes height (fonts loading, the gallery expanding, live edits).
    let timer;
    let height = document.body.offsetHeight;
    const observer = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return;
      height = document.body.offsetHeight;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    observer.observe(document.body);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section className="about section on-burgundy" id="about">
      <div className="container">
        <h2 className="about__statement" ref={statementRef}>
          {statement.split(' ').map((word, i) => (
            <React.Fragment key={i}>
              <span className="about__word">{word}</span>{' '}
            </React.Fragment>
          ))}
        </h2>
        <div className="about__more" data-reveal>
          <p>
            I enjoy the little details: choosing the right font, playing with layout, finding the
            perfect balance. Whether it’s a logo, a poster, or a full brand identity, I put my heart
            into it.
          </p>
          <p>
            When I’m not designing, I’m probably exploring new styles, reworking old ideas, or just
            soaking in inspiration from the world around me.
          </p>
        </div>
        <div className="about__brands" data-reveal>
          <h3>Brands I’ve designed for</h3>
          <ul>
            {brands.map((brand) => (
              <li key={brand}>{brand}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
