import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { BadgeCheck, Lock, ShieldCheck, X } from 'lucide-react';
import styles from './IsoCertificationIntro.module.css';

/*
 * Set this to the exact standard on Tramo's certificate (e.g. 'ISO 9001:2015'
 * or 'ISO/IEC 27001:2022') to show it in the intro card and the badge.
 * Leave it empty to show the generic "ISO Certified" wording only.
 */
const ISO_STANDARD = 'ISO/IEC 27001';

const AUTO_CLOSE_MS = 4600;
const EXIT_MS = 450;

// Plays on every full page load / refresh (not on in-app route changes).
function shouldPlayIntro() {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export default function IsoCertificationIntro() {
  // 'intro' -> 'leaving' -> 'badge'
  const [phase, setPhase] = useState(() => (shouldPlayIntro() ? 'intro' : 'badge'));

  const close = useCallback(() => {
    setPhase((current) => (current === 'intro' ? 'leaving' : current));
  }, []);

  useEffect(() => {
    if (phase === 'intro') {
      const timer = window.setTimeout(close, AUTO_CLOSE_MS);
      const onKey = (event) => {
        if (event.key === 'Escape') close();
      };
      window.addEventListener('keydown', onKey);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener('keydown', onKey);
      };
    }
    if (phase === 'leaving') {
      const timer = window.setTimeout(() => setPhase('badge'), EXIT_MS);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [phase, close]);

  const showIntro = phase === 'intro' || phase === 'leaving';
  const certLabel = ISO_STANDARD ? `${ISO_STANDARD} Certified` : 'ISO Certified';

  return createPortal(
    <>
      {showIntro && (
        <div
          className={`${styles.overlay} ${phase === 'leaving' ? styles.leaving : ''}`}
          onClick={close}
          role="presentation"
        >
          <div
            className={styles.card}
            role="dialog"
            aria-modal="true"
            aria-labelledby="iso-intro-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className={styles.closeBtn} onClick={close} aria-label="Close">
              <X size={18} strokeWidth={2} />
            </button>

            <div className={styles.seal} aria-hidden="true">
              <svg className={styles.sealRing} viewBox="0 0 160 160">
                <circle className={styles.ringTrack} cx="80" cy="80" r="74" />
                <circle className={styles.ringDraw} cx="80" cy="80" r="74" pathLength="100" />
                <circle className={styles.ringInner} cx="80" cy="80" r="64" />
              </svg>
              <img src="/assets/logos/iso-27001-seal.png" alt="" className={styles.sealLogo} />
              <span className={styles.sealCheck}>
                <BadgeCheck size={22} strokeWidth={2.2} />
              </span>
            </div>

            <p className={`${styles.eyebrow} ${styles.reveal}`} style={{ '--d': '0.55s' }}>
              Certified Excellence
            </p>
            <h2 id="iso-intro-title" className={`${styles.title} ${styles.reveal}`} style={{ '--d': '0.65s' }}>
              An ISO Certified Company
            </h2>
            {ISO_STANDARD && (
              <p className={`${styles.standard} ${styles.reveal}`} style={{ '--d': '0.72s' }}>
                {ISO_STANDARD}
              </p>
            )}
            <p className={`${styles.body} ${styles.reveal}`} style={{ '--d': '0.8s' }}>
              Tramo Technolab Private Limited is certified for its Information Security
              Management System, keeping partner and customer data protected to
              international standards.
            </p>

            <ul className={`${styles.pillars} ${styles.reveal}`} style={{ '--d': '0.95s' }}>
              <li>
                <Lock size={16} strokeWidth={2} aria-hidden="true" />
                Confidentiality
              </li>
              <li>
                <ShieldCheck size={16} strokeWidth={2} aria-hidden="true" />
                Integrity
              </li>
              <li>
                <BadgeCheck size={16} strokeWidth={2} aria-hidden="true" />
                Availability
              </li>
            </ul>

            <span
              className={styles.progress}
              style={{ '--auto-close': `${AUTO_CLOSE_MS}ms` }}
              aria-hidden="true"
            />
          </div>
        </div>
      )}

      {phase === 'badge' && (
        <div className={styles.badge} role="note" aria-label={certLabel}>
          <img src="/assets/logos/iso-27001-seal.png" alt="" className={styles.badgeLogo} />
          <span className={styles.badgeText}>
            <strong>{certLabel}</strong>
            <small>Information Security</small>
          </span>
        </div>
      )}
    </>,
    document.body
  );
}
