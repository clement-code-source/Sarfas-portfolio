import React from 'react';
import './Experience.css';

const history = [
  { years: '2025', role: 'Graphic designer', place: 'Freelance' },
  { years: '2022–25', role: 'Graphic designer', place: 'ABC Group' },
  { years: '2021–22', role: 'Graphic designer', place: 'Freelance' },
  { years: '2020–21', role: 'Studied graphic design', place: 'Sree Sankaracharya' },
];

export default function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <h2 className="section__title" data-reveal>Experience</h2>
        <ol className="experience__list">
          {history.map((item) => (
            <li className="experience__row" key={item.years} data-reveal>
              <span className="experience__years">{item.years}</span>
              <span className="experience__place">{item.place}</span>
              <span className="experience__role">{item.role}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
