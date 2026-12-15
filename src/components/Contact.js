import React, { useState } from 'react';
import './Contact.css';

const EMAIL = 'sarfaspp31@gmail.com';
const INSTAGRAM = 'sarf.x.art';

export default function Contact() {
  const [opened, setOpened] = useState(false);

  // There is no server behind this site, so the form hands the message to the
  // visitor's own email app instead of pretending to have sent it.
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Project enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(data.get('message'));
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <section className="contact section on-burgundy" id="contact">
      <div className="container contact__container">
        <div data-reveal>
          <h2 className="section__title">Let’s work together</h2>
          <p className="contact__lead">
            Have a project in mind, or just want to say hello? I’m always open to new ideas.
          </p>
          <ul className="contact__links">
            <li>
              <span>Email</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <span>Instagram</span>
              <a href={`https://www.instagram.com/${INSTAGRAM}/`} target="_blank" rel="noopener noreferrer">
                @{INSTAGRAM}
              </a>
            </li>
          </ul>
        </div>
        <form className="contact__form" onSubmit={handleSubmit} data-reveal>
          <label htmlFor="name">Your name</label>
          <input type="text" id="name" name="name" autoComplete="name" required />
          <label htmlFor="message">What are you working on?</label>
          <textarea id="message" name="message" rows="6" required />
          <button type="submit" className="btn btn--solid">Write the email</button>
          <p className="contact__note" role="status">
            {opened
              ? `Your email app should now be open with the message ready to send. If it isn’t, write to ${EMAIL}.`
              : 'Opens your email app with the message filled in.'}
          </p>
        </form>
      </div>
    </section>
  );
}
