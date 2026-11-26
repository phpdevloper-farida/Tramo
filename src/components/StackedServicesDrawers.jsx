import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Fingerprint, Send, Receipt, Phone, CreditCard, Plane, Code2, Gift,
  ArrowRight, CheckCircle2, Copy, Check, ShieldCheck, Activity, Server,
  Zap
} from 'lucide-react';
import { productsData } from '../data/productsData';
import TypewriterText from './motion/TypewriterText';
import styles from './StackedServicesDrawers.module.css';

const ICONS = { Fingerprint, Send, Receipt, Phone, CreditCard, Plane, Code2, Gift };

function ServiceIcon({ name, size = 18 }) {
  const Icon = ICONS[name] || Zap;
  return <Icon style={{ width: size, height: size }} />;
}

export default function StackedServicesDrawers({ limit }) {
  const [copiedId, setCopiedId] = useState(null);
  const [activeTabs, setActiveTabs] = useState({}); // { [productId]: 'request' | 'response' }
  const [simulatingIds, setSimulatingIds] = useState({}); // { [productId]: boolean }
  const [simulatedResponses, setSimulatedResponses] = useState({});

  const displayedProducts = limit ? productsData.slice(0, limit) : productsData;
  const TOTAL = displayedProducts.length;

  function handleCopy(e, text, id) {
    e.stopPropagation();
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  function handleSimulate(e, product) {
    e.stopPropagation();
    const pid = product.id;
    setSimulatingIds(prev => ({ ...prev, [pid]: true }));
    const mockLatency = Math.floor(Math.random() * 60) + 110;
    setTimeout(() => {
      setSimulatedResponses(prev => ({
        ...prev,
        [pid]: JSON.stringify({
          status: "SUCCESS",
          response_code: "00",
          switch_node: "TRAMO_NPCI_DIRECT",
          product_rail: pid.toUpperCase(),
          transaction_id: `TXN_${Math.floor(1000000000 + Math.random() * 9000000000)}`,
          latency_ms: mockLatency,
          settlement_status: "INSTANT_SETTLED"
        }, null, 2)
      }));
      setActiveTabs(prev => ({ ...prev, [pid]: 'response' }));
      setSimulatingIds(prev => ({ ...prev, [pid]: false }));
    }, 400);
  }

  return (
    <section className={styles.servicesSection} id="services-section">
      <div className="site-container">

        {/* Services Header */}
        <div className={styles.servicesHeader}>
          <div className={styles.headerLeft}>
            <span className={styles.sectionEyebrow}>FINANCIAL INFRASTRUCTURE RAILS</span>
            <h2 className={styles.sectionTitle}>
              Institutional Rails for{' '}
              <TypewriterText
                words={[
                  'AePS & Micro-ATMs.',
                  'Domestic Remittances.',
                  'BBPS Utility Bills.',
                  'Co-Lending & Credit.',
                  'Corporate Gift Cards.',
                  'Telco Recharges.'
                ]}
                typingSpeed={70}
                deletingSpeed={35}
                pauseDuration={2200}
              />
            </h2>
            <p className={styles.sectionDesc}>
              Complete full-stack banking, settlement, and utility switch infrastructure built for enterprise scale and last-mile retail distribution.
            </p>
          </div>

          <div className={styles.headerRight}>
            <div className={styles.counterBox}>
              <span className={styles.counterLabel}>FLAGSHIP RAILS</span>
              <span className={styles.activeCounter}>0{TOTAL}</span>
              <span className={styles.totalCounter}>ACTIVE SERVICES</span>
            </div>
          </div>
        </div>

        {/* Pure CSS Physical Sticky Card Stack */}
        <div className={styles.stickyStackContainer}>
          {displayedProducts.map((p, i) => {
            const currentTab = activeTabs[p.id] || 'request';
            const isSimulating = !!simulatingIds[p.id];
            const simResponse = simulatedResponses[p.id];

            return (
              <div
                key={p.id}
                className={styles.serviceCard}
                style={{ zIndex: i + 1 }}
              >
                
                {/* Card Meta Bar */}
                <div className={styles.cardMetaBar}>
                  <div className={styles.cardMetaLeft}>
                    <div className={styles.cardIconBox}>
                      <ServiceIcon name={p.icon} size={16} />
                    </div>
                    <span className="badge badge-red">{p.category}</span>
                    <span className={styles.cardRailNumber}>Rail 0{i + 1} of 0{TOTAL}</span>
                  </div>

                  <div className={styles.cardMetaRight}>
                    <div className={styles.latencyBadge}>
                      <Activity style={{ width: 13, height: 13, color: 'var(--accent-emerald)' }} />
                      <span>SLA Response: {p.stats[1]?.value || '< 1.8s'}</span>
                    </div>
                  </div>
                </div>

                {/* Card Content Grid */}
                <div className={styles.cardBodyGrid}>

                  {/* Left Info Column */}
                  <div className={styles.cardInfoCol}>
                    <h3 className={styles.cardHeadline}>
                      {p.name}: {p.headline}
                    </h3>

                    <p className={styles.cardDescription}>
                      {p.longDesc}
                    </p>

                    <div className={styles.capabilitiesBox}>
                      <span className={styles.capabilitiesTitle}>Core Rail Capabilities</span>
                      <div className={styles.capabilitiesList}>
                        {p.capabilities.map((cap, cIdx) => (
                          <div key={cIdx} className={styles.capabilityItem}>
                            <CheckCircle2 style={{ width: 14, height: 14, color: 'var(--brand-red)', flexShrink: 0, marginTop: 2 }} />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className={styles.beneficiariesBox}>
                      <span className={styles.beneficiariesTitle}>Target Beneficiaries:</span>
                      <div className={styles.beneficiariesList}>
                        {p.targetUsers.map((user, uIdx) => (
                          <span key={uIdx} className={styles.beneficiaryTag}>{user}</span>
                        ))}
                      </div>
                    </div>

                    <div className={styles.cardActionRow}>
                      <Link to={p.ctaLink || "/contact"} className="btn btn-primary btn-md">
                        <span>{p.ctaText || "Integrate Rail"}</span>
                        <ArrowRight style={{ width: 15, height: 15 }} />
                      </Link>
                      <Link to="/products" className="btn btn-secondary btn-md">
                        <span>Technical Documentation</span>
                      </Link>
                    </div>
                  </div>

                  {/* Right Terminal Column */}
                  <div className={styles.cardTerminalCol}>
                    {p.image && (
                      <div className={styles.drawerImageHero}>
                        <img 
                          src={p.image} 
                          alt={p.name} 
                          className={styles.drawerImage} 
                          loading="lazy" 
                        />
                        <div className={styles.drawerImageScrim} />
                        <div className={styles.drawerImageBadge}>
                          <span className={styles.drawerLiveDot} />
                          <span>Live Indian Merchant Deployment</span>
                        </div>
                      </div>
                    )}

                    <div className={styles.terminalContainer}>

                      <div className={styles.terminalHeader}>
                        <div className={styles.terminalEndpointBadge}>
                          <span className={styles.terminalMethod}>{p.apiSnippet.method}</span>
                          <span className={styles.terminalEndpoint}>{p.apiSnippet.endpoint}</span>
                        </div>

                        <div className={styles.terminalHeaderActions}>
                          <div className={styles.terminalTabGroup}>
                            <button
                              type="button"
                              onClick={() => setActiveTabs(prev => ({ ...prev, [p.id]: 'request' }))}
                              className={`${styles.termTabSmall} ${currentTab === 'request' ? styles.termTabSmallActive : ''}`}
                            >
                              PAYLOAD
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveTabs(prev => ({ ...prev, [p.id]: 'response' }))}
                              className={`${styles.termTabSmall} ${currentTab === 'response' ? styles.termTabSmallActive : ''}`}
                            >
                              RESPONSE
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => handleSimulate(e, p)}
                            disabled={isSimulating}
                            className={styles.termExecBtn}
                            title="Execute Simulated API Switch"
                          >
                            <Zap style={{ width: 11, height: 11, color: '#f59e0b' }} />
                            <span>{isSimulating ? '...' : 'RUN'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleCopy(e, currentTab === 'request' ? p.apiSnippet.payload : (simResponse || p.apiSnippet.payload), p.id)}
                            className={styles.terminalCopyBtn}
                            title="Copy API Schema"
                          >
                            {copiedId === p.id ? (
                              <>
                                <Check style={{ width: 12, height: 12, color: '#34d399' }} />
                                <span>COPIED</span>
                              </>
                            ) : (
                              <>
                                <Copy style={{ width: 12, height: 12 }} />
                                <span>COPY</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className={styles.terminalCodeBox}>
                        <pre className={styles.terminalCodePre}>
                          <code>
                            {currentTab === 'request'
                              ? p.apiSnippet.payload
                              : (simResponse || JSON.stringify({
                                  status: "READY",
                                  switch: "TRAMO_CORE_SWITCH",
                                  action: "Click 'RUN' to execute live mock transaction"
                                }, null, 2))}
                          </code>
                        </pre>
                      </div>

                      <div className={styles.terminalFooter}>
                        <div className={styles.terminalSpecItem}>
                          <Server style={{ width: 12, height: 12, color: 'var(--accent-blue)' }} />
                          <span>REST / JSON</span>
                        </div>
                        <div className={styles.terminalSpecItem}>
                          <ShieldCheck style={{ width: 12, height: 12, color: 'var(--accent-emerald)' }} />
                          <span>HMAC & TLS 1.3</span>
                        </div>
                        <div className={styles.terminalSpecItem}>
                          <Zap style={{ width: 12, height: 12, color: '#f59e0b' }} />
                          <span>24x7 Switch</span>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {limit && productsData.length > limit && (
          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <Link to="/products" className="btn btn-secondary btn-lg">
              <span>Explore All {productsData.length} Banking & Payment Rails</span>
              <ArrowRight style={{ width: 16, height: 16 }} />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}

