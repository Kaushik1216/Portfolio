import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  User,
  X,
} from 'lucide-react';
import { toggleTheme } from '../store/themeSlice';
import {
  profileData,
  projectsData,
  publicationsData,
} from '../data/portfolioData';

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return undefined;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const items = useMemo(() => {
    const pages = [
      { id: 'nav-home', group: 'Navigate', label: 'Home Overview', hint: '/Portfolio', icon: Home, action: () => navigate('/Portfolio') },
      { id: 'nav-about', group: 'Navigate', label: 'About & Education', hint: 'IIT Mandi • Achievements', icon: User, action: () => navigate('/Portfolio/about') },
      { id: 'nav-exp', group: 'Navigate', label: 'Work Experience & Stack', hint: 'Samsung • GSoC • Yamaha', icon: Briefcase, action: () => navigate('/Portfolio/experience') },
      { id: 'nav-res', group: 'Navigate', label: 'Research Publications', hint: 'WACV ’26 • ICON ’26 • ICCVR', icon: BookOpen, action: () => navigate('/Portfolio/research') },
      { id: 'nav-work', group: 'Navigate', label: 'Projects & Case Studies', hint: `${projectsData.length} Projects`, icon: FolderGit2, action: () => navigate('/Portfolio/works') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact Kaushik', hint: profileData.email, icon: Mail, action: () => navigate('/Portfolio/contact') },
    ];

    const quickActions = [
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${mode === 'dark' ? 'Light' : 'Dark'} Glass Theme`,
        hint: 'Toggle theme',
        icon: mode === 'dark' ? Sun : Moon,
        action: () => dispatch(toggleTheme()),
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Resume PDF',
        hint: '2026 ML & Systems CV',
        icon: FileText,
        action: () => window.open(profileData.resumeUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: copied ? 'Email Copied!' : 'Copy Email Address',
        hint: profileData.email,
        icon: copied ? Check : Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(profileData.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            // ignore clipboard failure
          }
        },
      },
    ];

    const papers = publicationsData.map((p) => ({
      id: `pub-${p.id}`,
      group: 'Publications',
      label: p.title,
      hint: p.shortVenue,
      icon: BookOpen,
      action: () => navigate('/Portfolio/research'),
    }));

    const projects = projectsData.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.name,
      hint: p.category,
      icon: FolderGit2,
      action: () => navigate('/Portfolio/works', { state: { openProjectId: p.id } }),
    }));

    return [...pages, ...quickActions, ...papers, ...projects];
  }, [copied, dispatch, mode, navigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 11);
    return items
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.hint.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [items, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="cmd-panel glass-surface-strong"
            initial={{ opacity: 0, scale: 0.95, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Quick Command Search"
          >
            <div className="cmd-search-row">
              <Search size={17} className="cmd-search-icon" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, projects, papers, or actions..."
                className="cmd-input"
              />
              <button
                type="button"
                onClick={onClose}
                className="cmd-close-btn"
                aria-label="Close command palette"
              >
                <X size={16} />
              </button>
            </div>

            <div className="cmd-list">
              {filtered.length === 0 ? (
                <div className="cmd-empty">No matching results for "{query}"</div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="cmd-item"
                      onClick={() => {
                        item.action();
                        if (item.id !== 'act-email') onClose();
                      }}
                    >
                      <span className="cmd-item-left">
                        <span className="cmd-item-icon">
                          <Icon size={15} />
                        </span>
                        <span className="cmd-item-text">
                          <span className="cmd-item-title">{item.label}</span>
                          <span className="cmd-item-hint font-mono">{item.hint}</span>
                        </span>
                      </span>
                      <span className="cmd-item-right">
                        <span className="cmd-group-tag font-mono">{item.group}</span>
                        <ArrowRight size={13} />
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
