import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Quote,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { publicationsData } from '../data/portfolioData';
import '../style/research.css';

export default function Research() {
  const [expandedId, setExpandedId] = useState(publicationsData[0].id);
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyBibtex = async (id, bibtex) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <motion.div
      className="research-page"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-header">
        <span className="glass-pill">Academic & Applied Research</span>
        <h1 className="section-title">
          Peer-Reviewed <span className="gradient-text">Publications</span>
        </h1>
        <p className="section-subtitle">
          Research across on-device Small Language Model tool calling, multi-modal medical gait vision, and lightweight CNN–Transformer ensembles.
        </p>
      </div>

      <div className="papers-list">
        {publicationsData.map((paper, idx) => {
          const isOpen = expandedId === paper.id;
          const isCopied = copiedId === paper.id;

          return (
            <motion.article
              key={paper.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
              className="paper-card glass-surface sheen-card"
            >
              <div className="paper-card-top">
                <div className="paper-badges">
                  <span className="glass-pill">{paper.shortVenue}</span>
                  <span className="glass-chip font-mono">{paper.status}</span>
                  <span className="glass-chip">{paper.domain}</span>
                </div>
                <span className="paper-year font-mono">{paper.year}</span>
              </div>

              <h2 className="paper-title font-display">{paper.title}</h2>
              <p className="paper-authors">{paper.authors}</p>
              <p className="paper-venue">
                <BookOpen size={15} />
                <span>{paper.venue}</span>
              </p>

              <p className="paper-summary">{paper.summary}</p>

              {/* Key Metrics */}
              <div className="paper-metrics-row">
                {paper.metrics.map((m) => (
                  <div key={m.label} className="paper-metric-box glass-subtle">
                    <span className="paper-metric-val gradient-text font-display">
                      {m.value}
                    </span>
                    <span className="paper-metric-lbl font-mono">{m.label}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="paper-actions-row">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : paper.id)}
                  className="glass-btn"
                >
                  <Sparkles size={15} />
                  <span>{isOpen ? 'Hide Key Contributions' : 'Key Contributions & BibTeX'}</span>
                  <ChevronDown
                    size={15}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                    }}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyBibtex(paper.id, paper.bibtex)}
                  className="glass-btn"
                >
                  {isCopied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{isCopied ? 'BibTeX Copied' : 'Copy BibTeX'}</span>
                </button>

                {paper.codeUrl && (
                  <a
                    href={paper.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-btn-primary"
                  >
                    <GitHubIcon size={15} />
                    <span>Code Repository</span>
                  </a>
                )}
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="paper-expandable"
                  >
                    <div className="paper-expand-inner glass-subtle">
                      <h3 className="paper-sub-title font-display">
                        Core Contributions
                      </h3>
                      <ul className="paper-contrib-list">
                        {paper.contributions.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>

                      <div className="paper-bibtex-box">
                        <div className="bibtex-head font-mono">
                          <Quote size={13} />
                          <span>BibTeX Citation</span>
                        </div>
                        <pre className="bibtex-pre">
                          <code>{paper.bibtex}</code>
                        </pre>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </motion.div>
  );
}
