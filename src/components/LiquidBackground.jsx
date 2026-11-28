import React, { useEffect, useState } from 'react';

export default function LiquidBackground() {
  const [mouse, setMouse] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const handleMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div className="liquid-canvas" aria-hidden="true">
      <div className="aurora-orb aurora-orb-1" />
      <div className="aurora-orb aurora-orb-2" />
      <div className="aurora-orb aurora-orb-3" />
      <div className="aurora-orb aurora-orb-4" />
      <div className="liquid-grid" />
      <div
        className="cursor-spotlight"
        style={{
          left: `${mouse.x}px`,
          top: `${mouse.y}px`,
        }}
      />
    </div>
  );
}
