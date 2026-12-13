import { useEffect, useRef, useState } from 'react';

export function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  duration = 800
}) {
  const target = Number(value);
  const isValidNumber = Number.isFinite(target);
  const elRef = useRef(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hasIntersectionObserver = typeof IntersectionObserver !== 'undefined';

  const [displayValue, setDisplayValue] = useState(() =>
    !isValidNumber || prefersReducedMotion || !hasIntersectionObserver ? target : 0
  );
  const [hasStarted, setHasStarted] = useState(
    () => !hasIntersectionObserver || prefersReducedMotion
  );

  useEffect(() => {
    if (!isValidNumber || prefersReducedMotion || !hasIntersectionObserver) {
      setDisplayValue(target);
      return undefined;
    }

    const node = elRef.current;
    if (!node) {
      setHasStarted(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setDisplayValue(0);
            setHasStarted(true);
          } else {
            setHasStarted(false);
            setDisplayValue(0);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isValidNumber, target, prefersReducedMotion, hasIntersectionObserver]);

  useEffect(() => {
    if (!isValidNumber || !hasStarted || prefersReducedMotion || !hasIntersectionObserver) {
      setDisplayValue(target);
      return undefined;
    }

    let rafId = null;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic for a crisp count-up
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [target, duration, hasStarted, isValidNumber, prefersReducedMotion, hasIntersectionObserver]);

  if (!isValidNumber) {
    return (
      <span ref={elRef}>
        {prefix}
        {value}
        {suffix}
      </span>
    );
  }

  return (
    <span ref={elRef}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
