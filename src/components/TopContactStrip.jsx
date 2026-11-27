import React from 'react';
import { createPortal } from 'react-dom';
import { Headset } from 'lucide-react';
import styles from './TopContactStrip.module.css';

export default function TopContactStrip() {
  return (
    <>
    <div className={styles.strip}>
      <div className={styles.container}>
        <div className={styles.contactGroup}>
          <a href="mailto:info@tramo.in" className={styles.item}>
            <img 
              src="/assets/logos/griddy-icons_email-filled.png" 
              alt="Email" 
              className={styles.icon} 
            />
            <span>info@tramo.in</span>
          </a>
          <span className={styles.divider} aria-hidden="true">|</span>
          <a href="mailto:support@tramo.in" className={styles.item}>
            <span>Support: support@tramo.in</span>
          </a>
          <span className={styles.divider} aria-hidden="true">|</span>
          <a href="tel:01204315451" className={styles.item}>
            <Headset aria-hidden="true" className={styles.icon} />
            <span>Helpline : 0120-4315451, 0120-4315450</span>
          </a>
        </div>
      </div>
    </div>
    {createPortal(
      <>
        <div className={styles.isoOverlay} aria-hidden="true" />
        <div className={styles.isoFloatingBadge} aria-label="ISO certification mark">
          <span className={styles.isoLandingBurst} aria-hidden="true" />
          <img
            src="/assets/logos/iso-mark.png"
            alt="ISO certification mark"
            className={styles.isoBadgeImage}
          />
        </div>
      </>,
      document.body
    )}
    </>
  );
}
