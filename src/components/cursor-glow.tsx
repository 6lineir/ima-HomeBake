'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';

export function CursorGlow() {
  const [position, setPosition] = useState({ x: -1000, y: -1000 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  if (!isMounted) {
    return null;
  }
  
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300 lg:absolute"
      style={{
        background: `radial-gradient(600px at ${position.x}px ${position.y}px, hsla(var(--primary) / 0.15), transparent 80%)`,
      }}
    />
  );
}
