import React, { createContext, useContext } from 'react';
import useScrollReveal from '../../utils/useScrollReveal';

const StaggerContext = createContext({
  isVisible: false,
  staggerInterval: 80,
  baseDelay: 0
});

export const useStagger = () => useContext(StaggerContext);

/**
 * StaggerContainer Component
 * Observes container entrance into viewport and coordinates staggered entrance of child StaggerItems.
 * 
 * @param {Object} props
 * @param {number} props.staggerInterval - Interval between each item in ms (default: 80)
 * @param {number} props.baseDelay - Base delay before stagger starts in ms (default: 0)
 * @param {number} props.threshold - IntersectionObserver threshold (default: 0.1)
 * @param {string} props.className - Extra CSS classes
 * @param {React.CSSProperties} props.style - Inline styles
 * @param {string} props.as - HTML tag (default: 'div')
 * @param {React.ReactNode} props.children - Child elements
 */
export default function StaggerContainer({
  children,
  staggerInterval = 80,
  baseDelay = 0,
  threshold = 0.1,
  className = '',
  style = {},
  as: Component = 'div',
  ...props
}) {
  const [ref, isVisible] = useScrollReveal({ threshold });

  return (
    <StaggerContext.Provider value={{ isVisible, staggerInterval, baseDelay }}>
      <Component
        ref={ref}
        className={className}
        style={style}
        {...props}
      >
        {children}
      </Component>
    </StaggerContext.Provider>
  );
}
