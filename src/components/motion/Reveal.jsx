import React from 'react';
import useScrollReveal from '../../utils/useScrollReveal';

/**
 * Reveal Component
 * Smooth scroll-triggered reveal wrapper.
 * 
 * @param {Object} props
 * @param {'up' | 'down' | 'left' | 'right' | 'scale' | 'fade'} props.direction - Direction of entrance
 * @param {number} props.delay - Animation delay in ms
 * @param {number} props.duration - Animation duration in ms
 * @param {number} props.threshold - IntersectionObserver threshold (0 - 1)
 * @param {string} props.className - Extra CSS classes
 * @param {React.CSSProperties} props.style - Inline styles
 * @param {string} props.as - HTML tag or Component to render as (default: 'div')
 * @param {React.ReactNode} props.children - Child elements
 */
export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration,
  threshold = 0.08,
  rootMargin = '0px 0px -50px 0px',
  className = '',
  style = {},
  as: Component = 'div',
  ...props
}) {
  const [ref, isVisible] = useScrollReveal({ threshold, rootMargin });

  const getDirectionClass = () => {
    switch (direction) {
      case 'down':
        return 'reveal-fade-down';
      case 'left':
        return 'reveal-fade-left';
      case 'right':
        return 'reveal-fade-right';
      case 'scale':
        return 'reveal-scale-up';
      case 'fade':
        return 'reveal-fade';
      case 'up':
      default:
        return 'reveal-fade-up';
    }
  };

  const combinedStyles = {
    ...style,
    transitionDelay: `${delay}ms`,
    ...(duration ? { transitionDuration: `${duration}ms` } : {})
  };

  return (
    <Component
      ref={ref}
      className={`reveal-base ${getDirectionClass()} ${isVisible ? 'reveal-visible' : ''} ${className}`}
      style={combinedStyles}
      {...props}
    >
      {children}
    </Component>
  );
}
