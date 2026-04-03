'use client';

import { useEffect, useRef, ReactNode } from 'react';

interface ScrollAnimatorProps {
  children: ReactNode;
  className?: string;
  variant?: 'fade-up' | 'slide-left' | 'slide-right' | 'scale';
  delay?: number;
  threshold?: number;
}

export default function ScrollAnimator({
  children,
  className = '',
  variant = 'fade-up',
  delay = 0,
  threshold = 0.15,
}: ScrollAnimatorProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            element.classList.add('visible');
          }, delay);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay, threshold]);

  const variantClass =
    variant === 'slide-left'
      ? 'slide-left'
      : variant === 'slide-right'
        ? 'slide-right'
        : variant === 'scale'
          ? 'scale'
          : '';

  return (
    <div
      ref={ref}
      className={`animate-on-scroll ${variantClass} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
