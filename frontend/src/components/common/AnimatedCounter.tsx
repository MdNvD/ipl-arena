import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

/**
 * Animates numeric values (integers or decimals like "237.3") when visible in viewport.
 * Falls back cleanly for compound strings like "4/21".
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const isPureNumeric = /^\d+(\.\d+)?$/.test(value);
  const [display, setDisplay] = useState(isPureNumeric ? '0' : value);

  useEffect(() => {
    if (!inView || !isPureNumeric) {
      setDisplay(value);
      return;
    }

    const target = parseFloat(value);
    const decimals = value.includes('.') ? value.split('.')[1].length : 0;
    const duration = 900;
    const start = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString());
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, isPureNumeric, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};
