import React from 'react';
import './Experience.css';

const experiences = [
  {
    year: '2024 — Present',
    role: 'Senior Creative Developer',
    company: 'Company Name',
    description: 'Leading front-end development for client projects, building interactive web experiences with modern frameworks and animation libraries.',
  },
  {
    year: '2023 — 2024',
    role: 'Full-Stack Developer',
    company: 'Company Name',
    description: 'Developed and maintained full-stack applications, implemented CI/CD pipelines, and mentored junior developers.',
  },
  {
    year: '2022 — 2023',
    role: 'UI/UX Designer & Developer',
    company: 'Company Name',
    description: 'Designed and developed responsive web applications, created design systems, and conducted user research and usability testing.',
  },
  {
    year: '2021 — 2022',
    role: 'Junior Web Developer',
    company: 'Company Name',
    description: 'Built responsive websites, collaborated with design teams, and learned modern development practices in an agile environment.',
  },
];

export default function Experience() {
  return (
    <section className="experience section section--alt" id="experience">
      <div className="experience__container">
        <p className="section__label" data-aos="fade-up">My Journey</p>
        <h2 className="section__title" data-aos="fade-up" data-aos-delay="100">
          Experience
        </h2>
        <div className="divider center" data-aos="fade-up" data-aos-delay="150"></div>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div
              className="timeline__item"
              key={index}
              data-aos="fade-right"
              data-aos-delay={index * 100}
              data-aos-duration="700"
            >
              <div className="timeline__marker"></div>
              <div className="timeline__content card">
                <span className="timeline__year">{exp.year}</span>
                <h3 className="timeline__role">{exp.role}</h3>
                <p className="timeline__company">{exp.company}</p>
                <p className="timeline__description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
