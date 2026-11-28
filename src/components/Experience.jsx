import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Briefcase,
  ChevronRight,
  Cpu,
  Layers,
  MapPin,
  Server,
  Sparkles,
} from 'lucide-react';
import { experienceData, skillCategories } from '../data/portfolioData';
import '../style/skills.css';

const iconMap = {
  brain: Brain,
  server: Server,
  cpu: Cpu,
  layers: Layers,
};

export default function Experience() {
  const [selectedId, setSelectedId] = useState(experienceData[0].id);
  const activeExp =
    experienceData.find((e) => e.id === selectedId) || experienceData[0];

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

      {/* INTERACTIVE TIMELINE + DETAIL PANEL */}
      <section className="exp-workspace">
        <div className="exp-sidebar">
          {experienceData.map((exp) => {
            const isSelected = exp.id === selectedId;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedId(exp.id)}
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
              <div className="exp-detail-header">
                <div>
                  <div className="exp-detail-meta">
                    <span className="glass-pill">{activeExp.period}</span>
                    <span className="glass-chip">
                      <MapPin size={13} /> {activeExp.location}
                    </span>
                  </div>
                  <h2 className="exp-detail-company font-display">
                    {activeExp.company}
                  </h2>
                  <p className="exp-detail-role">{activeExp.role}</p>
                </div>
                <Briefcase size={28} style={{ color: activeExp.accent }} />
              </div>

              <p className="exp-detail-summary">{activeExp.summary}</p>

              <div className="exp-tags-row">
                {activeExp.tags.map((tag) => (
                  <span key={tag} className="glass-chip font-mono">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="exp-highlights-grid">
                {activeExp.highlights.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="exp-highlight-item glass-subtle"
                  >
                    <div className="exp-highlight-title">
                      <Sparkles size={14} style={{ color: activeExp.accent }} />
                      <span>{item.title}</span>
                    </div>
                    <p className="exp-highlight-desc">{item.detail}</p>
                  </motion.div>
                ))}
              </div>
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
    </motion.div>
  );
}
