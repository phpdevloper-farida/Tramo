import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle2, Copy, Check, Terminal, Code2, 
  Activity, ShieldCheck, Zap, Server, Layers, Cpu,
  IndianRupee, Fingerprint, FileText, Store, UserCheck, Calculator, CreditCard
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import VideoPlayer from '../components/VideoPlayer';
import TypewriterText from '../components/motion/TypewriterText';
import InteractiveSolutionsShowcase from '../components/InteractiveSolutionsShowcase';
import { productsData } from '../data/productsData';
import styles from './Products.module.css';

const gradientCards = [
  {
    id: 'credit-card',
    icon: 'IndianRupee',
    title: 'Credit Card Application',
    desc: 'At Tramo, We facilitate seamless credit card applications. We allow our customers to choose credit card from the best options currently available in the market.',
    variant: 'bright'
  },
  {
    id: 'aeps',
    icon: 'Fingerprint',
    title: 'AEPS Integration',
    desc: 'Give your clients the convenience of making transactions using their Aadhar-linked accounts by integrating the Aadhar Enabled Payment System into your business. Through our integration, financial transactions are quick, secure, and paperless.',
    variant: 'dark'
  },
  {
    id: 'bbps',
    icon: 'FileText',
    title: 'BBPS and Recharges Integration',
    desc: 'With the integration of the Bharat Bill Payment System, stay ahead in the digital payment market. Give your clients the option to pay fees, recurring payments, and utility bills, mobile and DTH recharges using a single platform for a safe and convenient experience.',
    variant: 'bright'
  },
  {
    id: 'matm',
    icon: 'Store',
    title: 'Micro-ATM & Cash Withdrawal',
    desc: 'Empower retail merchant touchpoints with EMV Chip & PIN card swiping machines for instant debit card cash withdrawals, mini-statement retrieval, and real-time ledger settlement.',
    variant: 'dark'
  },
  {
    id: 'pan',
    icon: 'UserCheck',
    title: 'PAN & Identity Verification',
    desc: 'Automated NSDL and UTIITSL PAN validation switch for instant paperless customer KYC onboarding, biometric Aadhaar mapping, and real-time merchant background authentication.',
    variant: 'bright'
  },
  {
    id: 'dmt',
    icon: 'Calculator',
    title: 'Domestic Money Remittance (DMT)',
    desc: 'Instant 24x7 assisted IMPS remittance corridors connecting migrant workers to all nationalized and private commercial banks with automated IFSC routing and zero dispute TAT.',
    variant: 'dark'
  }
];

function CardIcon({ name, size = 38 }) {
  const iconProps = { style: { width: size, height: size, color: '#ffffff' } };
  switch (name) {
    case 'IndianRupee': return <IndianRupee {...iconProps} />;
    case 'Fingerprint': return <Fingerprint {...iconProps} />;
    case 'FileText': return <FileText {...iconProps} />;
    case 'Store': return <Store {...iconProps} />;
    case 'UserCheck': return <UserCheck {...iconProps} />;
    case 'Calculator': return <Calculator {...iconProps} />;
    default: return <CreditCard {...iconProps} />;
  }
}

export default function Products() {
  const [selectedSolution, setSelectedSolution] = useState(productsData[0]);
  const [copiedId, setCopiedId] = useState(null);
  const [activeTab, setActiveTab] = useState('payload');

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="Enterprise Financial Solutions & API Rails — Tramo"
        description="Comprehensive financial services stack including AePS biometric cash withdrawals, instant DMT remittances, BBPS utilities, Mobile Recharges, Loan EMI Collection, Travel Services, and enterprise APIs."
      />

      {/* =========================================================================
          SECTION 01: EDITORIAL INTRO & INTERACTIVE SOLUTIONS SHOWCASE DECK
          ========================================================================= */}
      <section className={styles.interactiveShowcaseSection}>
        <div className="site-container">
          
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <Reveal direction="up" delay={30}>
                <span className={styles.heroEyebrow}>FULL-STACK BANKING RAILS</span>
              </Reveal>
              <Reveal direction="up" delay={50}>
                <h1 className={styles.sectionHeading}>
                  Full-Stack Foundations of{' '}
                  <TypewriterText
                    words={[
                      'Last-Mile Financial Access.',
                      'Biometric Cash-Out Rails.',
                      'Assisted Remittances.',
                      'BBPS Utility Switches.',
                      'Enterprise Gift Cards.'
                    ]}
                    typingSpeed={70}
                    deletingSpeed={35}
                    pauseDuration={2300}
                  />
                </h1>
              </Reveal>
              <Reveal direction="up" delay={70}>
                <p className={styles.sectionDesc}>
                  Modular transaction switches engineered for high concurrency, sub-2s latency, and seamless integration with India's commercial banking grid.
                </p>
              </Reveal>
              <Reveal direction="up" delay={90}>
                <div className={styles.heroActions}>
                  <Link to="/contact" className="btn btn-primary btn-lg">
                    <span>Integrate APIs</span>
                    <ArrowRight style={{ width: 16, height: 16 }} />
                  </Link>
                  <a href="#solutions-suite" className="btn btn-secondary btn-lg">
                    <span>View All Services</span>
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal direction="left" delay={50} className={styles.heroImageCol}>
              <div className={styles.heroImageWrapper}>
                <VideoPlayer
                  src="/assets/videos/video1.mp4"
                  poster="/assets/videos/posters/video1_poster.jpg"
                  title="High-Throughput Banking API Gateway"
                  subtitle="TLS 1.3 • Automated Banking Ledger Sync • NPCI Certified"
                  aspectRatio="16/9"
                />
              </div>
            </Reveal>
          </div>

          {/* Interactive Card Deck */}
          <div id="solutions-suite" style={{ marginTop: '3.5rem' }}>
            <InteractiveSolutionsShowcase onSelectSolutionForCode={setSelectedSolution} />
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 02: ASYMMETRICAL GRADIENT CARDS GRID (Screenshot Design)
          ========================================================================= */}
      <section className={styles.gradientCardsSection}>
        <div className="site-container">
          
          <Reveal direction="up" delay={30}>
            <div className={styles.gradientGridHeader}>
              <span className={styles.heroEyebrow}>CORE INTEGRATION PRODUCTS</span>
              <h2 className={styles.sectionHeading}>
                Turnkey Banking, Bill Payment & Verification Modules.
              </h2>
              <p className={styles.sectionDesc}>
                Institutional-grade financial micro-services ready for rapid API integration or distributor retail deployment across India.
              </p>
            </div>
          </Reveal>

          <div className={styles.gradientCardsGrid}>
            {gradientCards.map((card, idx) => (
              <Reveal key={card.id} direction="up" delay={40 * idx}>
                <div className={`${styles.gradientCard} ${card.variant === 'bright' ? styles.cardGradientBright : styles.cardGradientDark}`}>
                  <div className={styles.gradientCardIconWrapper}>
                    <CardIcon name={card.icon} size={36} />
                  </div>
                  <h3 className={styles.gradientCardTitle}>{card.title}</h3>
                  <p className={styles.gradientCardDesc}>{card.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 03: DEVELOPER API SANDBOX & LIVE PAYLOAD EXPLORER
          ========================================================================= */}
      <section className={styles.apiSandboxSection} id="api-sandbox">
        <div className="site-container">
          
          <Reveal direction="up" delay={50}>
            <div className={styles.sandboxHeaderBox}>
              <div className={styles.sandboxHeaderLeft}>
                <span className={styles.sandboxEyebrow}>DEVELOPER PLAYGROUND</span>
                <h3 className={styles.sandboxTitle}>
                  Interactive API Schema & Endpoint Explorer
                </h3>
                <p className={styles.sandboxDesc}>
                  Inspect live JSON request payloads, authentication headers, and webhook specifications for <strong style={{ color: 'var(--text-main)' }}>{selectedSolution.name}</strong>.
                </p>
              </div>

              <div className={styles.sandboxHeaderRight}>
                <div className={styles.solutionSelectorBadge} style={{ borderColor: `${selectedSolution.accentColor}55` }}>
                  <span className={styles.activeDot} style={{ background: selectedSolution.accentColor }} />
                  <span>{selectedSolution.name}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={80}>
            <div className={styles.sandboxTerminalWindow}>
              
              {/* Terminal Titlebar */}
              <div className={styles.terminalTitlebar}>
                <div className={styles.terminalNavTabs}>
                  <button
                    type="button"
                    onClick={() => setActiveTab('payload')}
                    className={`${styles.termTabBtn} ${activeTab === 'payload' ? styles.termTabBtnActive : ''}`}
                  >
                    <Code2 style={{ width: 14, height: 14 }} />
                    <span>Request Payload</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('headers')}
                    className={`${styles.termTabBtn} ${activeTab === 'headers' ? styles.termTabBtnActive : ''}`}
                  >
                    <Layers style={{ width: 14, height: 14 }} />
                    <span>Auth Headers</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('response')}
                    className={`${styles.termTabBtn} ${activeTab === 'response' ? styles.termTabBtnActive : ''}`}
                  >
                    <Activity style={{ width: 14, height: 14 }} />
                    <span>Mock Response (200 OK)</span>
                  </button>
                </div>

                <div className={styles.terminalActions}>
                  <div className={styles.endpointPill}>
                    <span className={styles.httpBadge}>{selectedSolution.apiSnippet.method}</span>
                    <span className={styles.endpointPath}>{selectedSolution.apiSnippet.endpoint}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(
                      activeTab === 'payload' 
                        ? selectedSolution.apiSnippet.payload 
                        : activeTab === 'headers' 
                          ? `{\n  "Authorization": "Bearer trm_sec_live_9981290381029",\n  "X-Tramo-Client-ID": "CLIENT_CORP_0921",\n  "Content-Type": "application/json",\n  "X-Signature-HMAC": "sha256=d3f2c98a1e..."\n}`
                          : `{\n  "status": "SUCCESS",\n  "code": 200,\n  "message": "Transaction routed successfully through banking switch",\n  "transaction_id": "TXN_TRM_${Date.now()}",\n  "timestamp": "${new Date().toISOString()}",\n  "settlement_status": "INSTANT_SETTLED"\n}`,
                      selectedSolution.id + activeTab
                    )}
                    className={styles.copyTerminalBtn}
                    aria-label="Copy code"
                  >
                    {copiedId === selectedSolution.id + activeTab ? (
                      <>
                        <Check style={{ width: 13, height: 13, color: '#34d399' }} />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy style={{ width: 13, height: 13 }} />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Terminal Body */}
              <div className={styles.terminalContentBody}>
                <pre className={styles.terminalPreCode}>
                  <code>
                    {activeTab === 'payload' && selectedSolution.apiSnippet.payload}
                    {activeTab === 'headers' && `{\n  "Authorization": "Bearer trm_sec_live_9981290381029",\n  "X-Tramo-Client-ID": "CLIENT_CORP_0921",\n  "Content-Type": "application/json",\n  "X-Signature-HMAC": "sha256=d3f2c98a1e9481b29a8f4c2e910a"\n}`}
                    {activeTab === 'response' && `{\n  "status": "SUCCESS",\n  "code": 200,\n  "message": "Transaction routed successfully through banking switch",\n  "transaction_id": "TXN_TRM_891278190",\n  "timestamp": "${new Date().toISOString()}",\n  "latency_ms": 42,\n  "settlement_status": "INSTANT_SETTLED"\n}`}
                  </code>
                </pre>
              </div>

              {/* Terminal Footer Info */}
              <div className={styles.terminalFooterInfo}>
                <div className={styles.footerSpec}>
                  <Server style={{ width: 14, height: 14, color: '#38bdf8' }} />
                  <span>Protocol: REST / HTTPS JSON</span>
                </div>
                <div className={styles.footerSpec}>
                  <ShieldCheck style={{ width: 14, height: 14, color: '#34d399' }} />
                  <span>Security: HMAC-SHA256 & TLS 1.3</span>
                </div>
                <div className={styles.footerSpec}>
                  <Zap style={{ width: 14, height: 14, color: '#f59e0b' }} />
                  <span>Sandbox Rate Limit: 500 req/sec</span>
                </div>
              </div>

            </div>
          </Reveal>

        </div>
      </section>

      {/* =========================================================================
          SECTION 04: BOTTOM CALL TO ACTION: DEVELOPER INTEGRATION
          ========================================================================= */}
      <section className={styles.bottomCtaSection}>
        <div className="site-container">
          <Reveal direction="up" delay={50}>
            <div className={styles.bottomCtaBox}>
              <span className={styles.heroEyebrow}>START INTEGRATING</span>
              <h2 className={styles.bottomCtaTitle}>
                Connect Your Platform to Tramo Rails.
              </h2>
              <p className={styles.bottomCtaDesc}>
                Access full developer documentation, sandbox API credentials, and dedicated integration support from our engineering desk.
              </p>

              <div className={styles.ctaButtonGroup}>
                <Link to="/contact" className="btn btn-primary btn-lg">
                  <span>Request Sandbox Access</span>
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </Link>
                <Link to="/lending" className="btn btn-secondary btn-lg">
                  <span>Explore Co-Lending Rails</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
