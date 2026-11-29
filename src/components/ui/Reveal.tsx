'use client';

import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({children, className = '', delay = 0}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {threshold: 0.15, rootMargin: '0px 0px -40px 0px'}
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const style = delay
    ? ({'--reveal-delay': `${delay}ms`} as CSSProperties)
    : undefined;

  return (
    <div
      ref={ref}
      data-reveal=""
      data-visible={visible ? '' : undefined}
      style={style}
      className={className}
    >
      {children}
    </div>
  );
}
