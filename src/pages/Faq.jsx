import React, { useState } from 'react';
import { 
  ChevronDown, Search, Phone, Mail 
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import TatTable from '../components/TatTable';
import Reveal from '../components/motion/Reveal';
import StaggerContainer from '../components/motion/StaggerContainer';
import StaggerItem from '../components/motion/StaggerItem';
import { faqCategories, faqItems } from '../data/faqData';
import styles from './Faq.module.css';

export default function Faq() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFaqs = faqItems.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="Frequently Asked Questions & Support — Tramo"
        description="Official FAQ knowledge base, TAT SLAs, merchant guidelines, and customer care escalation channels for Tramo Technolab."
      />

      {/* Header */}
      <section className={styles.heroSection}>
        <div className="site-container">
          <Reveal direction="up" delay={30}>
            <span className="badge badge-neutral" style={{ marginBottom: '0.75rem' }}>Support & Resolution</span>
            <h1 className={styles.pageTitle}>
              Knowledge Base & Operational Support
            </h1>
            <p className={styles.pageSubtitle}>
              Operational guidance regarding domestic money transfers, biometric cash withdrawals, onboarding TATs, and dispute resolution channels.
            </p>

            <div className={styles.searchBarWrapper}>
              <Search className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search documentation (e.g. AePS, DMT pending, KYC, Bank timeout)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Category Pills */}
      <div className="site-container">
        <Reveal direction="up" delay={50}>
          <div className={styles.categoryPills}>
            {faqCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`${styles.catBtn} ${activeCategory === cat ? styles.catBtnActive : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* FAQ Accordion */}
        <StaggerContainer className={styles.accordionList} staggerInterval={40}>
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <StaggerItem
                key={faq.id}
                index={idx}
                className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className={styles.faqQuestionBtn}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span className="badge badge-neutral" style={{ fontSize: '0.65rem' }}>
                      {faq.category}
                    </span>
                    <span className={styles.questionText}>
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    style={{
                      width: 15,
                      height: 15,
                      color: 'var(--text-muted)',
                      transform: isOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                      flexShrink: 0
                    }}
                  />
                </button>

                {isOpen && (
                  <div className={styles.faqAnswer}>
                    {faq.answer}
                  </div>
                )}
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* TAT Table Section */}
        <section className={styles.tatSection}>
          <Reveal direction="up" delay={50}>
            <TatTable />
          </Reveal>
        </section>

        {/* Support Helpdesk Cards */}
        <section style={{ paddingBottom: '3rem' }}>
          <Reveal direction="up" delay={40}>
            <div style={{ textAlign: 'center', maxWidth: 650, margin: '0 auto 2rem' }}>
              <span className="badge badge-neutral" style={{ marginBottom: '0.5rem' }}>Direct Escalation Desks</span>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)', marginTop: 4 }}>
                Enterprise Support & Operations Helpdesk
              </h2>
            </div>
          </Reveal>

          <StaggerContainer className={styles.helpdeskGrid} staggerInterval={80}>
            <StaggerItem index={0} className={`${styles.helpCard} hover-lift`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone style={{ width: 16, height: 16, color: 'var(--brand-red)' }} />
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>Central Support Lines</h3>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Direct telephonic reconciliation with NOC operations in Noida.
              </p>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-main)', fontSize: '0.95rem', marginTop: 4 }}>
                0120-4315451 • 0120-4315450
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Monday–Saturday, 9:30 AM – 6:30 PM IST</span>
            </StaggerItem>

            <StaggerItem index={1} className={`${styles.helpCard} hover-lift`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail style={{ width: 16, height: 16, color: 'var(--brand-red)' }} />
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>Official Email Desks</h3>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Transaction dispute resolution and institutional partner escalations.
              </p>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-main)', fontSize: '0.95rem', marginTop: 4 }}>
                support@tramo.in • info@tramo.in
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>24-hour business response SLA</span>
            </StaggerItem>
          </StaggerContainer>
        </section>

      </div>
    </div>
  );
}
