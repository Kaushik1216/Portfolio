import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LiquidBackground from './components/LiquidBackground';
import Navbar from './components/Navbar';
import MobileDock from './components/MobileDock';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import BackToTop from './components/BackToTop';
import Home from './components/Home';
import About from './components/About';
import Experience from './components/Experience';
import Research from './components/Research';
import Work from './components/Work';
import Contact from './components/Contact';

export default function App() {
  const mode = useSelector((state) => state.theme.mode);
  const location = useLocation();
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    const link = document.querySelector('link[rel="icon"]');
    if (link) {
      link.setAttribute(
        'href',
        mode === 'dark' ? '/Portfolio/favicondark.png' : '/Portfolio/faviconlight.png'
      );
    }
  }, [mode]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <LiquidBackground />
      <div className="app-shell">
        <Navbar onOpenCommand={() => setCmdOpen(true)} />
        <main className="page-container">
          <Routes>
            <Route path="/" element={<Navigate to="/Portfolio" replace />} />
            <Route path="/Portfolio" element={<Home />} />
            <Route path="/Portfolio/about" element={<About />} />
            <Route path="/Portfolio/experience" element={<Experience />} />
            <Route path="/Portfolio/research" element={<Research />} />
            <Route path="/Portfolio/works" element={<Work />} />
            <Route path="/Portfolio/contact" element={<Contact />} />
            <Route path="/Portfolio/*" element={<Navigate to="/Portfolio" replace />} />
            <Route path="*" element={<Navigate to="/Portfolio" replace />} />
          </Routes>
        </main>
        <Footer />
        <BackToTop />
        <MobileDock />
        <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
      </div>
    </>
  );
}
