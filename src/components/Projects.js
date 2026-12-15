import React from 'react';
import Masonry from './Masonry';
import './Projects.css';

const base = `${process.env.PUBLIC_URL}/extracted_images`;

const creativeItems = [
  {
    id: 'creative-1',
    img: `${base}/image_03.jpg`,
    width: 1636,
    height: 1988,
    title: 'ABC Group India',
    description: 'Instagram Campaign Showcase',
  },
  {
    id: 'creative-2',
    img: `${base}/image_05.jpg`,
    width: 404,
    height: 496,
    title: 'The Art of Stylish Simplicity',
    description: 'ABC Group — Faucet Creative',
  },
  {
    id: 'creative-3',
    img: `${base}/image_06.jpg`,
    width: 400,
    height: 492,
    title: 'Monsoon Shower Experience',
    description: 'ABC Group — Bathz Creative',
  },
  {
    id: 'creative-4',
    img: `${base}/image_07.jpg`,
    width: 428,
    height: 524,
    title: 'Everlasting Surfaces',
    description: 'ABC Group — Tiles Creative',
  },
  {
    id: 'creative-5',
    img: `${base}/image_08.jpg`,
    width: 428,
    height: 524,
    title: 'Outdoor Living Spaces',
    description: 'ABC Group — Architectural Creative',
  },
  {
    id: 'creative-6',
    img: `${base}/image_09.jpg`,
    width: 404,
    height: 528,
    title: 'Crafted Harmony',
    description: 'ABC Group — Basin Creative',
  },
  {
    id: 'creative-7',
    img: `${base}/image_10.jpg`,
    width: 428,
    height: 556,
    title: 'Quality Is Our Identity',
    description: 'ABC Group — Brand Statement',
  },
  {
    id: 'creative-8',
    img: `${base}/image_13.jpg`,
    width: 1028,
    height: 1168,
    title: 'Bebeto Solutions',
    description: 'Instagram Campaign Feed',
  },
  {
    id: 'creative-9',
    img: `${base}/image_14.jpg`,
    width: 496,
    height: 496,
    title: 'Natural Aesthetics',
    description: 'Bebeto Doors & Windows',
  },
];

export default function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="projects__container">
        <div className="projects__header" data-aos="fade-up">
          <h2 className="section__title projects__title">
            Social Media
          </h2>
          <p className="projects__subtitle" data-aos="fade-up" data-aos-delay="100">
            Creatives
          </p>
        </div>
        <div className="divider center" data-aos="fade-up" data-aos-delay="150"></div>
        <div className="projects__masonry-wrap">
          <Masonry
            items={creativeItems}
            columnWidth={300}
            gap={18}
            radius={12}
            animateFrom="bottom"
            hoverEffect="zoom"
            captions="hover"
            lightbox
            draggable
          />
        </div>
      </div>
    </section>
  );
}
