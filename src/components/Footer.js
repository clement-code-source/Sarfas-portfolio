import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer on-burgundy">
      <div className="container footer__container">
        <p>© {new Date().getFullYear()} Sarfas, graphic designer</p>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
