import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle2, Globe, Cpu, Leaf, Database, 
  TrendingUp, Compass, Sparkles, Activity, ShieldCheck
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import StaggerContainer from '../components/motion/StaggerContainer';
import StaggerItem from '../components/motion/StaggerItem';
import AnimatedCounter from '../components/motion/AnimatedCounter';
import VideoPlayer from '../components/VideoPlayer';
import styles from './FuturePlan.module.css';

export default function FuturePlan() {
  const pillars = [
    {
      code: "PILLAR 01",
      icon: Cpu,
      title: "AI-Driven Micro-Underwriting & Routing",
      desc: "Transforming raw transaction metadata into predictive credit scorecards, instant underwriting, and dynamic multi-bank switch health checks.",
      bullets: [
        "Real-time machine learning underwriting for thin-file rural borrowers.",
        "Predictive transaction routing with dynamic multi-pipe sub-120ms failover.",
        "Vernacular conversational AI assistants for local merchant support desks."
      ]
    },
    {
      code: "PILLAR 02",
      icon: Globe,
      title: "Global South Expansion (Asia & Africa)",
      desc: "Exporting India's proven digital public infrastructure (DPI) model to developing economies facing identical last-mile financial inclusion challenges.",
      bullets: [
        "Cross-border remittance corridors for Southeast Asian migrant flows.",
        "Agent-banking middleware deployment across emerging African ecosystems.",
        "Interoperable QR and instant wallet settlement bridges."
      ]
    },
    {
      code: "PILLAR 03",
      icon: Leaf,
      title: "Sustainable & Green FinTech Initiatives",
      desc: "Pioneering climate-resilient financial products, carbon-neutral server infrastructure, and green micro-loans for rural enterprises.",
      bullets: [
        "Solar micro-financing for rural kirana merchant kiosks.",
        "Paperless digital receipts saving millions of physical paper slips annually.",
        "Green asset financing for electric two-wheelers and delivery fleets."
      ]
    },
    {
      code: "PILLAR 04",
      icon: Database,
      title: "Decentralized Settlement & Ledger Rails",
      desc: "Leveraging distributed ledger technology to provide cryptographic transaction audits, instant inter-institutional reconciliation, and escrow.",
      bullets: [
        "Instant multi-party T+0 reconciliation across sponsor banks & distributors.",
        "Immutable audit trails for regulatory compliance & fraud mitigation.",
        "Programmable smart rules for automated distributor commissions."
      ]
    }
  ];

  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="Strategic Roadmap 2025–2030 — Tramo Technolab"
        description="Explore Tramo's forward-looking strategic roadmap: AI-driven underwriting, Global South expansion, sustainable FinTech, and next-gen ledger architectures."
      />

      {/* =========================================================================
          SECTION 01: ROADMAP HERO
          ========================================================================= */}
      <section className={styles.heroSection}>
        <div className="site-container">
          <div className={styles.heroGrid}>
            
            <div className={styles.heroContent}>
              <Reveal direction="up" delay={20}>
                <div className={styles.badgePill}>
                  <Compass style={{ width: 14, height: 14, color: 'var(--brand-red)' }} />
                  <span>STRATEGIC ROADMAP 2025–2030</span>
                </div>
              </Reveal>

              <Reveal direction="up" delay={40}>
                <h1 className={styles.heroTitle}>
                  Engineering the Next Decade of Financial Infrastructure.
                </h1>
              </Reveal>

              <Reveal direction="up" delay={60}>
                <p className={styles.heroSubtitle}>
                  Our vision extends beyond national borders. By combining artificial intelligence, next-generation distributed switches, and sustainable banking models, Tramo is architecting the financial highways of tomorrow.
                </p>
              </Reveal>

              <Reveal direction="up" delay={80}>
                <div className={styles.heroActions}>
                  <Link to="/contact" className="btn btn-primary btn-lg">
                    <span>Partner in Our Strategic Vision</span>
                    <ArrowRight style={{ width: 16, height: 16 }} />
                  </Link>

                  <Link to="/products" className="btn btn-secondary btn-lg">
                    <span>Explore Current Offerings</span>
                  </Link>
                </div>
              </Reveal>

              <Reveal direction="up" delay={100}>
                <div className={styles.heroMetricsStrip}>
                  <div className={styles.metricItem}>
                    <span className={styles.metricVal}>50 Cr+</span>
                    <span className={styles.metricLbl}>Target Population</span>
                  </div>
                  <div className={styles.metricDivider} />
                  <div className={styles.metricItem}>
                    <span className={styles.metricVal}>10 Lakh+</span>
                    <span className={styles.metricLbl}>Merchant Network</span>
                  </div>
                  <div className={styles.metricDivider} />
                  <div className={styles.metricItem}>
                    <span className={styles.metricVal}>₹50,000 Cr</span>
                    <span className={styles.metricLbl}>Lending Target</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: Quant Strategy & Innovation Video */}
            <Reveal direction="left" delay={50} className={styles.heroImageCol}>
              <div className={styles.heroImageWrapper}>
                <VideoPlayer
                  src="/assets/videos/video6.mp4"
                  poster="/assets/videos/posters/video6_poster.jpg"
                  title="Engineering Next-Gen Financial Highways"
                  subtitle="AI Underwriting • Global South Corridors • T+0 Settlement"
                  aspectRatio="16/9"
                />
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02: 4 STRATEGIC PILLARS
          ========================================================================= */}
      <section className={styles.whiteSection}>
        <div className="site-container">
          
          <Reveal direction="up" delay={20}>
            <div className={styles.sectionHeaderCenter}>
              <span className={styles.sectionEyebrow}>STRATEGIC PILLARS</span>
              <h2 className={styles.sectionTitle}>
                Architectural Foundations for 2030.
              </h2>
              <p className={styles.sectionDesc}>
                Four transformative engineering initiatives designed to scale financial access across the next half-billion citizens.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className={styles.pillarsGrid} staggerInterval={80}>
            {pillars.map((p, idx) => {
              const IconComponent = p.icon;
              return (
                <StaggerItem key={idx} index={idx} className={styles.pillarCard}>
                  <div className={styles.pillarHeader}>
                    <div className={styles.pillarIconBox}>
                      <IconComponent style={{ width: 20, height: 20, color: 'var(--brand-red)' }} />
                    </div>
                    <span className={styles.pillarCode}>{p.code}</span>
                  </div>

                  <h3 className={styles.pillarTitle}>{p.title}</h3>
                  <p className={styles.pillarDesc}>{p.desc}</p>

                  <div className={styles.pillarItemList}>
                    {p.bullets.map((b, i) => (
                      <div key={i} className={styles.pillarBullet}>
                        <CheckCircle2 style={{ width: 15, height: 15, color: 'var(--brand-red)', flexShrink: 0, marginTop: 3 }} />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

        </div>
      </section>

      {/* =========================================================================
          SECTION 03: VISION 2030 INSTITUTIONAL TARGETS
          ========================================================================= */}
      <section className={styles.whiteSectionSubtle}>
        <div className="site-container">
          
          <Reveal direction="up" delay={20}>
            <div className={styles.sectionHeaderCenter}>
              <span className={styles.sectionEyebrow}>VISION 2030 BENCHMARKS</span>
              <h2 className={styles.sectionTitle}>
                Institutional Targets & Milestones.
              </h2>
              <p className={styles.sectionDesc}>
                Quantifiable metrics guiding our platform engineering, partner acquisitions, and balance sheet deployments over the next 5 years.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className={styles.benchmarksRow} staggerInterval={70}>
            <StaggerItem index={0} className={styles.benchmarkItem}>
              <span className={styles.benchmarkNum}>
                <AnimatedCounter value={50} suffix=" Cr+" duration={1400} />
              </span>
              <h4 className={styles.benchmarkLabel}>Underbanked Citizens Empowered</h4>
              <p className={styles.benchmarkDesc}>Expanding formal banking access across Tier 2–6 towns and Gram Panchayats.</p>
            </StaggerItem>

            <StaggerItem index={1} className={styles.benchmarkItem}>
              <span className={styles.benchmarkNum} style={{ color: 'var(--brand-red)' }}>
                <AnimatedCounter value={10} suffix=" Lakh+" duration={1400} />
              </span>
              <h4 className={styles.benchmarkLabel}>Merchant Banking Touchpoints</h4>
              <p className={styles.benchmarkDesc}>Omnichannel retail presence embedded in local neighborhood commerce.</p>
            </StaggerItem>

            <StaggerItem index={2} className={styles.benchmarkItem}>
              <span className={styles.benchmarkNum}>
                <AnimatedCounter value={10} suffix="+" duration={1400} />
              </span>
              <h4 className={styles.benchmarkLabel}>Global South Corridors</h4>
              <p className={styles.benchmarkDesc}>Cross-border payment bridges across Southeast Asia, Middle East, and Africa.</p>
            </StaggerItem>

            <StaggerItem index={3} className={styles.benchmarkItem}>
              <span className={styles.benchmarkNum} style={{ color: 'var(--accent-emerald)' }}>
                <AnimatedCounter value={50000} prefix="₹" suffix=" Cr" duration={1500} />
              </span>
              <h4 className={styles.benchmarkLabel}>Annual Micro-Lending Volume</h4>
              <p className={styles.benchmarkDesc}>Assisted working capital deployed in partnership with Banks & NBFCs.</p>
            </StaggerItem>
          </StaggerContainer>

          <Reveal direction="up" delay={80}>
            <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
              <Link to="/contact" className="btn btn-primary btn-lg">
                <span>Join Tramo's 2030 Partner Ecosystem</span>
                <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
            </div>
          </Reveal>

        </div>
      </section>

    </div>
  );
}
