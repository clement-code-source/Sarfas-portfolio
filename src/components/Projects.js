import React, { useMemo, useState } from 'react';
import Masonry from './Masonry';
import './Projects.css';

// [image number, width, height, title, client, category]. The first 12 are shown up front.
const work = [
  [31, 480, 604, 'Perfume campaign', 'Aneikas Perfumes', 'Social media'],
  [10, 409, 541, 'Quality is our identity', 'ABC Group', 'Social media'],
  [46, 1100, 640, 'Carry bag and gift box', 'ABC Group', 'Print'],
  [5, 385, 478, 'The art of stylish simplicity', 'ABC Group', 'Social media'],
  [40, 1072, 735, 'Malayalam slogan lettering', 'ABC Group', 'Branding'],
  [33, 409, 507, 'Iftar feast', 'Majlis Restaurant', 'Social media'],
  [42, 1100, 582, 'Magazine spread', 'Bebeto Solutions', 'Print'],
  [18, 372, 497, 'Two Windows film poster', 'Bebeto Solutions', 'Social media'],
  [36, 385, 509, 'Iftar Night', 'Shopprix', 'Social media'],
  [45, 1100, 640, 'Business card', 'ABC Experia', 'Print'],
  [14, 464, 464, 'Wood-finish windows', 'Bebeto Solutions', 'Social media'],
  [8, 410, 507, 'Outdoor tiles', 'ABC Group', 'Social media'],
  [44, 1100, 560, 'Invitation cards', 'ABC Group', 'Print'],
  [6, 384, 478, 'Monsoon shower', 'ABC Group', 'Social media'],
  [23, 384, 477, 'Financial accounting diploma', 'Abcademy', 'Social media'],
  [41, 642, 437, 'Newspaper front page', 'ABC Group', 'Branding'],
  [19, 396, 528, 'Window strength campaign', 'Bebeto Solutions', 'Social media'],
  [43, 1100, 574, 'Flyer', 'ABC Emporio', 'Print'],
  [9, 385, 509, 'Marble basin', 'ABC Group', 'Social media'],
  [38, 409, 541, 'Biriyani happy hours', 'Kayalum Kadalum', 'Social media'],
  [47, 642, 451, 'Facebook launch post', 'ABC Group', 'Branding'],
  [27, 409, 541, 'Career courses', 'Abcademy', 'Social media'],
  [35, 410, 507, 'Kerala Piravi greeting', 'Abcademy', 'Social media'],
  [7, 409, 507, 'Marble slab', 'ABC Group', 'Social media'],
  [32, 385, 478, 'Chicken soup', 'Majlis Restaurant', 'Social media'],
  [15, 371, 461, 'Soundproof windows', 'Bebeto Solutions', 'Social media'],
  [29, 410, 508, 'Graphic design diploma', 'Abcademy', 'Social media'],
  [34, 384, 478, 'Easter dining', 'Majlis Restaurant', 'Social media'],
  [11, 384, 477, 'Wood-look floor tile', 'ABC Group', 'Social media'],
  [37, 384, 477, 'Kerala Piravi greeting', 'Bebeto Solutions', 'Social media'],
  [16, 395, 490, 'Termite-proof doors', 'Bebeto Solutions', 'Social media'],
  [28, 384, 477, 'Retail management diploma', 'Abcademy', 'Social media'],
].map(([n, width, height, title, client, category]) => ({
  id: `work-${n}`,
  img: `${process.env.PUBLIC_URL}/work/work_${String(n).padStart(2, '0')}.webp`,
  width,
  height,
  title,
  description: client,
  alt: `${title}, ${client}`,
  category,
}));

const filters = ['All', 'Social media', 'Branding', 'Print'];
const INITIAL = 12;

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState(false);

  const matching = useMemo(
    () => (filter === 'All' ? work : work.filter((item) => item.category === filter)),
    [filter]
  );
  const visible = useMemo(
    () => (expanded ? matching : matching.slice(0, INITIAL)),
    [matching, expanded]
  );

  const choose = (next) => {
    setFilter(next);
    setExpanded(false);
  };

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="projects__header" data-reveal>
          <h2 className="section__title">Selected work</h2>
          <div className="projects__filters" role="group" aria-label="Filter work">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                className="projects__filter"
                aria-pressed={filter === name}
                onClick={() => choose(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <Masonry
          items={visible}
          columnWidth={270}
          gap={20}
          radius={30}
          animateFrom="bottom"
          blurToFocus={false}
          hoverEffect="zoom"
          captions="hover"
          lightbox
          draggable={false}
        />
        {visible.length < matching.length && (
          <div className="projects__more">
            <button type="button" className="btn" onClick={() => setExpanded(true)}>
              Show all {matching.length} pieces
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
