import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * PageTransition Component
 * Provides a lightweight, smooth fade and slight upward settle when navigating between routes.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Route view
 */
export default function PageTransition({ children }) {
  const location = useLocation();
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    setIsActive(false);
    const rafId = requestAnimationFrame(() => {
      setIsActive(true);
    });
    return () => cancelAnimationFrame(rafId);
  }, [location.pathname]);

  return (
    <div
      key={location.pathname}
      className={`page-transition-enter ${isActive ? 'page-transition-enter-active' : ''}`}
      style={{ minHeight: '100%' }}
    >
      {children}
    </div>
  );
}
