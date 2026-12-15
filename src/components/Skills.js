import React, { useRef, useState } from 'react';
import './Skills.css';

const CHATGPT_PATH =
  'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z';

function ToolMark({ id }) {
  return (
    <span className="skills__mark" aria-hidden="true">
      {id === 'chatgpt' ? (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d={CHATGPT_PATH} />
        </svg>
      ) : (
        id[0].toUpperCase() + id[1]
      )}
    </span>
  );
}

const skills = [
  {
    id: 'ps',
    name: 'Photoshop',
    fullName: 'Adobe Photoshop',
    description:
      'My primary tool for image manipulation, key visuals, and detailed raster artwork. I use Photoshop to blend photography, texture, lighting, and typography into expressive posters and realistic brand mockups.',
    highlights: [
      'Poster compositions, album/campaign key visuals & creative retouching',
      'Realistic packaging, apparel & stationery mockups for brand presentations',
      'Non-destructive masking, smart objects & layered color grading',
    ],
  },
  {
    id: 'ai',
    name: 'Illustrator',
    fullName: 'Adobe Illustrator',
    description:
      'Where brand identities take shape. I rely on Illustrator for crisp, infinitely scalable vector craft, from geometric logo marks and custom lettering to complete visual identity systems.',
    highlights: [
      'Logo marks, wordmarks, monograms & custom icon sets',
      'Full brand identity suites, vector patterns & packaging dielines',
      'Precision bezier curves, grid construction & print-ready exports',
    ],
  },
  {
    id: 'lr',
    name: 'Lightroom',
    fullName: 'Adobe Lightroom',
    description:
      'Used to bring a cohesive visual mood to photography and campaign imagery. Lightroom lets me fine-tune light, contrast, and color harmony so visuals match a brand’s exact tone.',
    highlights: [
      'Consistent color palettes and tonal grading across photo sets',
      'Exposure, dynamic range, shadow/highlight & skin-tone balancing',
      'Custom presets for unified editorial and social visual feeds',
    ],
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    fullName: 'ChatGPT',
    description:
      'A creative thinking partner in my workflow for rapid concept exploration, brand naming, copywriting angles, and structuring clear design presentations for clients.',
    highlights: [
      'Brainstorming brand concepts, taglines, names & visual metaphors',
      'Drafting creative briefs, client pitch decks & project storytelling',
      'Exploring prompt directions and speeding up research workflows',
    ],
  },
  {
    id: 'id',
    name: 'InDesign',
    fullName: 'Adobe InDesign',
    description:
      'Built for structured typography and multi-page storytelling. I use InDesign whenever a project needs disciplined grids, balanced whitespace, and print-ready precision.',
    highlights: [
      'Brand guidelines books, lookbooks, brochures & editorial spreads',
      'Master pages, paragraph/character styles & Swiss-style layout grids',
      'CMYK preflight checks, bleeds, margins & press-ready PDF packaging',
    ],
  },
];

export default function Skills() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef([]);
  const skill = skills[selected];

  const handleKeyDown = (e) => {
    const last = skills.length - 1;
    const next = {
      ArrowDown: selected === last ? 0 : selected + 1,
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowUp: selected === 0 ? last : selected - 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSelected(next);
    tabs.current[next].focus();
  };

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <h2 className="section__title" data-reveal>Tools I work with</h2>
        <div className="skills__layout" data-reveal>
          <div className="skills__tabs" role="tablist" aria-label="Tools" onKeyDown={handleKeyDown}>
            {skills.map((item, i) => (
              <button
                key={item.id}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`skill-tab-${item.id}`}
                aria-selected={i === selected}
                aria-controls="skill-panel"
                tabIndex={i === selected ? 0 : -1}
                className="skills__tab"
                onClick={() => setSelected(i)}
              >
                <ToolMark id={item.id} />
                <span className="skills__name">{item.name}</span>
              </button>
            ))}
          </div>
          <div
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`skill-tab-${skill.id}`}
            tabIndex={0}
            className="skills__panel on-burgundy"
          >
            <div className="skills__content" key={skill.id}>
              <h3>{skill.fullName}</h3>
              <p>{skill.description}</p>
              <ul>
                {skill.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
