import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Briefcase,
  FolderGit2,
  Home,
  Mail,
  User,
} from 'lucide-react';
import '../style/downbar.css';

const dockItems = [
  { label: 'Home', to: '/Portfolio', icon: Home, end: true },
  { label: 'About', to: '/Portfolio/about', icon: User },
  { label: 'Exp', to: '/Portfolio/experience', icon: Briefcase },
  { label: 'Papers', to: '/Portfolio/research', icon: BookOpen },
  { label: 'Work', to: '/Portfolio/works', icon: FolderGit2 },
  { label: 'Contact', to: '/Portfolio/contact', icon: Mail },
];

export default function MobileDock() {
  return (
    <nav className="mobile-glass-dock-wrap" aria-label="Mobile Dock">
      <div className="mobile-glass-dock glass-surface-strong">
        {dockItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `dock-item ${isActive ? 'is-active' : ''}`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="dock-active-glow"
                      className="dock-active-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    />
                  )}
                  <Icon size={18} className="dock-icon" />
                  <span className="dock-label">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
