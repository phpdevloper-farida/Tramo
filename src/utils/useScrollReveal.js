import { useEffect, useRef, useState } from 'react';

/**
 * useScrollReveal Hook
 * Lightweight single-execution IntersectionObserver hook for 60fps scroll reveals.
 * 
 * @param {Object} options
 * @param {number} options.threshold - Viewport intersection ratio (default: 0.1)
 * @param {string} options.rootMargin - Root margin for earlier/later trigger (default: '0px 0px -40px 0px')
 * @param {number} options.delay - Delay in milliseconds before setting isVisible to true
 * @param {boolean} options.once - Whether animation triggers only once (default: true)
 * @returns {[React.RefObject, boolean]} [ref, isVisible]
 */
export function useScrollReveal({
  threshold = 0.1,
  rootMargin = '0px 0px -40px 0px',
  delay = 0,
  once = true
} = {}) {
  const domRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = domRef.current;
    if (!node) return;

    // If reduced motion is preferred, show immediately
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    let timer = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (delay > 0) {
              timer = setTimeout(() => {
                setIsVisible(true);
              }, delay);
            } else {
              setIsVisible(true);
            }

            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            setIsVisible(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => {
      if (timer) clearTimeout(timer);
      if (node) observer.unobserve(node);
      observer.disconnect();
    };
  }, [threshold, rootMargin, delay, once]);

  return [domRef, isVisible];
}

export default useScrollReveal;
