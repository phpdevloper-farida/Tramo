import React, { useState, useEffect, useCallback, useMemo } from 'react';
import styles from './NavratriOverlay.module.css';
import {
  NAVRATRI_SCHEDULE,
  isDevelopmentEnvironment,
  isScheduleActive,
  DEV_TEST_STATES
} from './NavratriSchedule';


export default function NavratriOverlay() {
  const isDev = useMemo(() => isDevelopmentEnvironment(), []);

  // Development simulation state
  const [simulatedTimestamp, setSimulatedTimestamp] = useState(null);
  const [simulatedStateId, setSimulatedStateId] = useState(null);
  const [previewQueryActive, setPreviewQueryActive] = useState(false);

  // Check URL query parameters in development
  useEffect(() => {
    if (!isDev || typeof window === 'undefined') return;

    try {
      const params = new URLSearchParams(window.location.search);
      const isPreview = params.get('navratriPreview') === 'true';
      if (isPreview) {
        setPreviewQueryActive(true);
      }
    } catch {
      // Ignore URL parsing errors in dev
    }
  }, [isDev]);

  // Session dismissal state
  const [isDismissed, setIsDismissed] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      return sessionStorage.getItem(NAVRATRI_SCHEDULE.SESSION_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Calculate whether the promotional experience should be active
  const isCurrentlyActive = useMemo(() => {
    // In production, strictly evaluate the real system time against the IST window
    if (!isDev) {
      return isScheduleActive(Date.now());
    }

    // In development mode, check dev controls / preview query
    if (previewQueryActive) return true;
    if (simulatedTimestamp !== null) {
      return isScheduleActive(simulatedTimestamp);
    }
    return isScheduleActive(Date.now());
  }, [isDev, previewQueryActive, simulatedTimestamp]);

  // Overlay is visible if it is active AND not dismissed by the user
  const isVisible = useMemo(() => {
    if (isDismissed) return false;
    return isCurrentlyActive;
  }, [isCurrentlyActive, isDismissed]);

  // Dismiss handler
  const handleDismiss = useCallback((e) => {
    if (e && e.stopPropagation) {
      e.stopPropagation();
    }
    try {
      sessionStorage.setItem(NAVRATRI_SCHEDULE.SESSION_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors in restricted iframes
    }
    setPreviewQueryActive(false);
    setIsDismissed(true);
  }, []);

  // Lock body scroll while overlay is active
  useEffect(() => {
    if (isVisible) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isVisible]);

  // Keyboard accessibility: Escape key to close
  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleDismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible, handleDismiss]);

  // Dev Toolbar Callbacks
  const handleSelectDevState = useCallback((state) => {
    setSimulatedTimestamp(state.timestamp);
    setSimulatedStateId(state.id);
    setPreviewQueryActive(false);
    // When switching states in dev, un-dismiss to test immediately
    setIsDismissed(false);
  }, []);

  const handleResetClock = useCallback(() => {
    setSimulatedTimestamp(null);
    setSimulatedStateId(null);
    setPreviewQueryActive(false);
  }, []);

  const handleTogglePreviewQuery = useCallback(() => {
    setPreviewQueryActive((prev) => {
      const next = !prev;
      if (next) {
        setIsDismissed(false);
      }
      return next;
    });
  }, []);

  const handleResetSession = useCallback(() => {
    try {
      sessionStorage.removeItem(NAVRATRI_SCHEDULE.SESSION_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setIsDismissed(false);
  }, []);

  return (
    <>

      {/* Navratri Festive Promotional Overlay */}
      {isVisible && (
        <div
          className={styles.backdrop}
          onClick={handleDismiss}
          role="dialog"
          aria-modal="true"
          aria-label="Tramo Navratri & Durga Puja Festive Celebration"
        >
          <div
            className={styles.modalWrapper}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.card}>
              {/* Close Button */}
              <button
                type="button"
                className={styles.closeButton}
                onClick={handleDismiss}
                aria-label="Close promotional greeting and continue to website"
                title="Close and continue to website"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              {/* Poster Asset */}
              <img
                src={NAVRATRI_SCHEDULE.POSTER_PATH}
                alt="Tramo Navratri & Durga Puja Celebration - Wishing you all a very Happy Durga Puja, Powering the Nation's Digital Dreams"
                className={styles.poster}
                loading="eager"
                onError={(e) => {
                  // Fallback: If image fails to load, gracefully dismiss so the user is never blocked
                  console.warn('Navratri poster failed to load; gracefully closing overlay.');
                  handleDismiss();
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
