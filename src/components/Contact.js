import React from 'react';
import './Contact.css';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
  };

  return (
    <section className="contact section" id="contact">
      <div className="contact__container">
        <div className="contact__info" data-aos="fade-right" data-aos-duration="800">
          <p className="section__label">Get In Touch</p>
          <h2 className="section__title">Let's work<br />together</h2>
          <div className="divider"></div>
          <p className="contact__description">
            Have a project in mind or just want to say hello? Feel free to reach out.
            I'm always open to discussing new opportunities and creative ideas.
          </p>
          <div className="contact__details">
            <div className="contact__detail">
              <span className="contact__detail-label">Email</span>
              <a href="mailto:hello@sarfas.com">hello@sarfas.com</a>
            </div>
            <div className="contact__detail">
              <span className="contact__detail-label">Location</span>
              <span>India</span>
            </div>
          </div>
          <div className="contact__socials">
            <a href="#" className="social-link" aria-label="GitHub">GitHub</a>
            <a href="#" className="social-link" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" className="social-link" aria-label="Twitter">Twitter</a>
            <a href="#" className="social-link" aria-label="Instagram">Instagram</a>
          </div>
        </div>
        <form className="contact__form card" onSubmit={handleSubmit} data-aos="fade-left" data-aos-duration="800" data-aos-delay="150">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Your name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="your@email.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Tell me about your project..." required></textarea>
          </div>
          <button type="submit" className="btn-primary btn-full">Send Message</button>
        </form>
      </div>
    </section>
  );
}
