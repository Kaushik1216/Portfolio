import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  GraduationCap,
  MapPin,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  achievementsData,
  educationData,
  profileData,
} from '../data/portfolioData';
import meImg from './images/profile-studio.jpg';
import '../style/about.css';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  return (
    <motion.div
      className="about-page"
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
    >
      <motion.div className="section-header" variants={fadeUp}>
        <span className="glass-pill">About Me</span>
        <h1 className="section-title">
          Engineering <span className="gradient-text">Intelligent Systems</span> from Edge to Cloud
        </h1>
        <p className="section-subtitle">
          IIT Mandi Computer Science graduate building Agentic AI, Small Language & Vision Models, and resilient distributed infrastructure.
        </p>
      </motion.div>

      {/* Bio + Photo Split */}
      <motion.section className="about-hero-card glass-surface sheen-card" variants={fadeUp}>
        <div className="about-photo-col">
          <div className="about-photo-frame">
            <img src={meImg} alt="Kaushik Vishwakarma" className="about-photo" />
          </div>
          <div className="about-meta-pills">
            <span className="glass-chip">
              <MapPin size={14} /> {profileData.location}
            </span>
            <span className="glass-chip">
              <Sparkles size={14} /> {profileData.role}
            </span>
          </div>
        </div>

        <div className="about-text-col">
          <h2 className="about-heading font-display">
            From IIT Mandi Open Source to Production AI @ Samsung
          </h2>
          <p className="about-paragraph">
            I’m <strong>Kaushik Vishwakarma</strong>, a B.Tech Computer Science & Engineering graduate from the{' '}
            <strong>Indian Institute of Technology (IIT), Mandi</strong> (2025, CGPA 8.30/10.00), currently working as a{' '}
            <strong>Software Engineer (Machine Learning)</strong> at <strong>Samsung India Electronics</strong> in Noida.
          </p>
          <p className="about-paragraph">
            My work sits at the intersection of <strong>Agentic AI</strong> and <strong>systems engineering</strong>: architecting ReAct harnesses and MCP-powered CodeRAG systems, benchmarking agents with LLM-as-Judge evaluation platforms, optimizing Graph Neural Networks and Small Vision-Language Models for 50–80ms on-device execution, and scaling distributed Android test & AWS log pipelines.
          </p>
          <p className="about-paragraph">
            Previously, I completed two <strong>Google Summer of Code (’24 & ’25)</strong> fellowships with <strong>The Linux Foundation (OpenPrinting / GNOME)</strong>, interned in Machine Learning at <strong>Yamaha Motor Solutions</strong>, and contributed to <strong>Joomla!</strong> during OSPP ’23—accumulating <strong>118+ merged open-source PRs</strong> and peer-reviewed publications at <strong>IEEE/CVF WACV 2026</strong>, <strong>ICON 2026 (Oral)</strong>, and <strong>ICCVR</strong>.
          </p>

          <div className="about-cta-row">
            <Link to="/Portfolio/experience" className="glass-btn-primary">
              View Experience & Stack
            </Link>
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-btn"
            >
              Download Resume <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </motion.section>

      {/* Education */}
      <motion.section className="about-section" variants={fadeUp}>
        <div className="about-subhead">
          <GraduationCap size={20} className="subhead-icon" />
          <h2 className="font-display">Education</h2>
        </div>

        <div className="edu-grid">
          {educationData.map((edu) => (
            <div
              key={edu.institution}
              className="edu-card glass-surface glass-surface-interactive sheen-card"
            >
              <div className="edu-top">
                <span className="glass-pill">{edu.period}</span>
                <span className="edu-score font-mono">{edu.score}</span>
              </div>
              <h3 className="edu-title font-display">{edu.institution}</h3>
              <p className="edu-degree">{edu.degree}</p>
              <p className="edu-loc font-mono">{edu.location}</p>
              <ul className="edu-highlights">
                {edu.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Achievements & Leadership */}
      <motion.section className="about-section" variants={fadeUp}>
        <div className="about-subhead">
          <Trophy size={20} className="subhead-icon" />
          <h2 className="font-display">Achievements & Leadership</h2>
        </div>

        <div className="achievements-grid">
          {achievementsData.map((ach) => (
            <div
              key={ach.title}
              className="achievement-card glass-surface glass-surface-interactive sheen-card"
            >
              <div className="ach-header">
                <Award size={18} className="subhead-icon" />
                <span className="ach-metric font-mono">{ach.metric}</span>
              </div>
              <h3 className="ach-title font-display">{ach.title}</h3>
              <p className="ach-detail">{ach.detail}</p>
              {ach.link && (
                <a
                  href={ach.link}
                  target="_blank"
                  rel="noreferrer"
                  className="ach-link"
                >
                  View Profile <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
