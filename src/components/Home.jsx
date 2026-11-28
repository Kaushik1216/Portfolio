import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  FileText,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import {
  codeSnippets,
  profileData,
  projectsData,
  publicationsData,
} from '../data/portfolioData';
import meImg from './images/profile-studio.jpg';
import '../style/home.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Home() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [snippetIdx, setSnippetIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % profileData.roles.length);
    }, 3400);
    return () => clearInterval(roleTimer);
  }, []);

  const handleCardMove = (e) => {
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetTilt = () =>
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const activeSnippet = codeSnippets[snippetIdx];
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 3);

  return (
    <motion.div
      className="home-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* HERO SECTION */}
      <section className="hero-grid">
        <motion.div className="hero-left" variants={itemVariants}>
          <div className="glass-pill hero-status-pill">
            <span className="status-dot" />
            <span>{profileData.company} • IIT Mandi CSE</span>
          </div>

          <h1 className="hero-title font-display">
            Hi, I’m <br />
            <span className="gradient-text">{profileData.name}</span>
          </h1>

          <div className="hero-role-rotator">
            <Sparkles size={16} className="role-sparkle" />
            <AnimatePresence mode="wait">
              <motion.span
                key={profileData.roles[roleIdx]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="hero-role-text"
              >
                {profileData.roles[roleIdx]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="hero-bio">{profileData.bioSummary}</p>

          <div className="hero-cta-row">
            <Link to="/Portfolio/works" className="glass-btn-primary">
              <span>Explore Work</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/Portfolio/research" className="glass-btn">
              <BookOpen size={16} />
              <span>Publications</span>
            </Link>
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-btn"
            >
              <FileText size={16} />
              <span>Resume</span>
            </a>
          </div>

          <div className="hero-social-row">
            <a
              href={profileData.github}
              target="_blank"
              rel="noreferrer"
              className="glass-chip"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-chip"
            >
              <LinkedInIcon size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              href={profileData.leetcode}
              target="_blank"
              rel="noreferrer"
              className="glass-chip"
            >
              <Code2 size={15} />
              <span>LeetCode (2089)</span>
            </a>
            <a href={`mailto:${profileData.email}`} className="glass-chip">
              <Mail size={15} />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        {/* HERO RIGHT: GLASS PORTRAIT + LIVE SNIPPET */}
        <motion.div className="hero-right" variants={itemVariants}>
          <div
            className="portrait-glass-card glass-surface sheen-card"
            onMouseMove={handleCardMove}
            onMouseLeave={resetTilt}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: tilt.active
                ? 'transform 0.1s ease-out'
                : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div
              className="portrait-glare"
              style={{
                opacity: tilt.active ? 1 : 0,
                background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.16), transparent 70%)`,
              }}
            />
            <div className="portrait-frame">
              <img
                src={meImg}
                alt="Kaushik Vishwakarma"
                className="portrait-img"
              />
              <div className="portrait-overlay-gradient" />

              <motion.div
                className="floating-glass-badge badge-top-left glass-surface-strong"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Cpu size={14} />
                <span>WACV ’26 & ICON ’26</span>
              </motion.div>

              <motion.div
                className="floating-glass-badge badge-bottom-right glass-surface-strong"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              >
                <Sparkles size={14} />
                <span>2× GSoC Linux</span>
              </motion.div>
            </div>

            {/* Interactive Glass Terminal / Code Snippet Card */}
            <div className="glass-terminal glass-subtle">
              <div className="terminal-top">
                <div className="terminal-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="terminal-tabs">
                  {codeSnippets.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSnippetIdx(idx)}
                      className={`terminal-tab ${idx === snippetIdx ? 'is-active' : ''}`}
                    >
                      {s.badge}
                    </button>
                  ))}
                </div>
              </div>

              <div className="terminal-file-row">
                <Terminal size={13} />
                <span>{activeSnippet.label}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.pre
                  key={activeSnippet.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="terminal-code"
                >
                  <code>{activeSnippet.lines.join('\n')}</code>
                </motion.pre>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </section>

      {/* STATS BENTO STRIP */}
      <motion.section className="stats-grid" variants={itemVariants}>
        {profileData.stats.map((stat) => (
          <motion.div
            key={stat.label}
            className="stat-card glass-surface glass-surface-interactive sheen-card"
            whileHover={{ scale: 1.02 }}
          >
            <span className="stat-value gradient-text font-display">
              {stat.value}
            </span>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-detail font-mono">{stat.detail}</span>
          </motion.div>
        ))}
      </motion.section>

      {/* FEATURED SPOTLIGHT BENTO */}
      <motion.section className="spotlight-section" variants={itemVariants}>
        <div className="spotlight-header">
          <div>
            <span className="glass-pill">Featured Engineering</span>
            <h2 className="spotlight-heading font-display">
              Agentic AI, Distributed Systems & Research
            </h2>
          </div>
          <Link to="/Portfolio/works" className="glass-btn">
            <span>All Projects</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="spotlight-grid">
          {featuredProjects.map((project) => (
            <Link
              key={project.id}
              to="/Portfolio/works"
              className="spotlight-card glass-surface glass-surface-interactive sheen-card"
            >
              <div className="spotlight-card-top">
                <span className="glass-chip">{project.category}</span>
                <span className="font-mono spotlight-year">{project.year}</span>
              </div>
              <h3 className="spotlight-card-title font-display">{project.name}</h3>
              <p className="spotlight-card-desc">{project.shortDesc}</p>
              <div className="spotlight-card-meta font-mono">
                {project.metricBadge}
              </div>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* LATEST PUBLICATIONS BANNER */}
      <motion.section className="papers-banner glass-surface sheen-card" variants={itemVariants}>
        <div className="papers-banner-head">
          <div>
            <span className="glass-pill">Peer-Reviewed Research</span>
            <h2 className="spotlight-heading font-display">
              Published at IEEE/CVF WACV ’26 & ICON ’26
            </h2>
          </div>
          <Link to="/Portfolio/research" className="glass-btn-primary">
            <span>Read Research</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="papers-mini-grid">
          {publicationsData.map((pub) => (
            <Link
              key={pub.id}
              to="/Portfolio/research"
              className="paper-mini-card glass-subtle"
            >
              <span className="paper-mini-venue font-mono">{pub.shortVenue}</span>
              <h4 className="paper-mini-title">{pub.title}</h4>
              <span className="paper-mini-status">{pub.status}</span>
            </Link>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
