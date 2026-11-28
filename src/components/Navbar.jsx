import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { FileText, Moon, Search, Sun } from 'lucide-react';
import { toggleTheme } from '../store/themeSlice';
import { profileData } from '../data/portfolioData';
import favDark from './images/favicondark.png';
import favLight from './images/faviconlight.png';
import '../style/navbar.css';

const navItems = [
  { label: 'Home', to: '/Portfolio', end: true },
  { label: 'About', to: '/Portfolio/about' },
  { label: 'Experience', to: '/Portfolio/experience' },
  { label: 'Research', to: '/Portfolio/research' },
  { label: 'Work', to: '/Portfolio/works' },
  { label: 'Contact', to: '/Portfolio/contact' },
];

export default function Navbar({ onOpenCommand }) {
  const mode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const matched = navItems.find((item) =>
      item.end
        ? location.pathname === item.to || location.pathname === `${item.to}/`
        : location.pathname.startsWith(item.to)
    );
    document.title = matched
      ? `Kaushik Vishwakarma | ${matched.label}`
      : 'Kaushik Vishwakarma | Portfolio';
  }, [location.pathname]);

  const logoSrc = mode === 'dark' ? favDark : favLight;

  return (
    <header className={`glass-nav-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      <nav className="glass-navbar glass-surface" aria-label="Primary Navigation">
        <NavLink to="/Portfolio" className="nav-brand">
          <span className="nav-logo-ring">
            <img src={logoSrc} alt="Kaushik logo" className="nav-logo-img" />
          </span>
          <span className="nav-brand-text">
            <span className="nav-brand-name">Kaushik</span>
            <span className="nav-brand-sub">AI / ML & Systems</span>
          </span>
        </NavLink>

        <ul className="nav-links" role="menubar">
          {navItems.map((item) => (
            <li key={item.to} role="none">
              <NavLink
                to={item.to}
                end={item.end}
                role="menuitem"
                className={({ isActive }) =>
                  `nav-link-item ${isActive ? 'is-active' : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-active-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="nav-link-label">{item.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            onClick={onOpenCommand}
            className="glass-chip nav-cmd-btn"
            aria-label="Open quick search"
            title="Quick Search (Ctrl+K)"
          >
            <Search size={14} />
            <span className="cmd-kbd font-mono">⌘K</span>
          </button>

          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-chip nav-resume-btn"
            title="View Resume PDF"
          >
            <FileText size={15} />
            <span>Resume</span>
          </a>

          <motion.button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            className="theme-toggle-btn"
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.06 }}
            aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} glass theme`}
            title={`Switch to ${mode === 'dark' ? 'Light' : 'Dark'} Glass`}
          >
            {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
        </div>
      </nav>
    </header>
  );
}
