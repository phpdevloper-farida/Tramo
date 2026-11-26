import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { 
  Fingerprint, Send, Receipt, Phone, CreditCard, Plane, Code2, Gift,
  ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Copy, Check,
  ShieldCheck, Zap, Activity, Terminal
} from 'lucide-react';
import { productsData } from '../data/productsData';
import styles from './InteractiveSolutionsShowcase.module.css';

// Helper to return specific icon component per product
function getProductIcon(iconName, size = 18) {
  const iconProps = { style: { width: size, height: size } };
  switch (iconName) {
    case 'Fingerprint': return <Fingerprint {...iconProps} />;
    case 'Send': return <Send {...iconProps} />;
    case 'Receipt': return <Receipt {...iconProps} />;
    case 'Phone': return <Phone {...iconProps} />;
    case 'CreditCard': return <CreditCard {...iconProps} />;
    case 'Plane': return <Plane {...iconProps} />;
    case 'Code2': return <Code2 {...iconProps} />;
    case 'Gift': return <Gift {...iconProps} />;
    default: return <Zap {...iconProps} />;
  }
}

export default function InteractiveSolutionsShowcase({ onSelectSolutionForCode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState(null);
  const [payloadTab, setPayloadTab] = useState('request'); // 'request' | 'response'
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulatedResponse, setSimulatedResponse] = useState(null);
  const [simulatedLatency, setSimulatedLatency] = useState(142);
  const [touchStartX, setTouchStartX] = useState(null);

  const activeContentRef = useRef(null);
  const deckRef = useRef(null);

  const total = productsData.length;
  const activeProduct = productsData[activeIndex] || productsData[0];

  // Visible side card indices in the focused 4-card window
  const leftIdx = (activeIndex - 1 + total) % total;
  const rightIdx1 = (activeIndex + 1) % total;
  const rightIdx2 = (activeIndex + 2) % total;

  const leftProduct = productsData[leftIdx];
  const rightProduct1 = productsData[rightIdx1];
  const rightProduct2 = productsData[rightIdx2];

  const handleCopyCode = (e, text, id) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSelectCard = (index) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    setPayloadTab('request');
    setSimulatedResponse(null);
    if (onSelectSolutionForCode) {
      onSelectSolutionForCode(productsData[index]);
    }
  };

  const handlePrev = () => {
    handleSelectCard((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    handleSelectCard((activeIndex + 1) % total);
  };

  // Touch Swipe Handlers for mobile card playability
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (!touchStartX) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  // Simulated API Switch Execution
  const handleRunSimulation = (e) => {
    e.stopPropagation();
    setIsSimulating(true);
    const mockLatency = Math.floor(Math.random() * 80) + 110;
    setTimeout(() => {
      setSimulatedLatency(mockLatency);
      setSimulatedResponse(JSON.stringify({
        status: "SUCCESS",
        response_code: "00",
        message: "Transaction Processed Successfully",
        routing_switch: "TRAMO_NPCI_PRIMARY",
        rail_id: activeProduct.id.toUpperCase(),
        transaction_id: `TXN_${Math.floor(1000000000 + Math.random() * 9000000000)}`,
        settlement_tat: "INSTANT_24X7",
        latency_ms: mockLatency,
        timestamp: new Date().toISOString()
      }, null, 2));
      setPayloadTab('response');
      setIsSimulating(false);
    }, 450);
  };

  // GSAP animation when activeIndex changes
  useEffect(() => {
    if (!activeContentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        activeContentRef.current.querySelectorAll(`.${styles.animateIn}`),
        {
          opacity: 0,
          y: 16,
          scale: 0.99
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.35,
          stagger: 0.04,
          ease: 'power2.out'
        }
      );
    }, activeContentRef);

    return () => ctx.revert();
  }, [activeIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  return (
    <div className={styles.showcaseOuterWrapper}>
      
      {/* Category Quick-Jump Navigation Tabs (All 8 Solutions) */}
      <div className={styles.quickNavTrack} role="tablist" aria-label="Solutions Navigation">
        {productsData.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectCard(idx)}
              onMouseEnter={() => handleSelectCard(idx)}
              className={`${styles.quickNavTab} ${isActive ? styles.quickNavTabActive : ''}`}
            >
              <span className={styles.quickNavIcon}>{getProductIcon(item.icon, 14)}</span>
              <span className={styles.quickNavLabel}>{item.shortLabel || item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Deck (Left Card | Active Main Card | Right Cards) */}
      <div 
        className={styles.deckContainer} 
        ref={deckRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        
        {/* 1. LEFT SIDE CARD (Previous Solution) */}
        <div
          onClick={() => handleSelectCard(leftIdx)}
          onMouseEnter={() => handleSelectCard(leftIdx)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSelectCard(leftIdx); }}
          className={`${styles.cardPanel} ${styles.cardSide} ${styles.cardSideLeft}`}
          role="button"
          tabIndex={0}
          aria-label={`Previous Solution: ${leftProduct.name}`}
          title={`Switch to ${leftProduct.name}`}
        >
          <div className={styles.sideCardInner}>
            <div className={styles.sideCardTop}>
              <div 
                className={styles.sideCardIcon}
                style={{ background: 'rgba(255, 255, 255, 0.08)', color: '#ffffff' }}
              >
                {getProductIcon(leftProduct.icon, 18)}
              </div>
              <span className={styles.sideCardIndex}>0{leftIdx + 1}</span>
            </div>

            <div className={styles.sideCardVerticalTitle}>
              <span>{leftProduct.shortLabel || leftProduct.name}</span>
            </div>

            <div className={styles.sideCardBottom}>
              <div 
                className={styles.sideCardIndicator}
                style={{ background: leftProduct.accentColor }}
              />
            </div>
          </div>
        </div>

        {/* 2. ACTIVE CENTRAL CARD (Dominant ~72% Width Feature Dashboard) */}
        <div
          className={`${styles.cardPanel} ${styles.cardActive}`}
          aria-label={`Active Solution: ${activeProduct.name}`}
        >
          <div className={styles.activeCardContent} ref={activeContentRef}>

            {/* Grid: Left Editorial Details + Right Visual Representation */}
            <div className={styles.activeContentGrid}>
              
              {/* Left Column: Solution Typography & Capabilities */}
              <div className={styles.activeLeftCol}>
                
                {/* Category & Status Bar */}
                <div className={`${styles.activeBadgeRow} ${styles.animateIn}`}>
                  <span className={styles.activeCategoryPill}>
                    <span className={styles.categoryDot} style={{ background: activeProduct.accentColor }} />
                    {activeProduct.category}
                  </span>
                  <span className={styles.activeCounterBadge}>
                    SOLUTION 0{activeIndex + 1} / 0{total}
                  </span>
                </div>

                {/* Main Heading & Headline */}
                <h3 className={`${styles.activeTitle} ${styles.animateIn}`}>
                  {activeProduct.name}
                </h3>
                
                <p className={`${styles.activeHeadline} ${styles.animateIn}`}>
                  {activeProduct.headline}
                </p>

                <p className={`${styles.activeDesc} ${styles.animateIn}`}>
                  {activeProduct.shortDesc}
                </p>

                {/* Capabilities Checklist Chips */}
                <div className={`${styles.capabilitiesDeck} ${styles.animateIn}`}>
                  {activeProduct.capabilities.slice(0, 4).map((cap, cIdx) => (
                    <div key={cIdx} className={styles.capChip}>
                      <CheckCircle2 style={{ width: 14, height: 14, color: activeProduct.accentColor, flexShrink: 0 }} />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>

                {/* Metrics Stats Row */}
                {activeProduct.stats && activeProduct.stats.length > 0 && (
                  <div className={`${styles.statsRow} ${styles.animateIn}`}>
                    {activeProduct.stats.map((st, sIdx) => (
                      <div key={sIdx} className={styles.statBox}>
                        <span className={styles.statVal} style={{ color: '#ffffff' }}>
                          {st.value}
                        </span>
                        <span className={styles.statKey}>{st.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Actions Row */}
                <div className={`${styles.activeActionsRow} ${styles.animateIn}`}>
                  <Link 
                    to={activeProduct.ctaLink || '/contact'} 
                    className="btn btn-primary btn-md"
                  >
                    <span>{activeProduct.ctaText || 'Integrate Solution'}</span>
                    <ArrowRight style={{ width: 15, height: 15 }} />
                  </Link>

                  <a 
                    href="#api-sandbox" 
                    className={styles.secondaryApiTrigger}
                    onClick={(e) => {
                      if (onSelectSolutionForCode) {
                        onSelectSolutionForCode(activeProduct);
                      }
                    }}
                  >
                    <Terminal style={{ width: 14, height: 14 }} />
                    <span>View API Schema</span>
                  </a>
                </div>

              </div>

              {/* Right Column: Dynamic Interactive Fintech Visual Panel */}
              <div className={`${styles.activeRightCol} ${styles.animateIn}`}>
                
                <div className={styles.visualPanelCard}>
                  
                  {/* Terminal Header */}
                  <div className={styles.visualCardHeader}>
                    <div className={styles.terminalDots}>
                      <span className={styles.dotRed} />
                      <span className={styles.dotYellow} />
                      <span className={styles.dotGreen} />
                    </div>
                    <span className={styles.terminalTitle}>
                      {activeProduct.apiSnippet.method} {activeProduct.apiSnippet.endpoint}
                    </span>
                    <span className={styles.terminalLiveTag}>
                      <Activity style={{ width: 11, height: 11, color: '#10b981' }} />
                      LIVE RAIL
                    </span>
                  </div>

                  {/* Visual Illustration Showcase by Solution Type */}
                  <div className={styles.visualDisplayArea}>
                    
                    {activeProduct.visualType === 'biometric' && (
                      <div className={styles.fintechMockupBox}>
                        <div className={styles.biometricScannerOrb} style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>
                          <Fingerprint style={{ width: 44, height: 44, color: '#ffffff' }} />
                        </div>
                        <div className={styles.mockupSpecs}>
                          <div className={styles.specBadge}>
                            <ShieldCheck style={{ width: 13, height: 13, color: '#34d399' }} />
                            <span>NPCI / UIDAI Dual-Auth Switch</span>
                          </div>
                          <span className={styles.mockupCaption}>Sub-1.8s Cash Out & Balance Verification</span>
                        </div>
                      </div>
                    )}

                    {activeProduct.visualType === 'remittance' && (
                      <div className={styles.fintechMockupBox}>
                        <div className={styles.transferFlowBox}>
                          <div className={styles.nodeItem}>
                            <span className={styles.nodeLabel}>Remitter POS</span>
                            <span className={styles.nodeSub}>Assisted Kirana</span>
                          </div>
                          <div className={styles.flowArrow} style={{ color: '#38bdf8' }}>
                            → 24x7 IMPS →
                          </div>
                          <div className={styles.nodeItem}>
                            <span className={styles.nodeLabel}>Beneficiary Bank</span>
                            <span className={styles.nodeSub}>Direct Credit</span>
                          </div>
                        </div>
                        <div className={styles.mockupSpecs}>
                          <span className={styles.specPillGreen}>✓ 11-Digit IFSC Auto-Verification</span>
                          <span className={styles.mockupCaption}>Instant SMS Confirmation to Both Parties</span>
                        </div>
                      </div>
                    )}

                    {activeProduct.visualType === 'utility' && (
                      <div className={styles.fintechMockupBox}>
                        <div className={styles.billerGridMini}>
                          <div className={styles.billerItem}>DISCOM Electricity</div>
                          <div className={styles.billerItem}>FASTag Tolls</div>
                          <div className={styles.billerItem}>Municipal Water</div>
                          <div className={styles.billerItem}>Piped LPG Gas</div>
                        </div>
                        <div className={styles.mockupSpecs}>
                          <span className={styles.specPillBlue}>NPCI BBPS Centralized Biller Switch</span>
                          <span className={styles.mockupCaption}>20,000+ Integrated Utility DISCOMs</span>
                        </div>
                      </div>
                    )}

                    {activeProduct.visualType === 'recharge' && (
                      <div className={styles.fintechMockupBox}>
                        <div className={styles.telcoSwitchBox}>
                          <div className={styles.telcoBadge}>Jio · Airtel · Vi · BSNL</div>
                          <div className={styles.livePlanIndicator}>
                            <Zap style={{ width: 14, height: 14, color: '#10b981' }} />
                            <span>Instant R-Offer & Heavy Refresh API</span>
                          </div>
                        </div>
                        <div className={styles.mockupSpecs}>
                          <span className={styles.specPillGreen}>2-Hour Automated Dispute Resolution TAT</span>
                        </div>
                      </div>
                    )}

                    {activeProduct.visualType === 'lending' && (
                      <div className={styles.fintechMockupBox}>
                        <div className={styles.emiSlipBox}>
                          <div className={styles.emiHeader}>
                            <span>EMI COLLECTION DESK</span>
                            <span style={{ color: '#f59e0b' }}>REAL-TIME LEDGER</span>
                          </div>
                          <div className={styles.emiAmount}>₹3,500.00 Deposited</div>
                          <span className={styles.emiStatus}>Digital Receipt Issued via SMS</span>
                        </div>
                        <div className={styles.mockupSpecs}>
                          <span className={styles.specPillAmber}>Bank & NBFC Co-Lending Servicing</span>
                        </div>
                      </div>
                    )}

                    {activeProduct.visualType === 'travel' && (
                      <div className={styles.fintechMockupBox}>
                        <div className={styles.ticketGridMini}>
                          <div className={styles.ticketItem}>
                            <span>🚌 3,000+ Bus Operators</span>
                            <span className={styles.subGreen}>Instant Seat Map</span>
                          </div>
                          <div className={styles.ticketItem}>
                            <span>🚆 Train PNR Checks</span>
                            <span className={styles.subBlue}>IRCTC Assistance</span>
                          </div>
                        </div>
                        <div className={styles.mockupSpecs}>
                          <span className={styles.specPillPurple}>Vernacular Assisted Travel Counter</span>
                        </div>
                      </div>
                    )}

                    {activeProduct.visualType === 'cloud' && (
                      <div className={styles.fintechMockupBox}>
                        <div className={styles.cloudArchitectureBox}>
                          <div className={styles.cloudItem}>AWS · Azure · GCP</div>
                          <div className={styles.cloudItem}>5,000 TPS Capacity</div>
                          <div className={styles.cloudItem}>HMAC Webhooks</div>
                        </div>
                        <div className={styles.mockupSpecs}>
                          <span className={styles.specPillBlue}>Multi-Cloud Architecture with High Availability</span>
                        </div>
                      </div>
                    )}

                    {activeProduct.visualType === 'gifting' && (
                      <div className={styles.fintechMockupBox}>
                        <div className={styles.giftVoucherMockup}>
                          <div className={styles.giftCardMini}>
                            <Gift style={{ width: 20, height: 20, color: '#ffffff' }} />
                            <span>Tramo Corporate Gift Card</span>
                          </div>
                          <div className={styles.giftBrandsCount}>200+ Top Brands · 1 GST Invoice</div>
                        </div>
                        <div className={styles.mockupSpecs}>
                          <span className={styles.specPillRose}>22 Lakh+ Offline Redemptions for Bharat</span>
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Interactive JSON Snippet & Live Execution Sandbox */}
                  <div className={styles.snippetDrawer}>
                    <div className={styles.snippetHeader}>
                      <div className={styles.snippetTabGroup}>
                        <button
                          type="button"
                          onClick={() => setPayloadTab('request')}
                          className={`${styles.snippetTabBtn} ${payloadTab === 'request' ? styles.snippetTabBtnActive : ''}`}
                        >
                          REQUEST
                        </button>
                        <button
                          type="button"
                          onClick={() => setPayloadTab('response')}
                          className={`${styles.snippetTabBtn} ${payloadTab === 'response' ? styles.snippetTabBtnActive : ''}`}
                        >
                          RESPONSE {simulatedResponse && <span className={styles.greenDot} />}
                        </button>
                      </div>

                      <div className={styles.snippetActions}>
                        <button
                          type="button"
                          onClick={handleRunSimulation}
                          disabled={isSimulating}
                          className={styles.runTestBtn}
                          title="Simulate Instant Switch API Execution"
                        >
                          {isSimulating ? (
                            <>
                              <span className={styles.spinnerMini} />
                              <span>SWITCHING...</span>
                            </>
                          ) : (
                            <>
                              <Zap style={{ width: 11, height: 11, color: '#f59e0b' }} />
                              <span>EXECUTE SWITCH</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={(e) => handleCopyCode(e, payloadTab === 'request' ? activeProduct.apiSnippet.payload : (simulatedResponse || activeProduct.apiSnippet.payload), activeProduct.id)}
                          className={styles.miniCopyBtn}
                          aria-label="Copy API Code"
                        >
                          {copiedId === activeProduct.id ? (
                            <>
                              <Check style={{ width: 12, height: 12, color: '#34d399' }} />
                              <span>COPIED</span>
                            </>
                          ) : (
                            <>
                              <Copy style={{ width: 12, height: 12 }} />
                              <span>COPY JSON</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <pre className={styles.jsonCodeBlock}>
                      <code>
                        {payloadTab === 'request'
                          ? activeProduct.apiSnippet.payload
                          : (simulatedResponse || JSON.stringify({
                              status: "READY_FOR_DISPATCH",
                              switch_routing: "TRAMO_NPCI_DIRECT",
                              estimated_tat: activeProduct.stats[1]?.value || "< 1.8s",
                              action: "Click 'EXECUTE SWITCH' above to simulate real-time round-trip"
                            }, null, 2))}
                      </code>
                    </pre>
                  </div>

                </div>

              </div>

            </div>

          </div>
        </div>

        {/* 3. RIGHT SIDE CARD 1 (Next Solution) */}
        <div
          onClick={() => handleSelectCard(rightIdx1)}
          onMouseEnter={() => handleSelectCard(rightIdx1)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSelectCard(rightIdx1); }}
          className={`${styles.cardPanel} ${styles.cardSide} ${styles.cardSideRight}`}
          role="button"
          tabIndex={0}
          aria-label={`Next Solution: ${rightProduct1.name}`}
          title={`Switch to ${rightProduct1.name}`}
        >
          <div className={styles.sideCardInner}>
            <div className={styles.sideCardTop}>
              <div 
                className={styles.sideCardIcon}
                style={{ background: 'rgba(255, 255, 255, 0.08)', color: '#ffffff' }}
              >
                {getProductIcon(rightProduct1.icon, 18)}
              </div>
              <span className={styles.sideCardIndex}>0{rightIdx1 + 1}</span>
            </div>

            <div className={styles.sideCardVerticalTitle}>
              <span>{rightProduct1.shortLabel || rightProduct1.name}</span>
            </div>

            <div className={styles.sideCardBottom}>
              <div 
                className={styles.sideCardIndicator}
                style={{ background: rightProduct1.accentColor }}
              />
            </div>
          </div>
        </div>

        {/* 4. RIGHT SIDE CARD 2 (Following Solution) */}
        <div
          onClick={() => handleSelectCard(rightIdx2)}
          onMouseEnter={() => handleSelectCard(rightIdx2)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSelectCard(rightIdx2); }}
          className={`${styles.cardPanel} ${styles.cardSide} ${styles.cardSideRight} ${styles.cardSideExtra}`}
          role="button"
          tabIndex={0}
          aria-label={`Following Solution: ${rightProduct2.name}`}
          title={`Switch to ${rightProduct2.name}`}
        >
          <div className={styles.sideCardInner}>
            <div className={styles.sideCardTop}>
              <div 
                className={styles.sideCardIcon}
                style={{ background: 'rgba(255, 255, 255, 0.08)', color: '#ffffff' }}
              >
                {getProductIcon(rightProduct2.icon, 18)}
              </div>
              <span className={styles.sideCardIndex}>0{rightIdx2 + 1}</span>
            </div>

            <div className={styles.sideCardVerticalTitle}>
              <span>{rightProduct2.shortLabel || rightProduct2.name}</span>
            </div>

            <div className={styles.sideCardBottom}>
              <div 
                className={styles.sideCardIndicator}
                style={{ background: rightProduct2.accentColor }}
              />
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Controls Bar: Step Indicator & Stepping Buttons */}
      <div className={styles.bottomControlsBar}>
        
        <div className={styles.paginationTracker}>
          <span className={styles.currentStepText}>
            0{activeIndex + 1}
          </span>
          <div className={styles.trackLine}>
            <div 
              className={styles.trackFill}
              style={{ 
                width: `${((activeIndex + 1) / total) * 100}%`,
                background: 'var(--brand-red)'
              }}
            />
          </div>
          <span className={styles.totalStepText}>
            0{total}
          </span>
        </div>

        <div className={styles.navButtonsGroup}>
          <button
            type="button"
            onClick={handlePrev}
            className={styles.navStepBtn}
            aria-label="Previous Solution"
          >
            <ChevronLeft style={{ width: 18, height: 18 }} />
            <span>Prev</span>
          </button>
          
          <button
            type="button"
            onClick={handleNext}
            className={styles.navStepBtn}
            aria-label="Next Solution"
          >
            <span>Next</span>
            <ChevronRight style={{ width: 18, height: 18 }} />
          </button>
        </div>

      </div>

    </div>
  );
}
