import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, ShieldCheck, CheckCircle2, TrendingUp, 
  Users, Building2, Landmark, Activity, Wallet, Clock, Lock
} from 'lucide-react';
import LoanCalculator from '../components/LoanCalculator';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import StaggerContainer from '../components/motion/StaggerContainer';
import StaggerItem from '../components/motion/StaggerItem';
import VideoPlayer from '../components/VideoPlayer';
import styles from './Lending.module.css';

export default function Lending() {
  const loanJourneySteps = [
    { step: "01", title: "Discovery & Sourcing", desc: "Agent identifies active, verified transacting customers in the local cluster based on historical cash flow." },
    { step: "02", title: "Digital eKYC Onboarding", desc: "Assisted Aadhaar biometric eKYC and bank penny-drop validation completed in 10–15 minutes." },
    { step: "03", title: "Algorithmic Underwriting", desc: "Proprietary scoring engine assesses historical remittance volume, regularity, and retailer trust index." },
    { step: "04", title: "Instant Policy Sanction", desc: "Bank/NBFC rules engine validates credit policy and triggers automated instantaneous loan sanction." },
    { step: "05", title: "Direct IMPS Disbursement", desc: "Direct real-time payout directly into the borrower's verified bank account within seconds." },
    { step: "06", title: "Doorstep Cash Collection", desc: "Local face-to-face EMI cash collection handled by the originating agent at neighborhood retail store." },
    { step: "07", title: "Reconciliation & Ledgering", desc: "Continuous ledger reconciliation, automated repayment reminders, and real-time credit bureau reporting." }
  ];

  const coLendingBenefits = [
    {
      icon: Users,
      title: "81 Lakh+ Pre-Scored Transacting Base",
      desc: "Instant origination access without high customer acquisition costs (CAC) across Tier 2–6 towns and industrial clusters."
    },
    {
      icon: Landmark,
      title: "Co-Lending & FLDG Compliance",
      desc: "Fully aligned with Reserve Bank of India (RBI) Digital Lending Guidelines and First Loss Default Guarantee frameworks."
    },
    {
      icon: Wallet,
      title: "Doorstep EMI Recovery Moat",
      desc: "1 Lakh+ neighborhood merchants act as trusted physical collection points, significantly lowering default and delinquency rates."
    },
    {
      icon: Activity,
      title: "Real-Time Ledger Synchronization",
      desc: "Sub-second core banking ledger sync for both disbursements and daily micro-collections with instant SMS receipts."
    }
  ];

  const creditVerticals = [
    {
      id: 'merchant-capital',
      badge: 'MICRO-ENTERPRISE CREDIT',
      title: 'Merchant Working Capital',
      desc: "Empowering India's 1 Lakh+ verified neighborhood kiranas and retail shopkeepers with customized 30–90 day revolving credit lines to purchase inventory ahead of festive demand.",
      ticket: '₹25,000 – ₹2,00,000',
      tenor: '30 to 180 Days',
      image: '/images/lending/lending-merchant-working-capital.jpg',
      metric: '98.4% On-Time Collection'
    },
    {
      id: 'consumer-emi',
      badge: 'RETAIL ELECTRONICS & APPLIANCES',
      title: 'Consumer Durable Zero-Cost EMI',
      desc: 'Enabling semi-urban families to purchase essential household appliances, smartphones, and educational computers with assisted on-the-spot digital paperless EMI approvals.',
      ticket: '₹10,000 – ₹75,000',
      tenor: '3 to 12 Months',
      image: '/images/lending/lending-consumer-appliance-emi.jpg',
      metric: '< 10 Min Digital Sanction'
    },
    {
      id: 'personal-emergency',
      badge: 'DIGNIFIED FINANCIAL RELIEF',
      title: 'Personal & Emergency Credit',
      desc: 'Instant financial peace of mind for sudden hospitalizations, school fees, and agricultural inputs with transparent pricing, zero hidden charges, and direct IMPS disbursement.',
      ticket: '₹5,000 – ₹50,000',
      tenor: '1 to 6 Months',
      image: '/images/lending/lending-personal-emergency-credit.jpg',
      metric: 'Instant IMPS Payout'
    },
    {
      id: 'alternate-underwriting',
      badge: 'BHARAT CREDIT INTELLIGENCE',
      title: 'Alternate Cash Flow Underwriting',
      desc: 'Replacing missing CIBIL credit scores with continuous transaction ledger history, daily AePS footfalls, and verified merchant cash-flow velocity data across Bharat.',
      ticket: 'Dynamic Policy Engine',
      tenor: 'Continuous Scoring',
      image: '/images/home/home-aeps-biometric-banking.jpg',
      metric: '81L+ Pre-Scored Profiles'
    }
  ];

  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="Credit for Bharat — Institutional Co-Lending Platform — Tramo"
        description="Deploy loan balance sheets across 81 Lakh active transacting customers through 100+ enterprise clients and 1 Lakh+ physical field agents across India."
      />

      {/* =========================================================================
          SECTION 01: EDITORIAL LENDING HERO
          ========================================================================= */}
      <section className={styles.heroSection}>
        <div className="site-container">
          <div className={styles.heroGrid}>
            
            <Reveal direction="left" delay={30} className={styles.heroContent}>
              <div>
                <div className={styles.badgePill}>
                  <Landmark style={{ width: 14, height: 14, color: 'var(--brand-red)' }} />
                  <span>BANK / NBFC CO-LENDING INFRASTRUCTURE</span>
                </div>
              </div>

              <h1 className={styles.heroTitle}>
                Credit for Bharat: Deploying Balance Sheets at the Last Mile.
              </h1>

              <p className={styles.heroSubtitle}>
                Tramo partners with regulated Banks and NBFCs to supply micro-credit and working capital products deployed across our live base of 81 Lakh active transacting customers through 1 Lakh+ physical merchant agents.
              </p>

              <div className={styles.heroActions}>
                <Link to="/contact" className="btn btn-primary btn-lg">
                  <span>Connect with Capital Desk</span>
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </Link>

                <a href="#simulator" className="btn btn-secondary btn-lg">
                  <span>Open Portfolio Simulator</span>
                </a>
              </div>

              <div className={styles.heroMetricsStrip}>
                <div className={styles.metricItem}>
                  <span className={styles.metricVal}>81 Lakh+</span>
                  <span className={styles.metricLbl}>Active Borrowers</span>
                </div>
                <div className={styles.metricDivider} />
                <div className={styles.metricItem}>
                  <span className={styles.metricVal}>1 Lakh+</span>
                  <span className={styles.metricLbl}>Collection Nodes</span>
                </div>
                <div className={styles.metricDivider} />
                <div className={styles.metricItem}>
                  <span className={styles.metricVal}>100%</span>
                  <span className={styles.metricLbl}>RBI Compliant</span>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={50} className={styles.heroImageCol}>
              <div className={styles.heroImageWrapper}>
                <VideoPlayer
                  src="/assets/videos/video7.mp4"
                  poster="/assets/videos/posters/video7_poster.jpg"
                  title="Bank & NBFC Balance Sheet Deployment"
                  subtitle="FLDG Compliance & Automated Direct Core Banking Sync"
                  aspectRatio="16/9"
                />
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02: CO-LENDING VALUE PROPOSITION FOR INSTITUTIONS
          ========================================================================= */}
      <section className={styles.valuePropSection}>
        <div className="site-container">
          
          <div className={styles.sectionHeaderCenter}>
            <Reveal direction="up" delay={20}>
              <span className={styles.sectionEyebrow}>INSTITUTIONAL VALUE PROPOSITION</span>
              <h2 className={styles.sectionTitle}>
                Why Leading Lenders Partner with Tramo.
              </h2>
              <p className={styles.sectionDesc}>
                Traditional branch models face high customer acquisition and manual recovery costs. Tramo provides a tech-enabled distribution and collection highway.
              </p>
            </Reveal>
          </div>

          <StaggerContainer className={styles.benefitsGrid} staggerInterval={70}>
            {coLendingBenefits.map((b, idx) => {
              const IconComp = b.icon;
              return (
                <StaggerItem key={idx} index={idx} className={styles.benefitCard}>
                  <div className={styles.benefitIconBox}>
                    <IconComp style={{ width: 22, height: 22, color: 'var(--brand-red)' }} />
                  </div>
                  <h3 className={styles.benefitTitle}>{b.title}</h3>
                  <p className={styles.benefitDesc}>{b.desc}</p>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

        </div>
      </section>

      {/* =========================================================================
          SECTION 03: 4 CORE CREDIT VERTICALS (AUTHENTIC INDIAN PHOTOGRAPHY)
          ========================================================================= */}
      <section className={styles.verticalsSection}>
        <div className="site-container">
          
          <div className={styles.sectionHeaderCenter}>
            <Reveal direction="up" delay={20}>
              <span className={styles.sectionEyebrow}>PURPOSE-BUILT LOAN PRODUCTS</span>
              <h2 className={styles.sectionTitle}>
                Four Credit Engines Engineered for Bharat.
              </h2>
              <p className={styles.sectionDesc}>
                Each loan family is tailored to the distinct financial cadence of Indian retailers, salaried workforce, and rural households with transparent pricing and assisted recovery.
              </p>
            </Reveal>
          </div>

          <div className={styles.verticalsGrid}>
            {creditVerticals.map((vert, vIdx) => (
              <Reveal key={vert.id} direction="up" delay={40 * vIdx} className={styles.verticalCard}>
                <div className={styles.verticalImageWrapper}>
                  <img 
                    src={vert.image} 
                    alt={vert.title} 
                    className={styles.verticalImage}
                    loading="lazy"
                  />
                  <div className={styles.verticalImageScrim} />
                  <div className={styles.verticalBadgeTop}>
                    <span className={styles.verticalBadgeText}>{vert.badge}</span>
                  </div>
                  <div className={styles.verticalMetricPill}>
                    <TrendingUp style={{ width: 13, height: 13, color: 'var(--accent-emerald)' }} />
                    <span>{vert.metric}</span>
                  </div>
                </div>

                <div className={styles.verticalBody}>
                  <h3 className={styles.verticalTitle}>{vert.title}</h3>
                  <p className={styles.verticalDesc}>{vert.desc}</p>
                  
                  <div className={styles.verticalMetaRow}>
                    <div className={styles.verticalMetaItem}>
                      <span className={styles.metaLabel}>Ticket Size</span>
                      <span className={styles.metaValue}>{vert.ticket}</span>
                    </div>
                    <div className={styles.verticalMetaItem}>
                      <span className={styles.metaLabel}>Tenor Range</span>
                      <span className={styles.metaValue}>{vert.tenor}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 04: INTERACTIVE PORTFOLIO SIMULATOR
          ========================================================================= */}
      <section className={styles.simulatorSection} id="simulator">
        <div className="site-container">
          
          <div className={styles.sectionHeaderCenter}>
            <Reveal direction="up" delay={20}>
              <span className={styles.sectionEyebrow}>INTERACTIVE YIELD MODELING</span>
              <h2 className={styles.sectionTitle}>
                Loan Portfolio Parameter & Yield Simulator.
              </h2>
              <p className={styles.sectionDesc}>
                Model expected returns, tenors, monthly installments, and target borrower profiles across 4 core credit verticals.
              </p>
            </Reveal>
          </div>

          <Reveal direction="up" delay={50}>
            <div className={styles.calculatorWrapper}>
              <LoanCalculator />
            </div>
          </Reveal>

        </div>
      </section>

      {/* =========================================================================
          SECTION 04: THE 7-STAGE OPERATIONAL LIFECYCLE
          ========================================================================= */}
      <section className={styles.lifecycleSection}>
        <div className="site-container">
          
          <div className={styles.sectionHeaderCenter}>
            <Reveal direction="up" delay={20}>
              <span className={styles.sectionEyebrow}>GOVERNANCE & EXECUTION</span>
              <h2 className={styles.sectionTitle}>
                The 7-Stage End-to-End Loan Journey.
              </h2>
              <p className={styles.sectionDesc}>
                From local merchant sourcing to automated core banking reconciliation, every stage is audited, compliant, and transparent.
              </p>
            </Reveal>
          </div>

          <StaggerContainer className={styles.lifecycleGrid} staggerInterval={50}>
            {loanJourneySteps.map((s, idx) => (
              <StaggerItem key={idx} index={idx} className={styles.stepCard}>
                <div className={styles.stepHeader}>
                  <span className={styles.stepIndex}>{s.step}</span>
                  <span className={styles.stepBadge}>Stage {idx + 1}</span>
                </div>
                <h4 className={styles.stepTitle}>{s.title}</h4>
                <p className={styles.stepDesc}>{s.desc}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>

        </div>
      </section>

      {/* =========================================================================
          SECTION 05: CAPITAL DESK CTA
          ========================================================================= */}
      <section className={styles.ctaSection}>
        <div className="site-container">
          <Reveal direction="up" delay={40}>
            <div className={styles.ctaCard}>
              <span className={styles.sectionEyebrow}>CONNECT WITH LEADERSHIP</span>
              <h2 className={styles.ctaTitle}>
                Deploy Credit with Tramo's Co-Lending Desk.
              </h2>
              <p className={styles.ctaDesc}>
                Schedule a formal review with our founders and credit risk architects to evaluate underwriting parameters, API sandboxes, and portfolio allocation.
              </p>
              <div className={styles.ctaActions}>
                <Link to="/contact" className="btn btn-primary btn-lg">
                  <span>Schedule Capital Discussion</span>
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </Link>
                <Link to="/products" className="btn btn-secondary btn-lg">
                  <span>Explore Technical Rails</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
