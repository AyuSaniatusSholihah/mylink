import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { PROJECTS, buildWhatsAppUrl } from '../data/siteData';
import { CuteIllustration } from './CuteIllustrations';
import './ProjectsSection.css';

const THEME_TO_ILLUSTRATION = {
  sage: 'web',
  teal: 'figma',
  warm: 'proposal',
  rose: 'gift',
};

export default function ProjectsSection({ onRequestService }) {
  const [activeProject, setActiveProject] = useState(null);
  const trackRef = useRef(null);

  const scrollProjects = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 225,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject]);

  const handleOrderSimilar = (project) => {
    setActiveProject(null);
    if (onRequestService) {
      const mapping = {
        'Web Design': 'web-design',
        'Design in Figma': 'design-figma',
        'Dokumen & Layout': 'proposal-sponsor',
        'Kartu Ucapan': 'kartu-ucapan',
      };
      onRequestService(mapping[project.category] || 'web-design');
    }
  };

  return (
    <section className="projects-section" id="my-projek">
      <div className="proj-carousel-wrapper">
        <div className="projects-carousel" ref={trackRef}>
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`project-card project-card--${project.previewTheme}`}
              onClick={() => setActiveProject(project)}
            >
              <div className={`project-card__preview preview--${project.previewTheme}`}>
                <span className="project-card__status">{project.status}</span>
                <CuteIllustration
                  type={THEME_TO_ILLUSTRATION[project.previewTheme] || 'web'}
                  className="project-card__svg"
                />
              </div>

              <div className="project-card__content">
                <span className="project-card__category">{project.category}</span>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__summary">{project.summary}</p>

                <div className="project-card__tools">
                  {project.tools.map((tool) => (
                    <span key={tool} className="project-tool-tag">
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="project-card__cta">
                  <span>{project.url ? 'Buka Projek ↗' : 'Lihat Template →'}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => scrollProjects(-1)}
            aria-label="Geser projek ke kiri"
          >
            ‹
          </button>
          <span className="carousel-hint">Geser untuk lihat projek ({PROJECTS.length}) 👉</span>
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => scrollProjects(1)}
            aria-label="Geser projek ke kanan"
          >
            ›
          </button>
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject &&
        createPortal(
          <div
            className="proj-modal-backdrop"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="proj-modal-title"
          >
          <div className="proj-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="proj-modal__close"
              onClick={() => setActiveProject(null)}
              aria-label="Tutup"
            >
              ✕
            </button>

            <div className={`proj-modal__banner preview--${activeProject.previewTheme}`}>
              <span className="project-card__status">{activeProject.status}</span>
              <CuteIllustration
                type={THEME_TO_ILLUSTRATION[activeProject.previewTheme] || 'web'}
                className="proj-modal__svg"
              />
            </div>

            <div className="proj-modal__body">
              <span className="project-card__category">{activeProject.category}</span>
              <h3 id="proj-modal-title" className="proj-modal__title">
                {activeProject.title}
              </h3>
              <p className="proj-modal__desc">{activeProject.summary}</p>

              <div className="project-card__tools">
                {activeProject.tools.map((tool) => (
                  <span key={tool} className="project-tool-tag">
                    {tool}
                  </span>
                ))}
              </div>

              {!activeProject.url && (
                <p className="proj-modal__hint">
                  ✨ Ini adalah template showcase. Kamu bisa isi judul, deskripsi, dan link projek aslimu di{' '}
                  <code>src/data/siteData.js</code>.
                </p>
              )}

              <div className="proj-modal__actions">
                {activeProject.url ? (
                  <a
                    href={activeProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proj-btn proj-btn--primary"
                  >
                    Buka Link Projek ↗
                  </a>
                ) : (
                  <button
                    type="button"
                    className="proj-btn proj-btn--primary"
                    onClick={() => handleOrderSimilar(activeProject)}
                  >
                    Pesan Jasa Serupa
                  </button>
                )}

                <a
                  href={buildWhatsAppUrl(
                    `Halo Kak Ayu, aku tertarik lihat projek *${activeProject.title}* (${activeProject.category}). Boleh tanya-tanya soal jasa ini?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-btn proj-btn--ghost"
                >
                  Tanya via WA
                </a>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
}
