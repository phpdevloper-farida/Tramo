import React from 'react';
import { useStagger } from './StaggerContainer';

/**
 * StaggerItem Component
 * Individual item rendered within a StaggerContainer that receives a staggered transition delay.
 * 
 * @param {Object} props
 * @param {number} props.index - 0-based index of this item in the grid/list
 * @param {'up' | 'down' | 'left' | 'right' | 'scale' | 'fade'} props.direction - Direction of entrance (default: 'up')
 * @param {number} props.customDelay - Optional explicit override delay in ms
 * @param {string} props.className - Extra CSS classes
 * @param {React.CSSProperties} props.style - Inline styles
 * @param {string} props.as - HTML tag (default: 'div')
 * @param {React.ReactNode} props.children - Child elements
 */
export default function StaggerItem({
  children,
  index = 0,
  direction = 'up',
  customDelay,
  className = '',
  style = {},
  as: Component = 'div',
  ...props
}) {
  const { isVisible, staggerInterval, baseDelay } = useStagger();

  const delayMs = customDelay !== undefined 
    ? customDelay 
    : baseDelay + (index * staggerInterval);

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
    transitionDelay: `${delayMs}ms`
  };

  return (
    <Component
      className={`reveal-base ${getDirectionClass()} ${isVisible ? 'reveal-visible' : ''} ${className}`}
      style={combinedStyles}
      {...props}
    >
      {children}
    </Component>
  );
}
