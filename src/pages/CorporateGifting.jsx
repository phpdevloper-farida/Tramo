import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Gift, Sparkles, Store, 
  CheckCircle2, Check, Smartphone, 
  ShieldCheck, ChevronDown, AlertCircle, Zap, Sparkle,
  ShoppingBag, Utensils, Plane
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import StaggerContainer from '../components/motion/StaggerContainer';
import StaggerItem from '../components/motion/StaggerItem';
import { 
  giftingStats, giftingProgrammes, brandCategories, orderingSteps 
} from '../data/giftingData';
import { sendGiftingRateCardRequest } from '../utils/emailService';
import styles from './CorporateGifting.module.css';

// Reusable Custom Dropdown Component with Premium Styling
function CustomGiftingSelect({ label, value, options, onChange, error, required }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={styles.formField} ref={selectRef}>
      {label && <label>{label} {required && '*'}</label>}
      <div className={styles.customSelectWrapper}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`${styles.customSelectTrigger} ${isOpen ? styles.customSelectTriggerOpen : ''} ${error ? styles.inputError : ''}`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span className={styles.selectValueText}>{value}</span>
          <ChevronDown className={`${styles.selectChevron} ${isOpen ? styles.selectChevronOpen : ''}`} />
        </button>

        {isOpen && (
          <div className={styles.customDropdownMenu} role="listbox">
            {options.map((option) => {
              const isSelected = option === value;
              return (
                <button
                  type="button"
                  key={option}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className={`${styles.dropdownOption} ${isSelected ? styles.dropdownOptionSelected : ''}`}
                >
                  <span>{option}</span>
                  {isSelected && <Check style={{ width: 14, height: 14, color: 'var(--brand-red)' }} />}
                </button>
              );
            })}
          </div>
        )}
      </div>
      {error && (
        <span className={styles.errorMsg}>
          <AlertCircle style={{ width: 13, height: 13 }} />
          <span>{error}</span>
        </span>
      )}
    </div>
  );
}

export default function CorporateGifting() {
  const [activeCategory, setActiveCategory] = useState(brandCategories[0]?.id || 'jewellery');
  const [selectedBrand, setSelectedBrand] = useState(null);
  
  const occasionOptions = [
    'Festival / Diwali Gifting',
    'Employee Rewards & Recognition (R&R)',
    'Sales Contests & Field Incentives',
    'Dealer & Channel Partner Schemes',
    'Customer Loyalty & Payouts',
    'Blue-Collar & Last-Mile Workforce'
  ];

  const headcountOptions = [
    '10 - 50 Recipients',
    '50 - 200 Recipients',
    '200 - 1,000 Recipients',
    '1,000 - 10,000+ Recipients'
  ];

  // Rate card form state
  const [formData, setFormData] = useState({
    companyName: '',
    workEmail: '',
    phone: '',
    occasion: occasionOptions[0],
    headcount: headcountOptions[0],
    brands: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = '';

    if (name === 'companyName') {
      if (!value.trim()) {
        error = 'Company / Organization name is required.';
      } else if (value.trim().length < 2) {
        error = 'Company name must be at least 2 characters.';
      }
    }

    if (name === 'workEmail') {
      if (!value.trim()) {
        error = 'Corporate work email is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        error = 'Please enter a valid work email address (e.g. rahul@company.com).';
      }
    }

    if (name === 'phone') {
      if (!value) {
        error = 'Contact phone number is required.';
      } else if (!/^[6-9]\d{9}$/.test(value)) {
        error = 'Please enter a valid 10-digit Indian mobile number.';
      }
    }

    if (name === 'occasion' && !value) {
      error = 'Please select a programme / occasion.';
    }

    if (name === 'headcount' && !value) {
      error = 'Please select target headcount.';
    }

    return error;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handlePhoneChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    handleChange('phone', digitsOnly);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const allTouched = {
      companyName: true,
      workEmail: true,
      phone: true,
      occasion: true,
      headcount: true
    };
    setTouched(allTouched);

    const newErrors = {};
    ['companyName', 'workEmail', 'phone', 'occasion', 'headcount'].forEach((key) => {
      const err = validateField(key, formData[key]);
      if (err) newErrors[key] = err;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      setSubmitError('');
      sendGiftingRateCardRequest(formData)
        .then(() => {
          setFormSubmitted(true);
          setSubmitError('');
        })
        .catch((err) => {
          console.error('Gifting rate card error:', err);
          setFormSubmitted(false);
          setSubmitError(err.message || 'Failed to submit request. Please try again.');
        })
        .finally(() => {
          setIsSubmitting(false);
        });
    }
  };

  const getCategoryIcon = (iconName, size = 15) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles style={{ width: size, height: size }} />;
      case 'ShoppingBag': return <ShoppingBag style={{ width: size, height: size }} />;
      case 'Store': return <Store style={{ width: size, height: size }} />;
      case 'Utensils': return <Utensils style={{ width: size, height: size }} />;
      case 'Plane': return <Plane style={{ width: size, height: size }} />;
      default: return <Gift style={{ width: size, height: size }} />;
    }
  };

  const activeCatData = brandCategories.find(c => c.id === activeCategory) || brandCategories[0];

  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="Corporate Gifting & Bulk Gift Cards Solutions — Tramo"
        description="One Order. 200+ Indian Brands. Direct procurement for Diwali Gifting, Employee R&R, Channel Schemes, and Field Staff with unified GST invoicing."
      />

      {/* =========================================================================
          SECTION 01: HERO SECTION
          ========================================================================= */}
      <section className={styles.heroSection}>
        <div className="site-container">
          <div className={styles.heroGrid}>
            
            <div className={styles.heroContent}>
              <Reveal direction="up" delay={20}>
                <div className={styles.badgePill}>
                  <Gift style={{ width: 14, height: 14, color: 'var(--brand-red)' }} />
                  <span>PREPAID REWARDS & CORPORATE GIFTING</span>
                </div>
              </Reveal>

              <Reveal direction="up" delay={40}>
                <h1 className={styles.heroTitle}>
                  One Order. Every Brand Your People Love.
                </h1>
              </Reveal>

              <Reveal direction="up" delay={60}>
                <p className={styles.heroSubtitle}>
                  Reward employees, celebrate festivals, close channel schemes, and delight partners across 200+ top jewellery, e-commerce, grocery, fashion, and dining brands. One PO, one consolidated GST invoice, and same-day fulfillment.
                </p>
              </Reveal>

              <Reveal direction="up" delay={80}>
                <div className={styles.heroActions}>
                  <a href="#rate-card-section" className="btn btn-primary btn-lg">
                    <span>Request Brand Rate Card</span>
                    <ArrowRight style={{ width: 16, height: 16 }} />
                  </a>

                  <a href="#catalogue-section" className="btn btn-secondary btn-lg">
                    <span>Explore 200+ Brands</span>
                  </a>
                </div>
              </Reveal>

              {/* Trust Badges */}
              <Reveal direction="up" delay={100}>
                <div className={styles.heroTrustRow}>
                  <span className={styles.trustItem}>
                    <CheckCircle2 style={{ width: 14, height: 14, color: 'var(--accent-emerald)' }} />
                    <span>200+ Direct Brands</span>
                  </span>
                  <span className={styles.trustItem}>
                    <CheckCircle2 style={{ width: 14, height: 14, color: 'var(--accent-emerald)' }} />
                    <span>Single GST Invoice</span>
                  </span>
                  <span className={styles.trustItem}>
                    <CheckCircle2 style={{ width: 14, height: 14, color: 'var(--accent-emerald)' }} />
                    <span>Same-Day Issuance</span>
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal direction="left" delay={50} className={styles.heroImageCol}>
              <div className={styles.heroImageWrapper}>
                <img 
                  src="/assets/gifting/gifting_hero_corporate.jpg"
                  alt="Modern Indian Corporate Gifting — Digital & Physical Vouchers by Tramo"
                  className={styles.heroImg}
                />
                <div className={styles.heroImageBadge}>
                  <span className={styles.badgeDot} />
                  <div>
                    <strong>200+ National Brands</strong>
                    <p>Instant SMS, WhatsApp & Luxury Card Delivery</p>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02: KEY METRICS BAR
          ========================================================================= */}
      <section className={styles.statsBarSection}>
        <div className="site-container">
          <StaggerContainer className={styles.statsGrid} staggerInterval={80}>
            {giftingStats.map((stat, idx) => (
              <StaggerItem key={idx} index={idx} className={styles.statBox}>
                <div className={styles.statValue}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
                <p className={styles.statSub}>{stat.sub}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =========================================================================
          SECTION 03: MULTI-BRAND CATALOGUE
          ========================================================================= */}
      <section id="catalogue-section" className={styles.altSection}>
        <div className="site-container">
          <Reveal direction="up" delay={50}>
            <div className={styles.sectionHeaderCenter}>
              <span className={styles.sectionEyebrow}>MULTI-BRAND CATALOGUE</span>
              <h2 className={styles.sectionTitle}>
                The Brands Your People Actually Spend At.
              </h2>
              <p className={styles.sectionDesc}>
                Direct procurement across 200+ premier Indian brands. Switch categories to explore our live catalogue:
              </p>
            </div>
          </Reveal>

          {/* Category Tabs */}
          <div className={styles.categoryTabsWrapper}>
            <div className={styles.categoryTabsList} role="tablist">
              {brandCategories.map(cat => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setSelectedBrand(null);
                    }}
                    className={`${styles.categoryTabBtn} ${isActive ? styles.categoryTabBtnActive : ''}`}
                  >
                    <span className={styles.categoryTabIcon}>
                      {getCategoryIcon(cat.icon, 15)}
                    </span>
                    <span>{cat.name}</span>
                    <span className={styles.categoryTabCount}>{cat.brands.length}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Category Card */}
          {activeCatData && (
            <div className={styles.catalogueActiveCard}>
              <div className={styles.activeCatHeader}>
                <div className={styles.activeCatLeft}>
                  <div className={styles.activeCatBadgeGroup}>
                    <span className="badge badge-red" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      {getCategoryIcon(activeCatData.icon, 13)}
                      <span>{activeCatData.name}</span>
                    </span>
                    <span className={styles.activeCatUsePill}>{activeCatData.useCase}</span>
                  </div>
                  <h3 className={styles.activeCatHeading}>{activeCatData.tagline}</h3>
                </div>
                
                <div className={styles.activeCatRight}>
                  <span className={styles.activeCatDeliveryTag}>
                    <Zap style={{ width: 13, height: 13, color: 'var(--brand-red)' }} />
                    <span>Instant Digital & Physical Cards</span>
                  </span>
                </div>
              </div>

              {/* Brands Grid */}
              <div className={styles.compactBrandsGrid}>
                {activeCatData.brands.map((brand, bIdx) => {
                  const isSelected = selectedBrand?.name === brand.name;
                  return (
                    <div
                      key={bIdx}
                      onClick={() => setSelectedBrand(isSelected ? null : brand)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedBrand(isSelected ? null : brand);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`Select brand ${brand.name}`}
                      className={`${styles.compactBrandCard} ${isSelected ? styles.compactBrandCardActive : ''}`}
                    >
                      <div 
                        className={styles.brandAvatar}
                        style={{ backgroundColor: `${activeCatData.accent}14`, color: activeCatData.accent }}
                      >
                        {brand.initial}
                      </div>
                      <div className={styles.brandCardInfo}>
                        <div className={styles.brandCardNameRow}>
                          <h4 className={styles.brandTitleText}>{brand.name}</h4>
                          {brand.popular && (
                            <span className={styles.popularMiniTag}>Popular</span>
                          )}
                        </div>
                        <span className={styles.brandSubTagText}>{brand.tag}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Selected Brand Quick Drawer */}
              {selectedBrand && (
                <div className={styles.selectedBrandDrawer}>
                  <div className={styles.selectedBrandLeft}>
                    <div className={styles.selectedBrandBadge}>
                      <Sparkles style={{ width: 14, height: 14, color: 'var(--brand-red)' }} />
                      <span>Selected Brand: <strong>{selectedBrand.name}</strong></span>
                    </div>
                    <p className={styles.selectedBrandDesc}>
                      Corporate vouchers & physical gift cards for <strong>{selectedBrand.name}</strong>. Redeemable online and at retail stores pan-India.
                    </p>
                  </div>
                  <div className={styles.selectedBrandRight}>
                    <div className={styles.selectedBrandDiscount}>
                      <span className={styles.discountNum}>3.5% – 7.0%</span>
                      <span className={styles.discountLbl}>Estimated Corporate PO Margin</span>
                    </div>
                    <a href="#rate-card-section" className="btn btn-primary btn-sm">
                      <span>Order {selectedBrand.name}</span>
                      <ArrowRight style={{ width: 13, height: 13 }} />
                    </a>
                  </div>
                </div>
              )}

              {/* Footer Denominations Bar */}
              <div className={styles.catalogueFooterBar}>
                <div className={styles.denomRibbonGroup}>
                  <span className={styles.denomRibbonLabel}>STANDARD DENOMINATIONS:</span>
                  <div className={styles.denomRibbonPills}>
                    {['₹100', '₹250', '₹500', '₹1,000', '₹2,000', '₹5,000', '₹10,000+'].map((d, i) => (
                      <span key={i} className={styles.denomMiniPill}>{d}</span>
                    ))}
                  </div>
                </div>

                <div className={styles.catalogueQuickCta}>
                  <span className={styles.catalogueGuarantee}>
                    ✓ 1 PO for 200+ Brands · 1 GST Invoice · Same-day fulfillment
                  </span>
                  <a href="#rate-card-section" className="btn btn-secondary btn-sm">
                    <span>Request Rate Card</span>
                    <ArrowRight style={{ width: 13, height: 13 }} />
                  </a>
                </div>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* =========================================================================
          SECTION 04: FESTIVE & CORPORATE OCCASIONS SHOWCASE
          ========================================================================= */}
      <section className={styles.whiteSection}>
        <div className="site-container">
          <div className={styles.showcaseSplitGrid}>
            
            <Reveal direction="right" delay={50} className={styles.showcaseVisualCol}>
              <div className={styles.showcaseVisualWrapper}>
                <img 
                  src="/assets/gifting/gifting_festive_celebration.jpg"
                  alt="Diwali and Festive Corporate Celebration Gifting with Tramo"
                  className={styles.showcaseVisualImg}
                />
                <div className={styles.showcaseVisualBadge}>
                  <Sparkle style={{ width: 18, height: 18, color: '#f59e0b' }} />
                  <div>
                    <strong>Diwali & Festive Gifting 2026</strong>
                    <p>Pre-book custom brand mixes for maximum discounts</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className={styles.showcaseContentCol}>
              <Reveal direction="up" delay={40}>
                <span className={styles.sectionEyebrow}>GIFTING OCCASIONS</span>
                <h2 className={styles.sectionTitle}>
                  Made for Every Milestone in Your Business Calendar.
                </h2>
                <p className={styles.sectionDesc}>
                  From festive Diwali hampers to quarterly sales rewards, Tramo powers streamlined corporate gifting for teams of 10 to 50,000+.
                </p>
              </Reveal>

              <div className={styles.programmesMiniGrid}>
                {giftingProgrammes.slice(0, 4).map((prog, idx) => (
                  <div key={prog.id} className={styles.progMiniCard}>
                    <div className={styles.progMiniHeader}>
                      <span className="badge badge-neutral">{prog.tag}</span>
                    </div>
                    <h3 className={styles.progMiniTitle}>{prog.title}</h3>
                    <p className={styles.progMiniDesc}>{prog.description}</p>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '1.75rem' }}>
                <a href="#rate-card-section" className="btn btn-primary btn-md">
                  <span>Plan Your Festive Campaign</span>
                  <ArrowRight style={{ width: 14, height: 14 }} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05: PHYSICAL & DIGITAL DUAL DELIVERY
          ========================================================================= */}
      <section className={styles.altSection}>
        <div className="site-container">
          <Reveal direction="up" delay={50}>
            <div className={styles.sectionHeaderCenter}>
              <span className={styles.sectionEyebrow}>DELIVERY MODES</span>
              <h2 className={styles.sectionTitle}>
                Instant Digital Codes or Luxury Physical Cards.
              </h2>
              <p className={styles.sectionDesc}>
                Deliver directly to employees' phones via WhatsApp/SMS, or present bespoke physical cards in luxury gift boxes.
              </p>
            </div>
          </Reveal>

          {/* Physical Luxury Banner */}
          <Reveal direction="up" delay={60}>
            <div className={styles.executiveCardBanner}>
              <div className={styles.executiveCardImgCol}>
                <img 
                  src="/assets/gifting/Giftcard2.jpeg"
                  alt="Official Tramo Physical Corporate Gift Cards — Matte Black & Red Editions"
                  className={styles.executiveCardImg}
                />
              </div>
              
              <div className={styles.executiveCardBodyCol}>
                <div className={styles.executiveBadgeGroup}>
                  <span className="badge badge-red">Executive Physical Editions</span>
                  <span className="badge badge-neutral">VIP & Festive Hampers</span>
                </div>
                <h3 className={styles.executiveHeading}>
                  Heavyweight Matte Cards in Luxury Presentation Sleeves.
                </h3>
                <p className={styles.executiveDesc}>
                  Ideal for leadership milestones, dealer meets, and high-value partner gifting. Cards are customized with your company branding and secured with scratch-foil PINs.
                </p>

                <div className={styles.deliveryDualGrid}>
                  <div className={styles.deliveryDualItem}>
                    <ShieldCheck style={{ width: 16, height: 16, color: 'var(--brand-red)', flexShrink: 0 }} />
                    <div>
                      <strong>Scratch-Foil PIN Security</strong>
                      <p>Tamper-evident cards with secure switch activation</p>
                    </div>
                  </div>
                  <div className={styles.deliveryDualItem}>
                    <Smartphone style={{ width: 16, height: 16, color: 'var(--brand-red)', flexShrink: 0 }} />
                    <div>
                      <strong>Instant WhatsApp & SMS</strong>
                      <p>Instant digital voucher links with custom greetings</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================================
          SECTION 06: LAST-MILE RETAIL REDEMPTION (BHARAT REACH)
          ========================================================================= */}
      <section className={styles.whiteSection}>
        <div className="site-container">
          <div className={styles.moatSplitGrid}>
            
            <div className={styles.moatContentCol}>
              <Reveal direction="up" delay={40}>
                <div className={styles.moatBadgeGroup}>
                  <span className="badge badge-red">Last-Mile Bharat Reach</span>
                  <span className="badge badge-neutral">22 Lakh+ Retail Outlets</span>
                </div>
                <h2 className={styles.sectionTitle}>
                  Reaching Every Worker Across India.
                </h2>
                <p className={styles.sectionDesc}>
                  Unlike digital-only platforms that work only in tier-1 metros, Tramo connects with <strong>22 Lakh+ offline merchant counters</strong> across tier 2–6 India. Factory workers, logistics staff, and regional trade partners can easily redeem vouchers at their local stores.
                </p>
              </Reveal>

              <div className={styles.moatPillarsList}>
                <div className={styles.moatPillarItem}>
                  <CheckCircle2 style={{ width: 18, height: 18, color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Zero Tech Barrier for Field Staff</strong>
                    <p>Works smoothly with simple SMS voucher codes and POS QR scans.</p>
                  </div>
                </div>
                <div className={styles.moatPillarItem}>
                  <CheckCircle2 style={{ width: 18, height: 18, color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Unified GST Invoice</strong>
                    <p>Single vendor code and consolidated invoice across all 200+ brands.</p>
                  </div>
                </div>
                <div className={styles.moatPillarItem}>
                  <CheckCircle2 style={{ width: 18, height: 18, color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Direct Brand Sourcing</strong>
                    <p>100% authorized brand inventory with guaranteed activation.</p>
                  </div>
                </div>
              </div>
            </div>

            <Reveal direction="left" delay={60} className={styles.moatVisualCol}>
              <div className={styles.moatVisualWrapper}>
                <img 
                  src="/assets/gifting/gifting_retail_redemption.jpg"
                  alt="Seamless Store Counter Gift Voucher Redemption Across India"
                  className={styles.moatVisualImg}
                />
                <div className={styles.moatVisualBadge}>
                  <Store style={{ width: 18, height: 18, color: 'var(--brand-red)' }} />
                  <div>
                    <strong>Pan-India Store Redemption</strong>
                    <p>Over 22 Lakh offline retail counters supported</p>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 07: 4-STEP HOW IT WORKS
          ========================================================================= */}
      <section className={styles.altSection}>
        <div className="site-container">
          <Reveal direction="up" delay={50}>
            <div className={styles.sectionHeaderCenter}>
              <span className={styles.sectionEyebrow}>HOW IT WORKS</span>
              <h2 className={styles.sectionTitle}>
                From Purchase Order to Fulfillment in 4 Simple Steps.
              </h2>
            </div>
          </Reveal>

          <StaggerContainer className={styles.stepsGrid} staggerInterval={80}>
            {orderingSteps.map((s, idx) => (
              <StaggerItem key={s.step} index={idx} className={styles.stepCard}>
                <div className={styles.stepBadgeRow}>
                  <span className={styles.stepNum}>{s.step}</span>
                  <span className={styles.stepTimeline}>{s.timeline}</span>
                </div>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =========================================================================
          SECTION 08: REQUEST BRAND RATE CARD FORM
          ========================================================================= */}
      <section id="rate-card-section" className={styles.formSection}>
        <div className="site-container">
          <div className={styles.formGrid}>

            {/* Left Info Column */}
            <Reveal direction="left" delay={50} className={styles.formInfoCol}>
              <span className={styles.sectionEyebrow}>GET STARTED</span>
              <h2 className={styles.formMainHeading}>
                Tell Us the Occasion.<br />We'll Send the Rate Card.
              </h2>
              <p className={styles.formMainDesc}>
                Share your programme details, recipient count, and preferred brands. Our corporate gifting desk will share a tailored brand catalog and volume discount schedule within <strong>one working day</strong>.
              </p>

              <div className={styles.checklistBlock}>
                <h4 className={styles.checklistHeading}>Corporate Benefits:</h4>
                <ul className={styles.checklistList}>
                  <li>
                    <CheckCircle2 style={{ width: 15, height: 15, color: 'var(--brand-red)', flexShrink: 0 }} />
                    <span>Single consolidated GST invoice across all brands</span>
                  </li>
                  <li>
                    <CheckCircle2 style={{ width: 15, height: 15, color: 'var(--brand-red)', flexShrink: 0 }} />
                    <span>Same-day digital code generation & WhatsApp dispatch</span>
                  </li>
                  <li>
                    <CheckCircle2 style={{ width: 15, height: 15, color: 'var(--brand-red)', flexShrink: 0 }} />
                    <span>Dedicated account manager with SLA escalation support</span>
                  </li>
                  <li>
                    <CheckCircle2 style={{ width: 15, height: 15, color: 'var(--brand-red)', flexShrink: 0 }} />
                    <span>Custom co-branded packaging for physical card orders</span>
                  </li>
                </ul>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <Link to="/contact" className="btn btn-secondary btn-md">
                  <span>Speak with Corporate Sales</span>
                  <ArrowRight style={{ width: 14, height: 14 }} />
                </Link>
              </div>
            </Reveal>

            {/* Right Form Card */}
            <Reveal direction="right" delay={100} className={styles.formCol}>
              <div className={styles.formCard}>
                {formSubmitted ? (
                  <div className={styles.formSuccessState}>
                    <div className={styles.successIconBox}>
                      <CheckCircle2 style={{ width: 40, height: 40, color: 'var(--accent-emerald)' }} />
                    </div>
                    <h3 className={styles.successHeading}>Inquiry Received</h3>
                    <p className={styles.successDesc}>
                      Thank you for your requirement. Our Corporate Sales desk will review your details and send you the brand rate card with volume discounts within 1 business day.
                    </p>
                    <button
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({
                          companyName: '',
                          workEmail: '',
                          phone: '',
                          occasion: occasionOptions[0],
                          headcount: headcountOptions[0],
                          brands: ''
                        });
                        setTouched({});
                        setErrors({});
                      }}
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: '1.25rem' }}
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className={styles.inquiryForm} noValidate>
                    <h3 className={styles.formCardTitle}>Request Brand Rate Card</h3>
                    
                    <div className={styles.formField}>
                      <label>Company / Organization Name *</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Acme Technologies Private Limited" 
                        value={formData.companyName}
                        onChange={(e) => handleChange('companyName', e.target.value)}
                        onBlur={() => handleBlur('companyName')}
                        className={touched.companyName && errors.companyName ? styles.inputError : ''}
                      />
                      {touched.companyName && errors.companyName && (
                        <span className={styles.errorMsg}>
                          <AlertCircle style={{ width: 13, height: 13 }} />
                          <span>{errors.companyName}</span>
                        </span>
                      )}
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formField}>
                        <label>Corporate Work Email *</label>
                        <input 
                          type="email" 
                          placeholder="e.g. rahul@company.com" 
                          value={formData.workEmail}
                          onChange={(e) => handleChange('workEmail', e.target.value)}
                          onBlur={() => handleBlur('workEmail')}
                          className={touched.workEmail && errors.workEmail ? styles.inputError : ''}
                        />
                        {touched.workEmail && errors.workEmail && (
                          <span className={styles.errorMsg}>
                            <AlertCircle style={{ width: 13, height: 13 }} />
                            <span>{errors.workEmail}</span>
                          </span>
                        )}
                      </div>

                      <div className={styles.formField}>
                        <label>Contact Phone Number *</label>
                        <div className={`${styles.phoneInputGroup} ${touched.phone && errors.phone ? styles.inputError : ''}`}>
                          <span className={styles.phonePrefix}>+91</span>
                          <input 
                            type="tel" 
                            inputMode="numeric"
                            maxLength={10}
                            placeholder="9812345678" 
                            value={formData.phone}
                            onChange={handlePhoneChange}
                            onBlur={() => handleBlur('phone')}
                            className={styles.phoneInputField}
                          />
                        </div>
                        {touched.phone && errors.phone && (
                          <span className={styles.errorMsg}>
                            <AlertCircle style={{ width: 13, height: 13 }} />
                            <span>{errors.phone}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className={styles.formRow}>
                      <CustomGiftingSelect
                        label="Programme / Occasion"
                        required
                        value={formData.occasion}
                        options={occasionOptions}
                        onChange={(val) => handleChange('occasion', val)}
                        error={touched.occasion && errors.occasion}
                      />

                      <CustomGiftingSelect
                        label="Target Headcount"
                        required
                        value={formData.headcount}
                        options={headcountOptions}
                        onChange={(val) => handleChange('headcount', val)}
                        error={touched.headcount && errors.headcount}
                      />
                    </div>

                    <div className={styles.formField}>
                      <label>Preferred Brands (Optional)</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Tanishq, Amazon, Swiggy, DMart" 
                        value={formData.brands}
                        onChange={(e) => handleChange('brands', e.target.value)}
                      />
                    </div>

                    {submitError && (
                      <div className={styles.submitErrorBox}>
                        <AlertCircle style={{ width: 18, height: 18, flexShrink: 0 }} />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="btn btn-primary btn-lg" 
                      style={{ width: '100%', marginTop: '0.5rem', opacity: isSubmitting ? 0.75 : 1, cursor: isSubmitting ? 'wait' : 'pointer' }}
                    >
                      <span>{isSubmitting ? 'Transmitting Request...' : 'Submit Rate Card Request'}</span>
                      <ArrowRight style={{ width: 16, height: 16 }} />
                    </button>
                    
                    <p className={styles.formFooterDisclaimer}>
                      Official corporate rate cards are dispatched directly to verified work email addresses.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>

          </div>
        </div>
      </section>

    </div>
  );
}
