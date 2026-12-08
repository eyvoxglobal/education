import React, { useEffect, useRef, useState } from 'react';

export default function RevealOnScroll({
  children,
  variant = 'reveal', // 'reveal' | 'heading' | 'image' | 'box'
  delay = 0,
  className = ''
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const variantClass =
    variant === 'heading'
      ? 'anim-heading'
      : variant === 'image'
      ? 'anim-image-clip'
      : variant === 'box'
      ? 'anim-box'
      : 'anim-reveal';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${variantClass} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
