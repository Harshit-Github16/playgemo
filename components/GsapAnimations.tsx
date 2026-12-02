'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapAnimations() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.gsap-hero-brand', {
        opacity: 0,
        y: -15,
        duration: 0.6,
      })
        .from(
          '.gsap-hero-badge',
          {
            opacity: 0,
            y: -10,
            duration: 0.5,
          },
          '-=0.3'
        )
        .from(
          '.gsap-hero-title',
          {
            opacity: 0,
            y: 20,
            duration: 0.7,
          },
          '-=0.3'
        )
        .from(
          '.gsap-hero-desc',
          {
            opacity: 0,
            y: 15,
            duration: 0.6,
          },
          '-=0.4'
        )
        .from(
          '.gsap-hero-search',
          {
            opacity: 0,
            scale: 0.98,
            y: 15,
            duration: 0.7,
          },
          '-=0.3'
        );
    });

    return () => ctx.revert();
  }, []);

  return null;
}
