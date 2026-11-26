import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, ShieldCheck, Zap, Activity, CheckCircle2, 
  Terminal, Server, Fingerprint, Send, Receipt, Phone, 
  CreditCard, Gift, Plane, Code2, Building2, Users, 
  Network, TrendingUp, Lock, Award
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import StaggerContainer from '../components/motion/StaggerContainer';
import StaggerItem from '../components/motion/StaggerItem';
import AnimatedCounter from '../components/motion/AnimatedCounter';
import StackedServicesDrawers from '../components/StackedServicesDrawers';
import VideoPlayer from '../components/VideoPlayer';
import TypewriterText from '../components/motion/TypewriterText';
import { productsData } from '../data/productsData';
import PartnerLogosCarousel from '../components/PartnerLogosCarousel';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="Financial Infrastructure & Alternate Banking Platform — Tramo Technolab"
        description="Institutional financial infrastructure powering 83 Lakh+ customers, 1 Lakh+ merchant banking points, and 100+ enterprise platforms across India with high-availability switch routing and real-time reconciliation."
      />

      {/* =========================================================================
          SECTION 01: EDITORIAL HERO (COMPOSITION A + H)
          High-impact headline, live switch status, telemetry visual, dual CTAs
          ========================================================================= */}
      <section className={styles.heroSection}>
        {/* Left Side Color Palette / Brand Curve (Screenshot 2) */}
        <img 
          src="/images/home/hero-left-curve.png" 
          alt="" 
          className={styles.heroLeftCurve} 
          aria-hidden="true" 
        />

        <div className={`site-container ${styles.heroContainer}`}>
          <div className={styles.heroGrid}>
            
            {/* Left: Headline & Actions */}
            <div className={styles.heroContent}>
              <Reveal direction="up" delay={20}>
                <div className={styles.liveStatusPill}>
                  <span className={styles.pulseDot} />
                  <span className={styles.pulseText}>NPCI & Banking Switch Online • 99.8% Availability</span>
                </div>
              </Reveal>

              <Reveal direction="up" delay={40}>
                <h1 className={styles.heroHeadline}>
                  Financial Infrastructure Built for{' '}
                  <TypewriterText
                    words={[
                      'the Real Economy.',
                      '15 Crore Workers.',
                      '1 Lakh+ Kiranas.',
                      "Bharat's Future."
                    ]}
                    className={styles.headlineHighlight}
                    typingSpeed={75}
                    deletingSpeed={38}
                    pauseDuration={2400}
                  />
                </h1>
              </Reveal>

              <Reveal direction="up" delay={60}>
                <p className={styles.heroSubtitle}>
                  Connecting regulated commercial banking rails with India’s 15 Crore migrant workforce and underbanked population across 100,000+ physical neighborhood retail banking points.
                </p>
              </Reveal>

              <Reveal direction="up" delay={80}>
                <div className={styles.heroActions}>
                  <Link to="/contact" className={`btn btn-lg ${styles.heroPrimaryBtn}`}>
                    <span>Partner as Enterprise / Bank</span>
                    <ArrowRight style={{ width: 16, height: 16 }} />
                  </Link>

                  <Link to="/products" className={`btn btn-lg ${styles.heroSecondaryBtn}`}>
                    <span>Explore Solutions Suite</span>
                    <ArrowRight style={{ width: 16, height: 16 }} />
                  </Link>
                </div>
              </Reveal>

              {/* Quick Trust Badges */}
              <Reveal direction="up" delay={100}>
                <div className={styles.heroTrustBadges}>
                  <div className={styles.trustBadgeItem}>
                    <ShieldCheck style={{ width: 15, height: 15, color: 'var(--brand-red)' }} />
                    <span>UIDAI & NPCI Certified</span>
                  </div>
                  <div className={styles.trustBadgeItem}>
                    <Activity style={{ width: 15, height: 15, color: 'var(--accent-emerald)' }} />
                    <span>Sub-2s Switch Latency</span>
                  </div>
                  <div className={styles.trustBadgeItem}>
                    <Lock style={{ width: 15, height: 15, color: 'var(--accent-blue)' }} />
                    <span>TLS 1.3 & HMAC Protected</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: 3D Fintech Bank Illustration shifted to the right */}
            <div className={styles.heroVisualCol}>
              <Reveal direction="left" delay={40}>
                <img 
                  src="/images/home/hero-bank-illustration.png" 
                  alt="Tramo Financial Infrastructure & Alternate Banking Services" 
                  className={styles.heroBankIllustration}
                />
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* PARTNER / LOGO MARQUEE (CONTINUOUS AUTO-SCROLLING CAROUSEL) */}
      <PartnerLogosCarousel />

      {/* =========================================================================
          SECTION 02: SCALE & PERFORMANCE METRICS (COMPOSITION E)
          Oversized numbers, animated counters, contextual business facts
          ========================================================================= */}
      <section className={styles.statsSection}>
        <div className="site-container">
          
          <div className={styles.statsBannerHeader}>
            <Reveal direction="up" delay={20}>
              <span className={styles.sectionEyebrow}>INSTITUTIONAL SCALE & DEMOGRAPHICS</span>
              <h2 className={styles.statsBannerTitle}>
                Powering the 15 Crore Migrant Economy.
              </h2>
              <p className={styles.statsBannerDesc}>
                Behind India's economic growth is a massive workforce remitting billions of rupees home each month. Tramo replaces predatory informal remittance channels and distant bank branches with trusted, biometric financial touchpoints right at the neighborhood corner.
              </p>
            </Reveal>
          </div>

          <StaggerContainer className={styles.statsGrid} staggerInterval={70}>
            
            <StaggerItem index={0} className={styles.statBox}>
              <div className={styles.statTopRow}>
                <span className={styles.statNumber}>
                  <AnimatedCounter value={83} suffix=" Lakh+" duration={1400} />
                </span>
              </div>
              <h3 className={styles.statTitle}>Consumers Reached</h3>
              <p className={styles.statDescription}>
                81 Lakh active transacting users across all states receiving formal financial access.
              </p>
            </StaggerItem>

            <StaggerItem index={1} className={styles.statBox}>
              <div className={styles.statTopRow}>
                <span className={styles.statNumber} style={{ color: 'var(--brand-red)' }}>
                  <AnimatedCounter value={1} suffix=" Lakh+" duration={1400} />
                </span>
              </div>
              <h3 className={styles.statTitle}>Merchant Touchpoints</h3>
              <p className={styles.statDescription}>
                Verified neighborhood kirana, mobile & pharmacy stores acting as local micro-bank branches.
              </p>
            </StaggerItem>

            <StaggerItem index={2} className={styles.statBox}>
              <div className={styles.statTopRow}>
                <span className={styles.statNumber}>
                  <AnimatedCounter value={2} suffix=" Lakh+" duration={1400} />
                </span>
              </div>
              <h3 className={styles.statTitle}>Daily Transactions</h3>
              <p className={styles.statDescription}>
                High-availability switch routing with automated inter-institutional clearing and instant reconciliation.
              </p>
            </StaggerItem>

            <StaggerItem index={3} className={styles.statBox}>
              <div className={styles.statTopRow}>
                <span className={styles.statNumber} style={{ color: 'var(--accent-emerald)' }}>
                  <AnimatedCounter value={100} suffix="+" duration={1400} />
                </span>
              </div>
              <h3 className={styles.statTitle}>Enterprise Clients</h3>
              <p className={styles.statDescription}>
                National fintech platforms, NBFCs, institutional banks, and large corporate distribution networks.
              </p>
            </StaggerItem>

          </StaggerContainer>

        </div>
      </section>

      {/* =========================================================================
          SECTION 03: GSAP SCROLL-DRIVEN STACKED SERVICE DRAWERS
          Pinned ScrollTrigger sequence showcasing top 5 flagship infrastructure rails
          ========================================================================= */}
      <StackedServicesDrawers limit={5} />

      {/* =========================================================================
          SECTION 04: DISTRIBUTION NETWORK MOAT (COMPOSITION C)
          Kirana stores, telecommunication outlets, medical stores, mom-and-pop
          ========================================================================= */}
      <section className={styles.distributionSection}>
        <div className="site-container">
          
          <div className={styles.distributionGrid}>
            
            {/* Left: Video Documentary & Real-world Corridors (Glides from Left) */}
            <Reveal direction="left" delay={40} className={styles.distImageCol}>
              <div className={styles.distImageWrapper}>
                <VideoPlayer
                  src="/assets/videos/tramo_pay.mp4"
                  title="Urban-to-Rural Remittance in Action"
                  subtitle="Noida Urban Employment → Moradabad Village Corridor"
                  aspectRatio="16/9"
                />
              </div>
            </Reveal>

            {/* Right: Network Distribution Breakdown (Glides from Right) */}
            <Reveal direction="right" delay={60} className={styles.distContentCol}>
              <div>
                <span className={styles.sectionEyebrow}>DISTRIBUTION NETWORK MOAT</span>
                <h2 className={styles.sectionTitle}>
                  1 Lakh+ Trusted Merchant Touchpoints.
                </h2>
                <p className={styles.sectionDesc}>
                  A proprietary network of trusted neighborhood shopkeepers embedded in local residential and industrial clusters. They serve as physical cash access and assisted digital points 365 days a year.
                </p>
              </div>

              <StaggerContainer className={styles.verticalsGrid} staggerInterval={50}>
                
                <StaggerItem index={0} className={styles.verticalCard}>
                  <div className={styles.verticalHeader}>
                    <span className={styles.verticalPercent}>55%</span>
                    <span className={styles.verticalCount}>55,000+ Outlets</span>
                  </div>
                  <h4 className={styles.verticalTitle}>Kirana & Grocery Stores</h4>
                  <p className={styles.verticalDesc}>
                    Daily community cash flow hub where consumers buy household essentials and conduct banking.
                  </p>
                </StaggerItem>

                <StaggerItem index={1} className={styles.verticalCard}>
                  <div className={styles.verticalHeader}>
                    <span className={styles.verticalPercent}>20%</span>
                    <span className={styles.verticalCount}>20,000+ Outlets</span>
                  </div>
                  <h4 className={styles.verticalTitle}>Telecom & Mobile Shops</h4>
                  <p className={styles.verticalDesc}>
                    Tech-savvy assisted digital hubs equipped with smartphones, biometrics, and ticket printers.
                  </p>
                </StaggerItem>

                <StaggerItem index={2} className={styles.verticalCard}>
                  <div className={styles.verticalHeader}>
                    <span className={styles.verticalPercent}>15%</span>
                    <span className={styles.verticalCount}>15,000+ Outlets</span>
                  </div>
                  <h4 className={styles.verticalTitle}>Medical Stores & Pharmacies</h4>
                  <p className={styles.verticalDesc}>
                    High-trust emergency hubs open late hours, handling vital money remittances and utility bills.
                  </p>
                </StaggerItem>

                <StaggerItem index={3} className={styles.verticalCard}>
                  <div className={styles.verticalHeader}>
                    <span className={styles.verticalPercent}>10%</span>
                    <span className={styles.verticalCount}>10,000+ Outlets</span>
                  </div>
                  <h4 className={styles.verticalTitle}>Mom-and-Pop Retailers</h4>
                  <p className={styles.verticalDesc}>
                    Hyper-local neighborhood retail nodes extending last-mile coverage into remote gram panchayats.
                  </p>
                </StaggerItem>

              </StaggerContainer>

              <div style={{ marginTop: '1.5rem' }}>
                <Link to="/about" className="btn btn-secondary btn-md">
                  <span>Learn About Our Geographic Corridors</span>
                  <ArrowRight style={{ width: 14, height: 14 }} />
                </Link>
              </div>

            </Reveal>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 05: CREDIT FOR BHARAT — CO-LENDING BALANCE SHEET DEPLOYMENT (COMPOSITION B)
          Bank/NBFC balance sheet deployment, yield modeling, merchant empowerment
          ========================================================================= */}
      <section className={styles.lendingSection}>
        <div className="site-container">
          
          <div className={styles.lendingGrid}>
            
            {/* Left: Enterprise Lending Pitch (Glides from Left) */}
            <Reveal direction="left" delay={40} className={styles.lendingContent}>
              <div>
                <span className={styles.sectionEyebrow}>CAPITAL PARTNERSHIPS & CO-LENDING</span>
                <h2 className={styles.sectionTitle}>
                  Credit for Bharat: Deploying Balance Sheets at the Last Mile.
                </h2>
                <p className={styles.sectionDesc}>
                  Tramo provides regulated Banks and NBFCs with direct origination, alternate data underwriting, and assisted doorstep recovery access across 81 Lakh active transacting customers.
                </p>
              </div>

              <div className={styles.lendingKeyPoints}>
                <div className={styles.lendingPoint}>
                  <CheckCircle2 style={{ width: 18, height: 18, color: 'var(--brand-red)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4 className={styles.pointTitle}>Pre-Scored Sourcing Across 81L+ Customers</h4>
                    <p className={styles.pointDesc}>Historical remittance consistency and AePS transaction volume provide instant underwriting signals.</p>
                  </div>
                </div>

                <div className={styles.lendingPoint}>
                  <CheckCircle2 style={{ width: 18, height: 18, color: 'var(--brand-red)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4 className={styles.pointTitle}>Assisted Doorstep Cash Collection</h4>
                    <p className={styles.pointDesc}>1 Lakh+ local merchants act as authorized EMI collection points, drastically reducing delinquency.</p>
                  </div>
                </div>

                <div className={styles.lendingPoint}>
                  <CheckCircle2 style={{ width: 18, height: 18, color: 'var(--brand-red)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4 className={styles.pointTitle}>Direct Core Banking Ledger Sync</h4>
                    <p className={styles.pointDesc}>Instant IMPS loan disbursement and automated real-time collection ledger reconciliation.</p>
                  </div>
                </div>
              </div>

              <div className={styles.lendingActions}>
                <Link to="/lending" className="btn btn-primary btn-lg">
                  <span>Explore Co-Lending Model & Simulator</span>
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </Link>
                <Link to="/contact" className="btn btn-secondary btn-lg">
                  <span>Partner With Capital Desk</span>
                </Link>
              </div>
            </Reveal>

            {/* Right: Merchant Empowerment Image (Glides from Right) */}
            <Reveal direction="right" delay={60} className={styles.lendingVisualCol}>
              <div className={styles.lendingVisualWrapper}>
                <img 
                  src="/assets/generated/lending_merchant_empowerment.jpg" 
                  alt="Empowered Indian Woman Retailer with Digital Working Capital Approval" 
                  className={styles.lendingImage}
                />
                <div className={styles.lendingFloatingBadge}>
                  <TrendingUp style={{ width: 20, height: 20, color: 'var(--accent-emerald)' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      ₹50,000 Cr Portfolio Vision
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      Empowering rural kiranas & micro-enterprises
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 06: ENTERPRISE SWITCH ARCHITECTURE & NOC (COMPOSITION G)
          High-availability switching, 24x7 NOC in Noida, SLA metrics
          ========================================================================= */}
      <section className={styles.architectureSection}>
        <div className="site-container">
          
          <div className={styles.archGrid}>
            
            {/* Left: 3D Core Banking Switch Simulation Video (Glides from Left) */}
            <Reveal direction="left" delay={40} className={styles.archVisualCol}>
              <div className={styles.archImageWrapper}>
                <VideoPlayer
                  src="/assets/videos/video2.mp4"
                  poster="/assets/videos/posters/video2_poster.jpg"
                  title="Multi-Pipe Inter-Banking Switch Network"
                  subtitle="Sub-50ms automated multi-bank core routing"
                  aspectRatio="16/9"
                />
              </div>
            </Reveal>

            {/* Right: Technical Architecture Specifications (Glides from Right) */}
            <Reveal direction="right" delay={60} className={styles.archContentCol}>
              <div>
                <span className={styles.sectionEyebrow}>HIGH-AVAILABILITY SWITCHING</span>
                <h2 className={styles.sectionTitle}>
                  Institutional Grade Security & Sub-Second Latency.
                </h2>
                <p className={styles.sectionDesc}>
                  Our proprietary switching middleware bridges the latency divide between legacy core banking mainframes and modern mobile applications.
                </p>
              </div>

              <div className={styles.archSpecsList}>
                <div className={styles.archSpecItem}>
                  <div className={styles.archSpecIcon}>
                    <Server style={{ width: 18, height: 18, color: 'var(--accent-blue)' }} />
                  </div>
                  <div>
                    <h4 className={styles.archSpecTitle}>5,000+ Transactions Per Second (TPS)</h4>
                    <p className={styles.archSpecDesc}>Stateless microservices cluster distributed across Tier-4 data centers with sub-50ms internal latency.</p>
                  </div>
                </div>

                <div className={styles.archSpecItem}>
                  <div className={styles.archSpecIcon}>
                    <Network style={{ width: 18, height: 18, color: 'var(--accent-emerald)' }} />
                  </div>
                  <div>
                    <h4 className={styles.archSpecTitle}>Automated Multi-Pipe Failover</h4>
                    <p className={styles.archSpecDesc}>Real-time algorithmic routing that switches transaction pipes in under 120ms if any sponsor bank reports downtime.</p>
                  </div>
                </div>

                <div className={styles.archSpecItem}>
                  <div className={styles.archSpecIcon}>
                    <ShieldCheck style={{ width: 18, height: 18, color: 'var(--brand-red)' }} />
                  </div>
                  <div>
                    <h4 className={styles.archSpecTitle}>NPCI, UIDAI & BBPS Compliance</h4>
                    <p className={styles.archSpecDesc}>End-to-end cryptographic encryption with TLS 1.3, HMAC-SHA256 verification, and strict data residency in India.</p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '1.75rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/products" className="btn btn-primary btn-md">
                  <span>Inspect API Specifications</span>
                  <ArrowRight style={{ width: 15, height: 15 }} />
                </Link>
                <Link to="/faq" className="btn btn-secondary btn-md">
                  <span>View Official Resolution TAT SLAs</span>
                </Link>
              </div>

            </Reveal>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 07: STRATEGIC ROADMAP 2030 (COMPOSITION H)
          Future vision, Global South expansion, sustainable green fintech
          ========================================================================= */}
      <section className={styles.roadmapSection}>
        <div className="site-container">
          
          <div className={styles.sectionHeaderCenter}>
            <Reveal direction="up" delay={20}>
              <span className={styles.sectionEyebrow}>STRATEGIC VISION 2025–2030</span>
              <h2 className={styles.sectionTitle}>
                Engineering the Next Decade of Financial Infrastructure.
              </h2>
              <p className={styles.sectionDesc}>
                Expanding from 83 Lakh to 50 Crore empowered citizens through AI-driven underwriting, cross-border remittances across the Global South, and climate-resilient green FinTech.
              </p>
            </Reveal>
          </div>

          <StaggerContainer className={styles.roadmapPillarsGrid} staggerInterval={70}>
            
            <StaggerItem index={0} className={styles.pillarCard}>
              <span className={styles.pillarIndex}>01</span>
              <h4 className={styles.pillarTitle}>AI-Driven Micro-Underwriting</h4>
              <p className={styles.pillarDesc}>
                Converting raw transaction metadata and cash flow velocity into predictive credit scorecards for thin-file rural borrowers.
              </p>
            </StaggerItem>

            <StaggerItem index={1} className={styles.pillarCard}>
              <span className={styles.pillarIndex}>02</span>
              <h4 className={styles.pillarTitle}>Global South Corridors</h4>
              <p className={styles.pillarDesc}>
                Exporting India's proven digital public infrastructure (DPI) model to emerging markets in Southeast Asia and Africa.
              </p>
            </StaggerItem>

            <StaggerItem index={2} className={styles.pillarCard}>
              <span className={styles.pillarIndex}>03</span>
              <h4 className={styles.pillarTitle}>Sustainable & Green FinTech</h4>
              <p className={styles.pillarDesc}>
                Solar-powered micro-kiosks, paperless digital transaction receipts, and green asset financing for rural enterprises.
              </p>
            </StaggerItem>

            <StaggerItem index={3} className={styles.pillarCard}>
              <span className={styles.pillarIndex}>04</span>
              <h4 className={styles.pillarTitle}>Decentralized Settlement Rails</h4>
              <p className={styles.pillarDesc}>
                Cryptographic transaction auditability, instant inter-institutional T+0 reconciliation, and programmable distributor commissions.
              </p>
            </StaggerItem>

          </StaggerContainer>

          <Reveal direction="up" delay={80}>
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <Link to="/future-plan" className="btn btn-secondary btn-lg">
                <span>Explore Full Strategic Roadmap 2030</span>
                <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
            </div>
          </Reveal>

        </div>
      </section>

      {/* =========================================================================
          SECTION 08: FINAL ENTERPRISE CONVERSION CTA (COMPOSITION J)
          High-conversion executive scheduler, direct contact to leadership
          ========================================================================= */}
      <section className={styles.finalCtaSection}>
        <div className="site-container">
          <Reveal direction="up" delay={40}>
            <div className={styles.finalCtaBox}>
              <span className={styles.sectionEyebrow} style={{ color: 'var(--brand-red)' }}>
                INITIATE STRATEGIC COLLABORATION
              </span>
              <h2 className={styles.finalCtaTitle}>
                Connect Your Balance Sheet with the Real Economy.
              </h2>
              <p className={styles.finalCtaDesc}>
                Whether you are a commercial bank seeking last-mile loan deployment, an enterprise platform integrating banking APIs, or a national distribution partner — our executive leadership is ready to partner.
              </p>

              <div className={styles.finalCtaButtonGroup}>
                <Link to="/contact" className="btn btn-primary btn-lg">
                  <span>Schedule Executive Discussion</span>
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </Link>

                <Link to="/products" className="btn btn-secondary btn-lg">
                  <span>Explore Solutions Suite</span>
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </Link>
              </div>

              <div className={styles.finalCtaFooter}>
                <span>Noida Corporate HQ: H-87, Sector-63, Noida</span>
                <span>•</span>
                <span>Helplines: 0120-4315451, 0120-4315450</span>
                <span>•</span>
                <span>Inquiries: info@tramo.in</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
