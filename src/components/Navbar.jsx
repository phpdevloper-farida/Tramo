import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LogIn } from 'lucide-react';
import TopContactStrip from './TopContactStrip';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Reset states on route change
  useEffect(() => {
    setIsOpen(false);
    document.body.style.overflow = '';
  }, [location.pathname, location.hash]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Scroll listener for sticky navbar with RAF throttling & state diffing
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const shouldScroll = window.scrollY > 15;
          setIsScrolled((prev) => (prev !== shouldScroll ? shouldScroll : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Solutions", path: "/products" },
    { name: "Tramo Giftings", path: "/corporate-gifting" },
    { name: "About Tramo", path: "/about" },
    { name: "Credit for Bharat", path: "/lending" },
    { name: "Roadmap 2030", path: "/future-plan" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" }
  ];

  const isHome = location.pathname === '/';

  return (
    <>
      <div className={styles.navbarFixedWrapper}>
        <TopContactStrip />
        <header className={`${styles.header} ${styles.lightNav} ${isScrolled ? styles.scrolled : ''}`}>
          <div className={styles.headerContainer}>

            {/* 1. LEFT: OFFICIAL TRAMO BRAND LOGO (CLEAN PRIMARY RED & BLACK LOGO) */}
            <Link to="/" className={styles.logoLink} aria-label="Tramo Home">
              <img
                src="/assets/logos/tramo-logo-primary.svg"
                alt="Tramo Technolab"
                className={styles.logoImg}
              />
              <div className={styles.logoFallback} style={{ display: 'none' }}>
                <div className={styles.logoMark}>T</div>
                <div className={styles.brandTextGroup}>
                  <span className={styles.brandName}>TRAMO</span>
                  <span className={styles.brandSub}>Financial Infrastructure</span>
                </div>
              </div>
            </Link>

            {/* 2. CENTER: CLEAN DIRECT NAVIGATION LINKS (NO DROPDOWN) */}
            <nav className={styles.desktopNav}>
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path || 
                  (link.path === '/blogs' && location.pathname.startsWith('/blog'));
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''} ${link.highlight ? styles.highlightLink : ''}`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* 3. RIGHT: HORIZONTAL SIDE-BY-SIDE CTAs */}
            <div className={styles.actionsGroup}>
              <a
                href="https://partner.tramo.pro/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.partnerBtn}
                title="Admin & Channel Partner Portal"
              >
                <span>Tramo Pro</span>
              </a>
              <a
                href="https://www.comrade.tramo.in/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.profileBtn}
                title="Retailer & Merchant Login (Comrade)"
              >
                <LogIn style={{ width: 14, height: 14, color: '#ffffff' }} />
                <span>Comrade</span>
              </a>
            </div>

            {/* 4. MOBILE & TABLET CONTROLS (< 1024px) */}
            <div className={styles.mobileControls}>
              <a
                href="https://partner.tramo.pro/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.tabletPartnerBtn} ${styles.mobileProBtn}`}
                title="Admin & Channel Partner Portal"
              >
                <span>Tramo Pro</span>
              </a>

              <a
                href="https://www.comrade.tramo.in/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.tabletPartnerBtn}
                title="Merchant Login (Comrade)"
              >
                <LogIn style={{ width: 14, height: 14, color: '#ffffff' }} />
                <span>Comrade</span>
              </a>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className={styles.mobileToggle}
                aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              >
                {isOpen ? <X style={{ width: 22, height: 22, color: '#090d16' }} /> : <Menu style={{ width: 22, height: 22, color: '#090d16' }} />}
              </button>
            </div>

          </div>
        </header>
      </div>

      {/* 5. LUXURY INSTITUTIONAL MOBILE DRAWER */}
      {isOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div className={styles.drawerTop}>
            <div className={styles.drawerSection}>
              <span className={styles.drawerSectionTitle}>Navigation Menus</span>
              <div className={styles.drawerLinksList}>
                {navLinks.map((link, idx) => {
                  const isActive = location.pathname === link.path || 
                    (link.path === '/blogs' && location.pathname.startsWith('/blog'));
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`${styles.drawerLink} ${isActive ? styles.drawerLinkActive : ''}`}
                      style={{ animationDelay: `${idx * 35}ms` }}
                    >
                      <span className={styles.drawerLinkText}>{link.name}</span>
                      <span className={styles.drawerLinkChevron}>›</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Actions & Portals */}
          <div className={styles.drawerActions}>
            <span className={styles.drawerSectionTitle}>Institutional Portals</span>
            <div className={styles.drawerButtonsGrid}>
              <a
                href="https://partner.tramo.pro/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className={styles.drawerPartnerBtn}
              >
                <span>Tramo Pro Portal</span>
                <span className={styles.drawerBtnSub}>Admin & Channel Switch</span>
              </a>

              <a
                href="https://www.comrade.tramo.in/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className={styles.drawerProfileBtn}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <LogIn style={{ width: 16, height: 16, color: 'var(--brand-red)' }} />
                  <span>Comrade Login</span>
                </div>
                <span className={styles.drawerBtnSub}>Retailer & Merchant Banking</span>
              </a>
            </div>

            <div className={styles.drawerFooterInfo}>
              <span>Support: 0120-4315451 • contact@tramo.in</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
