import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Brain,
  Briefcase,
  ChevronRight,
  Cpu,
  Layers,
  MapPin,
  Server,
  Sparkles,
  X,
} from 'lucide-react';
import { experienceData, skillCategories } from '../data/portfolioData';
import '../style/skills.css';

const iconMap = {
  brain: Brain,
  server: Server,
  cpu: Cpu,
  layers: Layers,
};

function ExperienceDetailContent({ exp }) {
  return (
    <>
      <div className="exp-detail-header">
        <div>
          <div className="exp-detail-meta">
            <span className="glass-pill">{exp.period}</span>
            <span className="glass-chip">
              <MapPin size={13} /> {exp.location}
            </span>
          </div>
          <h2 className="exp-detail-company font-display">{exp.company}</h2>
          <p className="exp-detail-role">{exp.role}</p>
        </div>
        <Briefcase size={28} style={{ color: exp.accent, flexShrink: 0 }} />
      </div>

      <p className="exp-detail-summary">{exp.summary}</p>

      <div className="exp-tags-row">
        {exp.tags.map((tag) => (
          <span key={tag} className="glass-chip font-mono">
            {tag}
          </span>
        ))}
      </div>

      <div className="exp-highlights-grid">
        {exp.highlights.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04 }}
            className="exp-highlight-item glass-subtle"
          >
            <div className="exp-highlight-title">
              <Sparkles size={14} style={{ color: exp.accent, flexShrink: 0 }} />
              <span>{item.title}</span>
            </div>
            <p className="exp-highlight-desc">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </>
  );
}

export default function Experience() {
  const [selectedId, setSelectedId] = useState(experienceData[0].id);
  const [modalExpId, setModalExpId] = useState(null);
  const [isStacked, setIsStacked] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(max-width: 960px)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(max-width: 960px)');
    const onChange = (e) => {
      setIsStacked(e.matches);
      if (!e.matches) setModalExpId(null);
    };
    setIsStacked(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!modalExpId) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalExpId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalExpId]);

  const activeExp =
    experienceData.find((e) => e.id === selectedId) || experienceData[0];
  const modalExp = modalExpId
    ? experienceData.find((e) => e.id === modalExpId) || null
    : null;

  const handleSelectExp = (id) => {
    setSelectedId(id);
    if (isStacked) {
      setModalExpId(id);
    }
  };

  return (
    <motion.div
      className="exp-page"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-header">
        <span className="glass-pill">Career & Technical Stack</span>
        <h1 className="section-title">
          Experience & <span className="gradient-text">Engineering Impact</span>
        </h1>
        <p className="section-subtitle">
          Production ML, Agentic AI, and Linux/Android systems across Samsung India, The Linux Foundation (GSoC), Yamaha Motor Solutions, and Joomla.
        </p>
      </div>

      {/* INTERACTIVE TIMELINE + DESKTOP DETAIL PANEL */}
      <section className="exp-workspace">
        <div className="exp-sidebar">
          {experienceData.map((exp) => {
            const isSelected = exp.id === selectedId;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => handleSelectExp(exp.id)}
                className={`exp-tab-card glass-surface ${isSelected ? 'is-selected' : ''}`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="exp-active-bar"
                    className="exp-active-bar"
                    style={{ background: exp.accent }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <div className="exp-tab-top">
                  <span className="exp-tab-badge font-mono">{exp.badge}</span>
                  <span className="exp-tab-period font-mono">{exp.period}</span>
                </div>
                <h3 className="exp-tab-company font-display">{exp.company}</h3>
                <p className="exp-tab-role">{exp.role}</p>
                <span className="exp-tab-arrow">
                  <ChevronRight size={16} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="exp-detail-wrap">
          <motion.div
            key={activeExp.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="exp-detail-card glass-surface-strong sheen-card"
          >
            <ExperienceDetailContent exp={activeExp} />
          </motion.div>
        </div>
      </section>

      {/* TECH STACK GLASS MATRIX */}
      <section className="stack-section">
        <div className="stack-header">
          <span className="glass-pill">Core Technologies</span>
          <h2 className="font-display stack-heading">
            Full-Spectrum AI, Backend & Systems Stack
          </h2>
        </div>

        <div className="stack-grid">
          {skillCategories.map((cat, idx) => {
            const Icon = iconMap[cat.iconKey] || Cpu;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.07, duration: 0.45 }}
                className="stack-card glass-surface glass-surface-interactive sheen-card"
              >
                <div className="stack-card-head">
                  <span
                    className="stack-icon-box"
                    style={{ borderColor: cat.color, color: cat.color }}
                  >
                    <Icon size={18} />
                  </span>
                  <h3 className="font-display stack-card-title">{cat.title}</h3>
                </div>
                <div className="stack-chips">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="glass-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* MOBILE / TABLET POPUP MODAL WITH BOTTOM-RIGHT CLOSE BUTTON */}
      <AnimatePresence>
        {modalExp && (
          <motion.div
            className="exp-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalExpId(null)}
          >
            <motion.div
              className="exp-modal-shell glass-surface-strong"
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', stiffness: 330, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${modalExp.company} details`}
            >
              <div className="exp-modal-scroll">
                <ExperienceDetailContent exp={modalExp} />
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setModalExpId(null);
                }}
                className="exp-modal-close-fab glass-surface-strong"
                aria-label="Close experience details"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
