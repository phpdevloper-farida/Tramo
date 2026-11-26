import React, { useState, useEffect, useRef } from 'react';
import useScrollReveal from '../../utils/useScrollReveal';

/**
 * AnimatedCounter Component
 * GPU-friendly number counter that counts smoothly from 0 to target value with cubic ease-out curve.
 * 
 * @param {Object} props
 * @param {number} props.value - Target numeric value to count to
 * @param {number} props.duration - Duration in ms (default: 1400)
 * @param {string} props.prefix - Prefix string (e.g. '₹')
 * @param {string} props.suffix - Suffix string (e.g. 'L+', 'k+', '%', '+')
 * @param {number} props.decimals - Decimal places to display (default: 0)
 * @param {string} props.className - Extra CSS classes
 * @param {React.CSSProperties} props.style - Inline styles
 */
export default function AnimatedCounter({
  value,
  duration = 1400,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
  style = {},
  ...props
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const [ref, isVisible] = useScrollReveal({ threshold: 0.15 });
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isVisible || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    // If reduced motion is preferred, jump straight to target value
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(value);
      return;
    }

    let startTime = null;
    let animationFrameId = null;

    // Cubic ease-out: 1 - pow(1 - t, 3)
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = easeOutCubic(progress);
      const currentValue = easedProgress * value;

      setDisplayValue(currentValue);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isVisible, value, duration]);

  const formattedNumber = decimals > 0 
    ? displayValue.toFixed(decimals) 
    : Math.floor(displayValue).toLocaleString();

  return (
    <span ref={ref} className={className} style={style} {...props}>
      {prefix}
      {formattedNumber}
      {suffix}
    </span>
  );
}
