import React, { useState } from 'react';
import './Skills.css';

function BrandIcon({ type, size = 44 }) {
  switch (type) {
    case 'ps':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#001E36" />
          <text
            x="24"
            y="31.5"
            textAnchor="middle"
            fill="#31A8FF"
            fontFamily="'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif"
            fontSize="22"
            fontWeight="700"
            letterSpacing="-0.5"
          >
            Ps
          </text>
        </svg>
      );
    case 'ai':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#330000" />
          <text
            x="24"
            y="31.5"
            textAnchor="middle"
            fill="#FF9A00"
            fontFamily="'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif"
            fontSize="22"
            fontWeight="700"
            letterSpacing="-0.5"
          >
            Ai
          </text>
        </svg>
      );
    case 'lr':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#001E36" />
          <text
            x="24"
            y="31.5"
            textAnchor="middle"
            fill="#31A8FF"
            fontFamily="'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif"
            fontSize="22"
            fontWeight="700"
            letterSpacing="-0.5"
          >
            Lr
          </text>
        </svg>
      );
    case 'chatgpt':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#10A37F" />
          <g transform="translate(10, 10) scale(1.1667)">
            <path
              fill="#FFFFFF"
              d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
            />
          </g>
        </svg>
      );
    case 'id':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="10" fill="#49021F" />
          <text
            x="24"
            y="31.5"
            textAnchor="middle"
            fill="#FF3366"
            fontFamily="'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif"
            fontSize="22"
            fontWeight="700"
            letterSpacing="-0.5"
          >
            Id
          </text>
        </svg>
      );
    default:
      return null;
  }
}

const skills = [
  {
    id: 'ps',
    name: 'Photoshop',
    fullName: 'Adobe Photoshop',
    company: 'Adobe Creative Cloud',
    category: 'Raster & Visual Compositing',
    description:
      'My primary tool for image manipulation, key visuals, and detailed raster artwork. I use Photoshop to blend photography, texture, lighting, and typography into expressive posters and realistic brand mockups.',
    highlights: [
      'Poster compositions, album/campaign key visuals & creative retouching',
      'Realistic packaging, apparel & stationery mockups for brand presentations',
      'Non-destructive masking, smart objects & layered color grading',
    ],
    tags: ['Compositing', 'Poster Design', 'Mockups', 'Retouching'],
  },
  {
    id: 'ai',
    name: 'Illustrator',
    fullName: 'Adobe Illustrator',
    company: 'Adobe Creative Cloud',
    category: 'Vector Graphics & Brand Identity',
    description:
      'Where brand identities take shape. I rely on Illustrator for crisp, infinitely scalable vector craft—from geometric logo marks and custom lettering to complete visual identity systems.',
    highlights: [
      'Logo marks, wordmarks, monograms & custom icon sets',
      'Full brand identity suites, vector patterns & packaging dielines',
      'Precision bezier curves, grid construction & print-ready exports',
    ],
    tags: ['Logo Design', 'Vector Art', 'Typography', 'Brand Systems'],
  },
  {
    id: 'lr',
    name: 'Lightroom',
    fullName: 'Adobe Lightroom',
    company: 'Adobe Creative Cloud',
    category: 'Color Grading & Photography',
    description:
      'Used to bring a cohesive visual mood to photography and campaign imagery. Lightroom lets me fine-tune light, contrast, and color harmony so visuals match a brand’s exact tone.',
    highlights: [
      'Consistent color palettes and tonal grading across photo sets',
      'Exposure, dynamic range, shadow/highlight & skin-tone balancing',
      'Custom presets for unified editorial and social visual feeds',
    ],
    tags: ['Color Grading', 'Tone Curves', 'Presets', 'Photo Editing'],
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    fullName: 'ChatGPT',
    company: 'OpenAI',
    category: 'AI Ideation & Creative Workflow',
    description:
      'A creative thinking partner in my workflow for rapid concept exploration, brand naming, copywriting angles, and structuring clear design presentations for clients.',
    highlights: [
      'Brainstorming brand concepts, taglines, names & visual metaphors',
      'Drafting creative briefs, client pitch decks & project storytelling',
      'Exploring prompt directions and speeding up research workflows',
    ],
    tags: ['Ideation', 'Brand Copy', 'Prompting', 'Workflow'],
  },
  {
    id: 'id',
    name: 'InDesign',
    fullName: 'Adobe InDesign',
    company: 'Adobe Creative Cloud',
    category: 'Editorial & Print Layout',
    description:
      'Built for structured typography and multi-page storytelling. I use InDesign whenever a project needs disciplined grids, balanced whitespace, and print-ready precision.',
    highlights: [
      'Brand guidelines books, lookbooks, brochures & editorial spreads',
      'Master pages, paragraph/character styles & Swiss-style layout grids',
      'CMYK preflight checks, bleeds, margins & press-ready PDF packaging',
    ],
    tags: ['Editorial Layout', 'Brand Books', 'Grid Systems', 'Print Prep'],
  },
];

export default function Skills() {
  const [selectedId, setSelectedId] = useState(skills[0].id);
  const selectedSkill = skills.find((s) => s.id === selectedId) || skills[0];

  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = skills[(index + 1) % skills.length];
      setSelectedId(next.id);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = skills[(index - 1 + skills.length) % skills.length];
      setSelectedId(prev.id);
    }
  };

  return (
    <section className="skills section section--alt" id="skills">
      <div className="skills__container">
        <p className="section__label" data-aos="fade-up">What I Do</p>
        <h2 className="section__title" data-aos="fade-up" data-aos-delay="100">
          Skills & Technologies
        </h2>
        <div className="divider center" data-aos="fade-up" data-aos-delay="150"></div>

        <div className="skills__layout" data-aos="fade-up" data-aos-delay="200">
          {/* Vertical Side Rail of Company Icons */}
          <div
            className="skills__sidebar"
            role="tablist"
            aria-label="Software skills"
            aria-orientation="vertical"
          >
            {skills.map((skill, index) => {
              const isSelected = skill.id === selectedId;
              return (
                <button
                  key={skill.id}
                  type="button"
                  role="tab"
                  id={`skill-tab-${skill.id}`}
                  aria-selected={isSelected}
                  aria-controls={`skill-panel-${skill.id}`}
                  className={`skills__item ${isSelected ? 'skills__item--active' : ''}`}
                  onClick={() => setSelectedId(skill.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                >
                  <span className="skills__item-icon">
                    <BrandIcon type={skill.id} size={42} />
                  </span>
                  <span className="skills__item-meta">
                    <span className="skills__item-name">{skill.name}</span>
                    <span className="skills__item-company">{skill.company}</span>
                  </span>
                  <span className="skills__item-arrow" aria-hidden="true">→</span>
                </button>
              );
            })}
          </div>

          {/* Detail Explanation Box for the Selected Skill */}
          <div
            key={selectedSkill.id}
            id={`skill-panel-${selectedSkill.id}`}
            role="tabpanel"
            aria-labelledby={`skill-tab-${selectedSkill.id}`}
            className="skills__detail card"
          >
            <div className="skills__detail-header">
              <div className="skills__detail-icon">
                <BrandIcon type={selectedSkill.id} size={56} />
              </div>
              <div>
                <p className="skills__detail-meta">
                  {selectedSkill.company} · {selectedSkill.category}
                </p>
                <h3 className="skills__detail-title">{selectedSkill.fullName}</h3>
              </div>
            </div>

            <p className="skills__detail-description">{selectedSkill.description}</p>

            <div className="skills__detail-section">
              <h4 className="skills__detail-subtitle">How I Use It</h4>
              <ul className="skills__detail-list">
                {selectedSkill.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="skills__detail-tags">
              {selectedSkill.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
