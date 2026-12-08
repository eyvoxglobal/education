import React, { useEffect, useRef, useState } from 'react';

/**
 * Scroll-scrubbed word-by-word text reveal replicating conwest.com's signature
 * #B8BCBA -> #1A1A1A progressive reading animation.
 */
export default function ScrollRevealText({
  text = '',
  className = '',
  baseColor = '#B8BCBA',
  activeColor = '#1A1A1A'
}) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0.25);

  useEffect(() => {
    const update = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.88;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0.15, Math.min(1, raw)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const words = text.split(' ').filter(Boolean);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const threshold = (idx + 1) / words.length;
        const lit = progress >= threshold * 0.92;
        return (
          <span
            key={`${idx}-${word}`}
            style={{ color: lit ? activeColor : baseColor }}
            className="transition-colors duration-300 inline-block mr-[0.26em]"
          >
            {word}
          </span>
        );
      })}
    </p>
  );
}
