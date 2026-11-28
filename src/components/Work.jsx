import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Layers,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { projectsData } from '../data/portfolioData';
import ArchitectureDiagram from './ArchitectureDiagram';
import '../style/project.css';

const categories = [
  'All',
  'AI & Agents',
  'Distributed Systems',
  'Computer Vision',
  'Full-Stack & Open Source',
];

export default function Work() {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const targetId = location.state?.openProjectId;
    if (targetId) {
      const found = projectsData.find((p) => p.id === targetId);
      if (found) {
        setActiveCategory('All');
        setSelectedProject(found);
      }
    }
  }, [location.state]);

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    const closeModal = (e) => {
    if (e) e.stopPropagation();
    setSelectedProject(null);
  };

  return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeModal = (e) => {
    if (e) e.stopPropagation();
    setSelectedProject(null);
  };

  return (
    <motion.div
      className="work-page"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-header">
        <span className="glass-pill">Selected Work & Case Studies</span>
        <h1 className="section-title">
          Systems, Agents & <span className="gradient-text">Shipped Code</span>
        </h1>
        <p className="section-subtitle">
          From autonomous ReAct agents, CodeRAG Knowledge Graphs, and Kafka/MCP job schedulers to open-source Linux & full-stack platforms.
        </p>
      </div>

      {/* FILTER BAR */}
      <div className="work-filter-bar glass-surface" role="tablist" aria-label="Project categories">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          const closeModal = (e) => {
    if (e) e.stopPropagation();
    setSelectedProject(null);
  };

  return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat)}
              className={`filter-pill-btn ${isActive ? 'is-active' : ''}`}
            >
              {isActive && (
                <motion.span
                  layoutId="work-filter-pill"
                  className="filter-pill-bg"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="filter-pill-text">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* PROJECT CARDS GRID */}
      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedProject(project)}
              className="project-glass-card glass-surface glass-surface-interactive sheen-card"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
            >
              <div className="project-visual-wrap">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.name}
                    className="project-thumb-img"
                    loading="lazy"
                  />
                ) : (
                  <ArchitectureDiagram type={project.diagramType} />
                )}
              </div>

              <div className="project-card-body">
                <div className="project-card-meta">
                  <span className="glass-pill">{project.category}</span>
                  <span className="font-mono project-year">{project.year}</span>
                </div>

                <h2 className="project-card-title font-display">{project.name}</h2>
                <p className="project-card-org font-mono">{project.organization}</p>
                <p className="project-card-desc">{project.shortDesc}</p>

                <div className="project-tech-preview">
                  {project.tech.slice(0, 4).map((t) => (
                    <span key={t} className="glass-chip">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="glass-chip">+{project.tech.length - 4}</span>
                  )}
                </div>

                <div className="project-card-footer">
                  <span className="project-metric-tag font-mono">
                    {project.metricBadge}
                  </span>
                  <span className="project-open-hint">
                    Details <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* FROSTED GLASS MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="glass-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="glass-modal-panel glass-surface-strong"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={closeModal}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>

              <div className="modal-meta-row">
                <span className="glass-pill">{selectedProject.category}</span>
                <span className="glass-chip font-mono">
                  {selectedProject.organization}
                </span>
                <span className="glass-chip font-mono">{selectedProject.year}</span>
              </div>

              <h2 id="modal-project-title" className="modal-title font-display">
                {selectedProject.name}
              </h2>

              <div className="modal-visual">
                {selectedProject.image ? (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.name}
                    className="modal-img"
                  />
                ) : (
                  <ArchitectureDiagram type={selectedProject.diagramType} />
                )}
              </div>

              <p className="modal-full-desc">{selectedProject.fullDesc}</p>

              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="modal-highlights glass-subtle">
                  <div className="modal-highlights-head">
                    <Sparkles size={15} />
                    <span>Engineering Highlights</span>
                  </div>
                  <ul>
                    {selectedProject.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="modal-tech-wrap">
                <span className="modal-tech-label font-mono">
                  <Layers size={14} /> Stack:
                </span>
                <div className="modal-tech-list">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="glass-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-footer-actions">
                {selectedProject.github ? (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-btn-primary"
                  >
                    <GitHubIcon size={16} />
                    <span>View Source on GitHub</span>
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="glass-pill">
                    <Lock size={14} />
                    <span>Enterprise R&D Case Study (Proprietary)</span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={closeModal}
                  className="glass-btn"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
