'use client';

import {useFormatter} from 'next-intl';
import {useEffect, useRef, useState} from 'react';

type AnimatedNumberProps = {
  value: number;
};

export function AnimatedNumber({value}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = useFormatter();
  const [displayed, setDisplayed] = useState(value);

  useEffect(() => {
    const element = ref.current;

    if (
      !element ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }

    let frame = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started) {
          return;
        }

        started = true;
        observer.disconnect();

        const duration = 1200;
        let startTime: number | undefined;

        const step = (timestamp: number) => {
          startTime ??= timestamp;
          const progress = Math.min((timestamp - startTime) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;

          setDisplayed(Math.round(value * eased));

          if (progress < 1) {
            frame = requestAnimationFrame(step);
          }
        };

        frame = requestAnimationFrame(step);
      },
      {threshold: 0.5}
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} aria-label={format.number(value)}>
      <span aria-hidden="true">{format.number(displayed)}</span>
    </span>
  );
}
