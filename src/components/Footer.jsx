import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Phone, Mail, MapPin, ArrowRight
} from 'lucide-react';
import Reveal from './motion/Reveal';
import StaggerContainer from './motion/StaggerContainer';
import StaggerItem from './motion/StaggerItem';
import styles from './Footer.module.css';

export default function Footer({ theme = 'light' }) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const popupTimeoutRef = useRef(null);
  const isDark = theme === 'dark';
  const location = useLocation();
  const showCta = !location.pathname.startsWith('/contact') && !location.pathname.startsWith('/about');

  const handleMouseEnter = () => {
    if (popupTimeoutRef.current) {
      clearTimeout(popupTimeoutRef.current);
    }
    setIsPopupOpen(true);
  };

  const handleMouseLeave = () => {
    popupTimeoutRef.current = setTimeout(() => {
      setIsPopupOpen(false);
    }, 280);
  };

  useEffect(() => {
    return () => {
      if (popupTimeoutRef.current) {
        clearTimeout(popupTimeoutRef.current);
      }
    };
  }, []);

  return (
    <footer className={`${styles.footer} ${isDark ? styles.footerDark : ''}`}>
      <div className="site-container">

        {/* Top CTA Banner */}
        {showCta && (
          <Reveal direction="up" delay={50}>
            <div className={styles.ctaBar}>
              <div className={styles.ctaContent}>
                <span className="badge badge-red">Enterprise Infrastructure</span>
                <h3 className={styles.ctaTitle}>
                  Connect Your Business with India's Premier Last-Mile Network
                </h3>
                <p className={styles.ctaDesc}>
                  Integrate your capital, banking rails, or enterprise distribution with Tramo's high-speed API switch and 1 Lakh+ physical merchant points.
                </p>
              </div>

              <div className={styles.ctaActions}>
                <Link to="/contact" className="btn btn-primary btn-md">
                  <span>Partner With Us</span>
                  <ArrowRight style={{ width: 14, height: 14 }} />
                </Link>
                <Link to="/lending" className="btn btn-secondary btn-md">
                  <span>Credit for Bharat</span>
                </Link>
              </div>
            </div>
          </Reveal>
        )}

        {/* Footer Grid */}
        <StaggerContainer className={styles.footerGrid} staggerInterval={100}>

          {/* Column 1: Brand & Contact */}
          <StaggerItem index={0} className={styles.brandCol}>
            <Link to="/" aria-label="Tramo Home">
              <img
                src={isDark ? "/assets/logos/tramo-white-logo.png" : "/assets/logos/tramo-logo-primary.svg"}
                alt="Tramo Technolab"
                className={styles.footerLogoImg}
                onError={(e) => {
                  e.target.src = isDark ? "/assets/logos/tramo-logo-reversed.svg" : "/assets/logos/tramo-logo-primary.svg";
                }}
              />
            </Link>

            <p className={styles.brandDesc}>
              Tramo Technolab Private Limited (CIN: U72501UP2018PTC106704) is a technology-led financial infrastructure company driving alternate banking across Bharat.
            </p>

            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <MapPin style={{ width: 15, height: 15, color: 'var(--brand-red)', flexShrink: 0, marginTop: 2 }} />
                <span>H-87, Sector-63, Noida, Uttar Pradesh — 201301, India</span>
              </div>
              <div className={styles.contactItem}>
                <Phone style={{ width: 15, height: 15, color: isDark ? '#94a3b8' : 'var(--text-muted)', flexShrink: 0 }} />
                <span>Helplines: 0120-4315451, 0120-4315450</span>
              </div>
              <div className={styles.contactItem}>
                <Mail style={{ width: 15, height: 15, color: isDark ? '#94a3b8' : 'var(--text-muted)', flexShrink: 0 }} />
                <span>Corporate: info@tramo.in | Support: support@tramo.in</span>
              </div>
            </div>

            {/* Reference-style ISO Badge Card */}
            <div className={styles.referenceBadgeCard}>
              <div className={styles.referenceLogoBox}>
                <img
                  src="/assets/logos/iso-logo.jpg"
                  alt="International Organization for Standardization (ISO) logo"
                  className={styles.referenceLogoImg}
                  loading="lazy"
                />
              </div>
              <div className={styles.referenceTextBox}>
                <span className={styles.referenceEyebrow}>INTERNATIONAL BENCHMARK</span>
                <span className={styles.referenceTitle}>International Organization for Standardization</span>
              </div>
            </div>
          </StaggerItem>

          {/* Column 2: Navigation Links (from second image) */}
          <StaggerItem index={1}>
            <h4 className={styles.colHeader}>Navigation</h4>
            <ul className={styles.linkList}>
              <li className={styles.linkItem}>
                <Link to="/" className={styles.footerLinkBold}>HOME</Link>
              </li>
              <li className={styles.linkItem}>
                <Link to="/about" className={styles.footerLinkBold}>ABOUT TRAMO</Link>
              </li>
              <li className={styles.linkItem}>
                <Link to="/products" className={styles.footerLinkBold}>OUR OFFERINGS</Link>
              </li>
              <li className={styles.linkItem}>
                <Link to="/corporate-gifting" className={styles.footerLinkBold}>CORPORATE GIFTING</Link>
              </li>
              <li className={styles.linkItem}>
                <Link to="/lending" className={styles.footerLinkBold}>CREDIT FOR BHARAT</Link>
              </li>
              <li className={styles.linkItem}>
                <Link to="/future-plan" className={styles.footerLinkBold}>OUR FUTURE PLAN</Link>
              </li>
              <li className={styles.linkItem}>
                <Link to="/blogs" className={styles.footerLinkBold}>BLOGS & INSIGHTS</Link>
              </li>
              <li className={styles.linkItem}>
                <Link to="/contact" className={styles.footerLinkBold}>CONTACT US</Link>
              </li>
            </ul>
          </StaggerItem>

          {/* Column 3: Legal & Support Links (from second image) */}
          <StaggerItem index={2}>
            <h4 className={styles.colHeader}>Support & Policies</h4>
            <ul className={styles.linkList}>
              <li className={styles.linkItem}>
                <Link to="/faq" className={styles.footerLinkBold}>FREQUENTLY ASKED QUESTIONS (FAQ)</Link>
              </li>
              <li className={styles.linkItem}>
                <Link to="/legal/terms" className={styles.footerLinkBold}>TERMS AND CONDITIONS</Link>
              </li>
              <li className={styles.linkItem}>
                <Link to="/legal/privacy" className={styles.footerLinkBold}>PRIVACY POLICY</Link>
              </li>
              <li className={styles.linkItem}>
                <Link to="/legal/grievance" className={styles.footerLinkBold}>GRIEVANCE POLICY</Link>
              </li>
              <li className={styles.linkItem}>
                <Link to="/legal/refund" className={styles.footerLinkBold}>REFUND POLICY</Link>
              </li>
            </ul>
          </StaggerItem>

        </StaggerContainer>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <div className={styles.bottomMeta}>
            {/* Heptley Attribution with Hover/Tap Card */}
            <div
              className={`${styles.attributionContainer} ${isPopupOpen ? styles.popupActive : ''}`}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              tabIndex={0}
              aria-label="Developed & built by Heptley"
            >
              <span className={styles.attributionLabel}>Developed and built by</span>
              <a
                href="https://heptley.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.attributionLogoLink}
                aria-label="Heptley Webworks"
              >
                <img
                  src={isDark ? "/heptley-wordmark-reversed-500w.png" : "/heptley-wordmark-primary-500w.png"}
                  alt="heptley."
                  className={styles.heptleyLogo}
                />
              </a>

              {/* Hover / Tap Popup Card */}
              <div
                className={`${styles.heptleyPopup} ${isDark ? styles.popupDark : ''}`}
                role="tooltip"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className={styles.popupInner}>
                  <img
                    src={isDark ? "/heptley-wordmark-reversed-500w.png" : "/heptley-wordmark-primary-500w.png"}
                    alt="heptley."
                    className={styles.popupLogo}
                  />
                  <p className={styles.popupText}>
                    We build fast, honest websites for local businesses — and keep them running.
                  </p>
                  <a
                    href="https://heptley.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.popupButton}
                  >
                    <span>Get your website</span>
                    <span className={styles.popupArrow}>→</span>
                  </a>
                  <div className={styles.popupDivider} />
                  <div className={styles.popupFooterText}>
                    Heptley Webworks · New Delhi
                  </div>
                </div>
                <div className={styles.popupPointer} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
