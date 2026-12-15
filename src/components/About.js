import React, { useEffect, useRef } from 'react';
import SpotlightCard from './SpotlightCard';
import './About.css';

export default function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const section = aboutRef.current;
    if (!section) return undefined;

    // Detect when the About section appears to blur the rest of the site's background
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.15) {
            document.body.classList.add('about-active-blur');
          } else if (!entry.isIntersecting || entry.intersectionRatio <= 0.05) {
            document.body.classList.remove('about-active-blur');
          }
        });
      },
      {
        threshold: [0, 0.05, 0.15, 0.3, 0.5, 0.8],
        rootMargin: '-5% 0px -5% 0px',
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      document.body.classList.remove('about-active-blur');
    };
  }, []);

  const handleScrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="about section" id="about" ref={aboutRef}>
      <div className="about__backdrop-blur" aria-hidden="true" />
      <div className="about__container" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        <SpotlightCard
          theme="dark"
          spotlightColor="#ffffff"
          intensity={0.15}
          spotlightSize={280}
          softness={0.7}
          shape="circle"
          borderGlow={0.6}
          proximity={80}
          smoothing={0.3}
          grain={0}
          ambient={false}
          flare
          className="about__spotlight-card"
        >
          <p className="about__card-text">
            a designer who genuinely loves what I do. For the past few years, I’ve been helping brands bring their ideas to life through visuals that actually speak.
          </p>
          <p className="about__card-text">
            I enjoy the little details choosing the right font, playing with layout, finding the perfect balance. Whether it’s a logo, a poster, or a full brand identity, I put my heart into it.
          </p>
          <button
            type="button"
            className="spotlight-card__button"
            onClick={handleScrollToContact}
          >
            Get in touch
          </button>
        </SpotlightCard>
      </div>
    </section>
  );
}
