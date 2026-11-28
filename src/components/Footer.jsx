import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Mail, ArrowUpRight } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { profileData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="site-footer-wrap">
      <div className="site-footer glass-surface">
        <div className="footer-left">
          <span className="footer-name font-display">{profileData.name}</span>
          <span className="footer-meta">
            {profileData.role} • {profileData.educationShort}
          </span>
        </div>

        <div className="footer-links">
          <Link to="/Portfolio/research" className="footer-nav-link">
            Research
          </Link>
          <Link to="/Portfolio/works" className="footer-nav-link">
            Projects
          </Link>
          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-nav-link"
          >
            Resume <ArrowUpRight size={13} />
          </a>
        </div>

        <div className="footer-socials">
          <a
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="footer-icon-btn"
          >
            <GitHubIcon size={16} />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="footer-icon-btn"
          >
            <LinkedInIcon size={16} />
          </a>
          <a
            href={profileData.leetcode}
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
            className="footer-icon-btn"
          >
            <Code2 size={16} />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email"
            className="footer-icon-btn"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
