import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle2, Building2, Users, ShieldCheck, 
  MapPin, Award, Activity, Landmark, Target, Heart, Cpu
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import StaggerContainer from '../components/motion/StaggerContainer';
import StaggerItem from '../components/motion/StaggerItem';
import VideoPlayer from '../components/VideoPlayer';
import { teamData } from '../data/teamData';
import styles from './About.module.css';

export default function About() {
  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="About Tramo — Corporate Profile, Mission & Leadership"
        description="Learn about Tramo Technolab's mission, executive leadership, and commitment to driving financial inclusion for 83 Lakh+ underbanked customers across India."
      />

      {/* =========================================================================
          SECTION 01: EDITORIAL ABOUT HERO
          ========================================================================= */}
      <section className={styles.heroSection}>
        <div className="site-container">
          <div className={styles.heroGrid}>
            
            <Reveal direction="left" delay={30} className={styles.heroContent}>
              <div>
                <div className={styles.badgePill}>
                  <Building2 style={{ width: 14, height: 14, color: 'var(--brand-red)' }} />
                  <span>CORPORATE PROFILE & GOVERNANCE</span>
                </div>
              </div>

              <h1 className={styles.heroTitle}>
                Engineering Financial Inclusion for Bharat.
              </h1>

              <p className={styles.heroSubtitle}>
                Established in 2018 in Noida, Uttar Pradesh, <strong>Tramo Technolab Private Limited</strong> (CIN: U72501UP2018PTC106704) builds mission-critical financial middleware and alternate banking software connecting blue-collar workers and neighborhood merchants with India’s formal commercial banking grid.
              </p>

              <div className={styles.heroActions}>
                <Link to="/contact" className="btn btn-primary btn-lg">
                  <span>Partner as Enterprise / Bank</span>
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </Link>

                <Link to="/products" className="btn btn-secondary btn-lg">
                  <span>Explore Solutions Suite</span>
                </Link>
              </div>

              <div className={styles.heroMetricsStrip}>
                <div className={styles.metricItem}>
                  <span className={styles.metricVal}>2018</span>
                  <span className={styles.metricLbl}>Founded in Noida</span>
                </div>
                <div className={styles.metricDivider} />
                <div className={styles.metricItem}>
                  <span className={styles.metricVal}>83 Lakh+</span>
                  <span className={styles.metricLbl}>Consumers Served</span>
                </div>
                <div className={styles.metricDivider} />
                <div className={styles.metricItem}>
                  <span className={styles.metricVal}>100+</span>
                  <span className={styles.metricLbl}>Enterprise Clients</span>
                </div>
              </div>
            </Reveal>

            {/* Right: Executive Governance & Leadership Video */}
            <Reveal direction="right" delay={50} className={styles.heroImageCol}>
              <div className={styles.heroImageWrapper}>
                <VideoPlayer
                  src="/assets/videos/video5.mp4"
                  poster="/assets/videos/posters/video5_poster.jpg"
                  title="Leadership & Fintech Vision"
                  subtitle="H-87, Sector-63, Noida Corporate HQ"
                  aspectRatio="16/9"
                />
              </div>

              {/* Reference-style ISO Badge Card */}
              <div className={styles.heroBadgeCard}>
                <div className={styles.heroLogoBox}>
                  <img
                    src="/assets/logos/iso-logo.jpg"
                    alt="International Organization for Standardization (ISO) logo"
                    className={styles.heroLogoImg}
                    loading="lazy"
                  />
                </div>
                <div className={styles.heroTextBox}>
                  <span className={styles.heroEyebrow}>INTERNATIONAL BENCHMARK</span>
                  <span className={styles.heroTitle}>International Organization for Standardization</span>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02: EXECUTIVE LEADERSHIP (CEO & COO)
          ========================================================================= */}
      <section className={styles.whiteSection}>
        <div className="site-container">
          
          <Reveal direction="up" delay={20}>
            <div className={styles.sectionHeaderCenter}>
              <span className={styles.sectionEyebrow}>EXECUTIVE GOVERNANCE</span>
              <h2 className={styles.sectionTitle}>
                Leadership with Four Decades of Cumulative Scale.
              </h2>
              <p className={styles.sectionDesc}>
                Led by telecommunications and financial infrastructure veterans with proven track records building national distribution networks across India.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className={styles.foundersGrid} staggerInterval={100}>
            {teamData.founders.map((founder, idx) => (
              <StaggerItem key={idx} index={idx} className={styles.founderBox}>
                <div>
                  <div className={styles.founderTop}>
                    <img
                      src={founder.image}
                      alt={founder.name}
                      className={styles.founderImg}
                      onError={(e) => {
                        e.target.src = '/assets/social/tramo-avatar-400.png';
                      }}
                    />
                    <div>
                      <span className={styles.founderExp}>
                        {founder.experience}
                      </span>
                      <h3 className={styles.founderName}>{founder.name}</h3>
                      <p className={styles.founderRole}>{founder.role}</p>
                    </div>
                  </div>

                  <p className={styles.founderBio}>{founder.bio}</p>

                  <div className={styles.highlightsList}>
                    {founder.highlights.map((hl, i) => (
                      <div key={i} className={styles.highlightItem}>
                        <CheckCircle2 style={{ width: 15, height: 15, color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 3 }} />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

        </div>
      </section>

      {/* =========================================================================
          SECTION 03: VISION, MISSION & MACRO CONTEXT (Placed after CEO & COO)
          ========================================================================= */}
      <section className={styles.whiteSectionSubtle}>
        <div className="site-container">
          
          <Reveal direction="up" delay={20}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>MACRO CONTEXT & DEMOGRAPHICS</span>
              <h2 className={styles.sectionTitle}>
                Bridging the Divide Between Commercial Banks and Bharat.
              </h2>
              <p className={styles.sectionDesc}>
                India has ~60 crore internal migrants (~42% of the population), including ~15 crore migrant workers. Tramo's high-availability switch eliminates their daily financial exclusion through trusted local merchant bankers.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className={styles.visionGrid} staggerInterval={70}>
            <StaggerItem index={0} className={styles.visionCol}>
              <div className={styles.visionCard}>
                <div className={styles.visionIconBox}>
                  <Target style={{ width: 22, height: 22, color: 'var(--brand-red)' }} />
                </div>
                <h3 className={styles.visionTitle}>Institutional Vision</h3>
                <p className={styles.visionBody}>
                  To empower underserved communities across India with direct access to modern digital financial infrastructure, banking services, and technology-enabled financial solutions that make money transfers, bill payments, and credit accessible to all.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem index={1} className={styles.visionCol}>
              <div className={styles.visionCard}>
                <div className={styles.visionIconBox}>
                  <Landmark style={{ width: 22, height: 22, color: 'var(--accent-blue)' }} />
                </div>
                <h3 className={styles.visionTitle}>Institutional Mission</h3>
                <p className={styles.visionBody}>
                  To bridge the gap between traditional financial institutions and underserved populations through scalable digital ecosystems built on robust technology, regulatory compliance, and trusted physical last-mile distribution.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>

          {/* Inter-State Remittance Corridors */}
          <Reveal direction="up" delay={50}>
            <div className={styles.corridorsBox}>
              <div>
                <span className={styles.corridorHeadingRed}>
                  Primary Origin States (Workforce Supply)
                </span>
                <p className={styles.corridorBody}>
                  Uttar Pradesh • Bihar • Odisha • West Bengal • Madhya Pradesh • Jharkhand • Rajasthan
                </p>
              </div>
              <div>
                <span className={styles.corridorHeadingDark}>
                  Industrial Destination Hubs (Economic Demand)
                </span>
                <p className={styles.corridorBody}>
                  Maharashtra (~2 Cr) • Delhi NCR (~1.5 Cr) • Tamil Nadu (~1 Cr) • Gujarat • Karnataka • Kerala
                </p>
              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* =========================================================================
          SECTION 04: ORGANIZATIONAL CHRONOLOGY & MILESTONES
          ========================================================================= */}
      <section className={styles.whiteSection}>
        <div className="site-container">
          
          {/* Noida Corporate Facility Gallery */}
          <div>
            <Reveal direction="up" delay={20}>
              <div className={styles.sectionHeader}>
                <span className={styles.sectionEyebrow}>HEADQUARTERS & NOC FACILITY</span>
                <h2 className={styles.sectionTitle}>
                  Noida Corporate Operations.
                </h2>
                <p className={styles.sectionDesc}>
                  H-87, Sector-63, Noida, Uttar Pradesh — Dedicated software engineering, compliance, and 24x7 NOC operations.
                </p>
              </div>
            </Reveal>

            <StaggerContainer className={styles.galleryGrid} staggerInterval={70}>
              {teamData.officeGallery.map((img, i) => (
                <StaggerItem key={i} index={i} className={styles.galleryCard}>
                  <img src={img.src} alt={img.caption || "Tramo Team"} className={styles.galleryImg} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Key Institutional Milestones */}
          <div style={{ marginTop: '5rem' }}>
            <div className={styles.sectionHeaderCenter}>
              <Reveal direction="up" delay={30}>
                <span className={styles.sectionEyebrow}>ORGANIZATIONAL CHRONOLOGY</span>
                <h2 className={styles.sectionTitle}>
                  Key Institutional Milestones.
                </h2>
                <p className={styles.sectionDesc}>
                  From founding in 2018 to deploying nationwide multi-pipe switches and Credit for Bharat.
                </p>
              </Reveal>
            </div>

            <StaggerContainer className={styles.timelineList} staggerInterval={70}>
              {teamData.companyJourney.map((j, idx) => (
                <StaggerItem key={idx} index={idx} className={styles.timelineItem}>
                  <span className={styles.timelineYear}>{j.year}</span>
                  <div className={styles.timelineContent}>
                    <h4 className={styles.timelineTitle}>{j.title}</h4>
                    <p className={styles.timelineDesc}>{j.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 05: PARTNERSHIP CTA
          ========================================================================= */}
      <section className={styles.whiteSectionSubtle}>
        <div className="site-container">
          <Reveal direction="up" delay={40}>
            <div className={styles.ctaBox}>
              <span className={styles.sectionEyebrow}>CONNECT WITH TRAMO</span>
              <h2 className={styles.sectionTitle}>
                Collaborate with Our Solutions & Capital Desk.
              </h2>
              <p className={styles.sectionDesc} style={{ maxWidth: 620, margin: '0 auto 2rem' }}>
                Join over 100+ institutional enterprise clients and commercial banking partners utilizing Tramo's high-speed switching infrastructure.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link to="/contact" className="btn btn-primary btn-lg">
                  <span>Connect with Executive Desk</span>
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </Link>
                <Link to="/products" className="btn btn-secondary btn-lg">
                  <span>Explore Solutions Stack</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
