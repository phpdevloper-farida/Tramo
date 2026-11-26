import React, { useState, useEffect, useMemo } from 'react';
import { 
  ArrowLeft, 
  Search, 
  ShieldAlert, 
  CheckCircle2, 
  ChevronUp, 
  BookOpen, 
  Link as LinkIcon,
  Check
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import { termsMetadata, termsSections } from '../data/termsData';
import styles from './Terms.module.css';

export default function Terms() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSection, setActiveSection] = useState('section-1');
  const [copiedId, setCopiedId] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Filter sections by search term
  const filteredSections = useMemo(() => {
    if (!searchTerm.trim()) return termsSections;
    const query = searchTerm.toLowerCase();

    return termsSections.filter(sec => {
      // Check title
      if (sec.title.toLowerCase().includes(query) || sec.shortTitle.toLowerCase().includes(query)) {
        return true;
      }
      // Check subsections
      return sec.subsections.some(sub => {
        if (sub.title && sub.title.toLowerCase().includes(query)) return true;
        return sub.blocks.some(b => {
          if (b.type === 'paragraph' && b.text.toLowerCase().includes(query)) return true;
          if (b.type === 'bullets' && b.items.some(it => it.toLowerCase().includes(query))) return true;
          if (b.type === 'definitions' && b.items.some(d => d.term.toLowerCase().includes(query) || d.definition.toLowerCase().includes(query))) return true;
          return false;
        });
      });
    });
  }, [searchTerm]);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // Find section in view
      const sectionElements = termsSections.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i];
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(termsSections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyLink = (id) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="Terms and Conditions of Use — Tramo Technolab"
        description="Official 22-section Terms of Use and Master Service Agreement governing the Tramo Platform operated by Tramo Technolab Private Limited under the Information Technology Act, 2000 and RBI Master Directions."
      />

      <div className={styles.container}>
        {/* Top Navigation Row */}
        <div className={styles.topNavRow}>
          <Link to="/" className={styles.backLink}>
            <ArrowLeft style={{ width: 15, height: 15 }} /> Back to Home
          </Link>
        </div>

        {/* Hero Header Card */}
        <Reveal direction="up" delay={50}>
          <div className={styles.heroCard}>
            <div className={styles.badgesRow}>
              <span className="badge badge-neutral">Legal & Regulatory</span>
              <span className={styles.metaTag}>19 Pages • 22 Sections</span>
              <span className={styles.metaTag}>RBI & PMLA Compliant</span>
              <span className={styles.metaTag}>IT Act, 2000 Rule 3</span>
            </div>

            <h1 className={styles.pageTitle}>
              {termsMetadata.companyName}
            </h1>
            <div className={styles.pageSubtitle}>
              {termsMetadata.title} — {termsMetadata.subtitle}
            </div>

            {/* Metadata Grid */}
            <div className={styles.metaGrid}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Operating Entity</span>
                <span className={styles.metaVal}>Tramo Technolab Pvt. Ltd.</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Effective Date</span>
                <span className={styles.metaVal}>{termsMetadata.effectiveDate}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Document Version</span>
                <span className={styles.metaVal}>{termsMetadata.version}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Regulatory Framework</span>
                <span className={styles.metaVal}>RBI PA / PMLA / DPDP Act</span>
              </div>
            </div>

            {/* Statutory Important Notice Alert */}
            <div className={styles.importantAlert}>
              <div className={styles.alertIconCol}>
                <ShieldAlert style={{ width: 22, height: 22 }} />
              </div>
              <div>
                <div className={styles.alertTitle}>Important Notice — Please Read Carefully</div>
                <p className={styles.alertText}>{termsMetadata.importantNotice}</p>
              </div>
            </div>

            {/* Formal Preamble */}
            <div className={styles.preambleBox}>
              <div className={styles.preambleHeading}>Statutory Preamble & Electronic Record Notice</div>
              {termsMetadata.preamble.map((p, idx) => (
                <p key={idx} className={styles.preambleText}>{p}</p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Mobile Navigation Drawer Dropdown */}
        <div className={styles.mobileNavDrawer}>
          <label style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
            Jump to Section:
          </label>
          <select 
            className={styles.mobileNavSelect}
            value={activeSection}
            onChange={(e) => {
              const el = document.getElementById(e.target.value);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
                setActiveSection(e.target.value);
              }
            }}
          >
            {termsSections.map(s => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        {/* Main Content Layout: Sidebar + Sections */}
        <div className={styles.mainLayout}>
          {/* Desktop Sticky Table of Contents Sidebar */}
          <aside className={styles.sidebarCol}>
            <div className={styles.stickyNav}>
              <div className={styles.tocHeader}>
                <span className={styles.tocTitle}>
                  <BookOpen style={{ width: 14, height: 14 }} /> Table of Contents
                </span>
                <span className={styles.tocCount}>{termsSections.length} Sections</span>
              </div>

              {/* Quick Search Input */}
              <div className={styles.searchInputWrap}>
                <Search className={styles.searchIcon} style={{ width: 13, height: 13 }} />
                <input 
                  type="text"
                  placeholder="Search terms, KYC, liability..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={styles.tocSearchInput}
                />
              </div>

              {/* List of Navigation Links */}
              <nav className={styles.tocList}>
                {filteredSections.map(sec => {
                  const isActive = activeSection === sec.id;
                  return (
                    <a 
                      key={sec.id}
                      href={`#${sec.id}`}
                      className={`${styles.tocLink} ${isActive ? styles.tocLinkActive : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById(sec.id);
                        if (el) {
                          el.scrollIntoView({ behavior: 'smooth' });
                          setActiveSection(sec.id);
                        }
                      }}
                    >
                      <span className={styles.tocNum}>{sec.number}.</span>
                      <span>{sec.shortTitle}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Legal Sections Main Column */}
          <main className={styles.contentCol}>
            {filteredSections.length === 0 ? (
              <div className={styles.sectionCard} style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', margin: 0 }}>
                  No clauses found matching "<strong>{searchTerm}</strong>".
                </p>
                <button 
                  onClick={() => setSearchTerm('')}
                  className={styles.actionBtn}
                  style={{ marginTop: '1rem' }}
                >
                  Clear Filter
                </button>
              </div>
            ) : (
              filteredSections.map((sec) => (
                <section key={sec.id} id={sec.id} className={styles.sectionCard}>
                  {/* Section Title Header */}
                  <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>
                      {sec.title}
                    </h2>
                    <button 
                      onClick={() => handleCopyLink(sec.id)}
                      className={styles.sectionAnchorBtn}
                      title="Copy link to this clause"
                    >
                      {copiedId === sec.id ? (
                        <Check style={{ width: 15, height: 15, color: '#16a34a' }} />
                      ) : (
                        <LinkIcon style={{ width: 15, height: 15 }} />
                      )}
                    </button>
                  </div>

                  {/* Subsections and Blocks */}
                  {sec.subsections.map((sub, sIdx) => (
                    <div key={sub.subId || sIdx} className={styles.subsectionBlock}>
                      {sub.title && (
                        <h3 className={styles.subsectionTitle}>
                          {sub.title}
                        </h3>
                      )}

                      {/* Render Blocks */}
                      {sub.blocks && sub.blocks.map((block, bIdx) => {
                        if (block.type === 'paragraph') {
                          return (
                            <p key={bIdx} className={styles.paragraphText}>
                              {block.text}
                            </p>
                          );
                        }

                        if (block.type === 'bullets') {
                          return (
                            <ul key={bIdx} className={styles.bulletList}>
                              {block.items.map((item, itIdx) => (
                                <li key={itIdx} className={styles.bulletItem}>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          );
                        }

                        if (block.type === 'definitions') {
                          return (
                            <div key={bIdx} className={styles.definitionsGrid}>
                              {block.items.map((item, defIdx) => (
                                <div key={defIdx} className={styles.defCard}>
                                  <div className={styles.defTerm}>
                                    <CheckCircle2 style={{ width: 14, height: 14, color: 'var(--brand-red)' }} />
                                    <span>"{item.term}"</span>
                                  </div>
                                  <div className={styles.defMeaning}>
                                    {item.definition}
                                  </div>
                                </div>
                              ))}
                            </div>
                          );
                        }

                        if (block.type === 'contact_grid') {
                          return (
                            <div key={bIdx} className={styles.contactGrid}>
                              {block.items.map((item, cIdx) => (
                                <div key={cIdx} className={styles.contactCard}>
                                  <span className={styles.contactLabel}>{item.label}</span>
                                  {item.type === 'email' ? (
                                    <a href={`mailto:${item.value}`} className={styles.contactValue}>
                                      {item.value}
                                    </a>
                                  ) : item.type === 'link' ? (
                                    <a href={item.url} target="_blank" rel="noopener noreferrer" className={styles.contactValue} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                      {item.value} <ExternalLink style={{ width: 12, height: 12 }} />
                                    </a>
                                  ) : (
                                    <span className={styles.contactValue}>{item.value}</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          );
                        }

                        if (block.type === 'copyright') {
                          return (
                            <div key={bIdx} className={styles.copyrightNotice}>
                              {block.text}
                            </div>
                          );
                        }

                        return null;
                      })}
                    </div>
                  ))}
                </section>
              ))
            )}
          </main>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button 
          onClick={scrollToTop}
          className={styles.floatingTopBtn}
          title="Scroll to Top"
        >
          <ChevronUp style={{ width: 20, height: 20 }} />
        </button>
      )}
    </div>
  );
}
