import React from 'react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">SARFAS</a>
            <p className="footer__tagline">Creative Developer & Designer</p>
          </div>
          <div className="footer__links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
          <button className="footer__back-to-top" onClick={scrollToTop} aria-label="Back to top">
            ↑
          </button>
        </div>
        <div className="footer__divider"></div>
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} Sarfas. All rights reserved.
          </p>
          <p className="footer__credit">
            Designed & built with passion
          </p>
        </div>
      </div>
    </footer>
  );
}
