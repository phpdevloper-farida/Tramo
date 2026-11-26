import React, { useState, useRef, useEffect } from 'react';
import {
  Send, CheckCircle2, AlertCircle, ChevronDown, Check, Phone, Mail, MapPin,
  ExternalLink, Building2, Train, Car, Navigation, Headphones, Clock
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import StaggerContainer from '../components/motion/StaggerContainer';
import StaggerItem from '../components/motion/StaggerItem';
import VideoPlayer from '../components/VideoPlayer';
import { sendContactInquiry } from '../utils/emailService';
import styles from './Contact.module.css';

const GOOGLE_MAPS_URL = "https://www.google.com/maps/place/Tramo+Technolab+Private+Limited/@28.6283993,77.3753011,17z/data=!3m1!4b1!4m6!3m5!1s0x390ce53569b3a313:0x196b191b3a3e4437!8m2!3d28.6283946!4d77.377876!16s%2Fg%2F11jm2mfhgv";
const GOOGLE_MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.483984366961!2d77.37530107616149!3d28.628394575667325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce53569b3a313%3A0x196b191b3a3e4437!2sTramo%20Technolab%20Private%20Limited!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

// Reusable Custom Dropdown Component
function CustomSelect({ label, value, options, onChange, error, required }) {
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
    <div className={styles.formGroup} ref={selectRef}>
      {label && <label className={styles.label}>{label} {required && '*'}</label>}
      <div className={styles.customSelectWrapper}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`${styles.customSelectTrigger} ${isOpen ? styles.customSelectTriggerOpen : ''} ${error ? styles.inputError : ''}`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span className={styles.selectValueText}>{value || 'Select an option'}</span>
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

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    email: '',
    mobile: '',
    country: 'India',
    ecosystemRole: 'Not yet part of Tramo Ecosystem',
    inquiryType: 'Enterprise Fintech Solutions',
    message: ''
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  const countryOptions = [
    'India',
    'United States',
    'United Arab Emirates',
    'Singapore',
    'United Kingdom',
    'Other International'
  ];

  const ecosystemRoleOptions = [
    'Not yet part of Tramo Ecosystem',
    'A Bank / NBFC Representative',
    'An Enterprise Business',
    'A Tramo Distributor / Master Distributor',
    'A Tramo Agent / Merchant',
    'A Tramo API User'
  ];

  const inquiryTypeOptions = [
    'Enterprise Fintech Solutions',
    'Bank / NBFC Lending Partnership',
    'API Integration & Developer Sandbox',
    'Become a Master Distributor / Retailer',
    'Technical Support & Escalation'
  ];

  const validateField = (name, value) => {
    let error = '';

    if (name === 'firstName') {
      if (!value.trim()) {
        error = 'First name is required.';
      } else if (value.trim().length < 2) {
        error = 'First name must be at least 2 characters.';
      } else if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
        error = 'First name should only contain letters.';
      }
    }

    if (name === 'lastName') {
      if (!value.trim()) {
        error = 'Last name is required.';
      } else if (value.trim().length < 2) {
        error = 'Last name must be at least 2 characters.';
      } else if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
        error = 'Last name should only contain letters.';
      }
    }

    if (name === 'email') {
      if (!value.trim()) {
        error = 'Official email is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        error = 'Please enter a valid email address (e.g. name@company.com).';
      }
    }

    if (name === 'mobile') {
      const cleanPhone = value.replace(/[\s\-()+]/g, '');
      if (!cleanPhone) {
        error = 'Mobile number is required.';
      } else if (formData.country === 'India') {
        if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
          error = 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
        }
      } else {
        if (cleanPhone.length < 7 || cleanPhone.length > 15) {
          error = 'Please enter a valid international contact number (7–15 digits).';
        }
      }
    }

    if (name === 'companyName') {
      if (value.trim() && value.trim().length < 2) {
        error = 'Company name must be at least 2 characters.';
      }
    }

    if (name === 'country') {
      if (!value) {
        error = 'Please select your country.';
      }
    }

    if (name === 'ecosystemRole') {
      if (!value) {
        error = 'Please select your role.';
      }
    }

    if (name === 'inquiryType') {
      if (!value) {
        error = 'Please select your primary purpose.';
      }
    }

    if (name === 'message') {
      if (!value.trim()) {
        error = 'Please provide details of your requirement.';
      } else if (value.trim().length < 15) {
        error = `Please provide at least 15 characters (currently ${value.trim().length}).`;
      }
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

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched = {
      firstName: true,
      lastName: true,
      email: true,
      mobile: true,
      country: true,
      ecosystemRole: true,
      inquiryType: true,
      message: true
    };
    setTouched(allTouched);

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key]);
      if (err) newErrors[key] = err;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      setSubmitError('');
      sendContactInquiry(formData)
        .then(() => {
          setSubmitted(true);
          setSubmitError('');
        })
        .catch((err) => {
          console.error('Contact form submission error:', err);
          setSubmitted(false);
          setSubmitError(err.message || 'Failed to submit form. Please check your connection and try again.');
        })
        .finally(() => {
          setIsSubmitting(false);
        });
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <SeoHead
        title="Enterprise Partnerships & Contact — Tramo Technolab"
        description="Connect with Tramo Technolab for enterprise banking software, Bank/NBFC co-lending partnerships, distributor onboarding, and API sandbox integration."
      />

      {/* =========================================================================
          SECTION 01: EDITORIAL CONTACT HERO
          ========================================================================= */}
      <section className={styles.heroSection}>
        <div className="site-container">
          <div className={styles.heroGrid}>
            
            <div className={styles.heroContent}>
              <Reveal direction="up" delay={20}>
                <div className={styles.badgePill}>
                  <Building2 style={{ width: 14, height: 14, color: 'var(--brand-red)' }} />
                  <span>ENTERPRISE CONNECT & SUPPORT DESK</span>
                </div>
              </Reveal>

              <Reveal direction="up" delay={40}>
                <h1 className={styles.heroTitle}>
                  Connect with Our Solutions & Capital Desk.
                </h1>
              </Reveal>

              <Reveal direction="up" delay={60}>
                <p className={styles.heroSubtitle}>
                  Whether you are a commercial bank seeking last-mile loan deployment, an enterprise expanding retail distribution, or an API developer — our executive leadership is ready to collaborate.
                </p>
              </Reveal>

              <Reveal direction="up" delay={80}>
                <div className={styles.heroQuickInfoStrip}>
                  <div className={styles.quickInfoItem}>
                    <Clock style={{ width: 15, height: 15, color: 'var(--brand-red)' }} />
                    <span>24-Hour Executive Response</span>
                  </div>
                  <div className={styles.quickInfoItem}>
                    <MapPin style={{ width: 15, height: 15, color: 'var(--accent-emerald)' }} />
                    <span>Sector-63, Noida HQ</span>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal direction="left" delay={50} className={styles.heroImageCol}>
              <div className={styles.heroImageWrapper}>
                <img 
                  src="/assets/generated/hero_contact_enterprise_desk.jpg" 
                  alt="Tramo Dedicated Enterprise Relationship & Banking Partner Support Desk" 
                  className={styles.heroImg}
                />
                <div className={styles.heroImageBadge}>
                  <Headphones style={{ width: 18, height: 18, color: 'var(--brand-red)' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      Dedicated Institutional Desk
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      Direct access to banking alliances & tech architects
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02: INQUIRY FORM & OFFICE
          ========================================================================= */}
      <section className={styles.whiteSection}>
        <div className="site-container">

          <div className={styles.contactGrid}>

            {/* Left: Form */}
            <Reveal direction="up" delay={40}>
              <div>
                <span className={styles.sectionEyebrow}>START A CONVERSATION</span>
                <h2 className={styles.sectionTitle}>
                  Direct Enterprise Inquiry
                </h2>
                <p className={styles.sectionDesc}>
                  Fill out the specifications below and our partnerships desk will respond within 24 business hours.
                </p>

                {submitted ? (
                  <div style={{ padding: '3.5rem 2rem', background: 'var(--bg-surface-raised)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-hairline)', textAlign: 'center' }}>
                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#d1fae5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                      <CheckCircle2 style={{ width: 26, height: 26 }} />
                    </div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                      Inquiry Transmitted Successfully
                    </h3>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', maxWidth: 440, margin: '0 auto 1.75rem', lineHeight: 1.6 }}>
                      Thank you for connecting with Tramo. An executive relationship manager has been assigned to your scope.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setSubmitError('');
                        setFormData({
                          firstName: '',
                          lastName: '',
                          companyName: '',
                          email: '',
                          mobile: '',
                          country: 'India',
                          ecosystemRole: 'Not yet part of Tramo Ecosystem',
                          inquiryType: 'Enterprise Fintech Solutions',
                          message: ''
                        });
                        setTouched({});
                        setErrors({});
                      }}
                      className="btn btn-secondary btn-sm"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>First Name *</label>
                        <input
                          type="text"
                          placeholder="e.g. Rahul"
                          value={formData.firstName}
                          onChange={(e) => handleChange('firstName', e.target.value)}
                          onBlur={() => handleBlur('firstName')}
                          className={`${styles.input} ${touched.firstName && errors.firstName ? styles.inputError : ''}`}
                        />
                        {touched.firstName && errors.firstName && (
                          <span className={styles.errorMsg}>
                            <AlertCircle style={{ width: 13, height: 13 }} />
                            <span>{errors.firstName}</span>
                          </span>
                        )}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Last Name *</label>
                        <input
                          type="text"
                          placeholder="e.g. Sharma"
                          value={formData.lastName}
                          onChange={(e) => handleChange('lastName', e.target.value)}
                          onBlur={() => handleBlur('lastName')}
                          className={`${styles.input} ${touched.lastName && errors.lastName ? styles.inputError : ''}`}
                        />
                        {touched.lastName && errors.lastName && (
                          <span className={styles.errorMsg}>
                            <AlertCircle style={{ width: 13, height: 13 }} />
                            <span>{errors.lastName}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Company / Institution</label>
                        <input
                          type="text"
                          placeholder="e.g. Apex Finserve Ltd"
                          value={formData.companyName}
                          onChange={(e) => handleChange('companyName', e.target.value)}
                          onBlur={() => handleBlur('companyName')}
                          className={`${styles.input} ${touched.companyName && errors.companyName ? styles.inputError : ''}`}
                        />
                        {touched.companyName && errors.companyName && (
                          <span className={styles.errorMsg}>
                            <AlertCircle style={{ width: 13, height: 13 }} />
                            <span>{errors.companyName}</span>
                          </span>
                        )}
                      </div>

                      {/* Premium Custom Select Dropdown: Country */}
                      <CustomSelect
                        label="Country"
                        required
                        value={formData.country}
                        options={countryOptions}
                        onChange={(val) => handleChange('country', val)}
                        error={touched.country && errors.country}
                      />
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Official Email *</label>
                        <input
                          type="email"
                          placeholder="name@company.com"
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          onBlur={() => handleBlur('email')}
                          className={`${styles.input} ${touched.email && errors.email ? styles.inputError : ''}`}
                        />
                        {touched.email && errors.email && (
                          <span className={styles.errorMsg}>
                            <AlertCircle style={{ width: 13, height: 13 }} />
                            <span>{errors.email}</span>
                          </span>
                        )}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Mobile Number *</label>
                        <input
                          type="tel"
                          inputMode="numeric"
                          maxLength={formData.country === 'India' ? 10 : 15}
                          placeholder={formData.country === 'India' ? '9876543210' : '+1 234 567 8900'}
                          value={formData.mobile}
                          onChange={(e) => {
                            const val = formData.country === 'India' 
                              ? e.target.value.replace(/\D/g, '').slice(0, 10) 
                              : e.target.value.slice(0, 15);
                            handleChange('mobile', val);
                          }}
                          onBlur={() => handleBlur('mobile')}
                          className={`${styles.input} ${touched.mobile && errors.mobile ? styles.inputError : ''}`}
                        />
                        {touched.mobile && errors.mobile && (
                          <span className={styles.errorMsg}>
                            <AlertCircle style={{ width: 13, height: 13 }} />
                            <span>{errors.mobile}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className={styles.formRow}>
                      {/* Premium Custom Select Dropdown: Role */}
                      <CustomSelect
                        label="I am Currently"
                        required
                        value={formData.ecosystemRole}
                        options={ecosystemRoleOptions}
                        onChange={(val) => handleChange('ecosystemRole', val)}
                        error={touched.ecosystemRole && errors.ecosystemRole}
                      />

                      {/* Premium Custom Select Dropdown: Purpose */}
                      <CustomSelect
                        label="Primary Purpose"
                        required
                        value={formData.inquiryType}
                        options={inquiryTypeOptions}
                        onChange={(val) => handleChange('inquiryType', val)}
                        error={touched.inquiryType && errors.inquiryType}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label}>Scope / Requirements *</label>
                      <textarea
                        rows={4}
                        placeholder="Specify your expected transaction volume, integration timeline, or co-lending parameters..."
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        onBlur={() => handleBlur('message')}
                        className={`${styles.textarea} ${touched.message && errors.message ? styles.inputError : ''}`}
                      ></textarea>
                      {touched.message && errors.message && (
                        <span className={styles.errorMsg}>
                          <AlertCircle style={{ width: 13, height: 13 }} />
                          <span>{errors.message}</span>
                        </span>
                      )}
                    </div>

                    {submitError && (
                      <div style={{ padding: '0.85rem 1rem', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', color: '#b91c1c', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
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
                      <span>{isSubmitting ? 'Transmitting Inquiry...' : 'Submit Executive Inquiry'}</span>
                      <Send style={{ width: 15, height: 15 }} />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Right: Contact Information & Interactive Map (Fills bottom-right space) */}
            <div className={styles.detailsCol}>
              
              {/* Corporate Office Video Experience */}
              <Reveal direction="up" delay={40}>
                <div style={{ marginBottom: '1.25rem' }}>
                  <VideoPlayer
                    src="/assets/videos/video8.mp4"
                    poster="/assets/videos/posters/video8_poster.jpg"
                    title="Enterprise Advisory & Partner Experience"
                    subtitle="H-87, Sector-63, Noida Corporate Office"
                    aspectRatio="16/9"
                  />
                </div>
              </Reveal>

              {/* 1. Noida Headquarters Block */}
              <Reveal direction="up" delay={50}>
                <div className={styles.infoBlock}>
                  <h3 className={styles.infoHeading}>Noida Headquarters</h3>
                  <p className={styles.infoText}>
                    H-87, Sector-63, Noida, Uttar Pradesh — 201301, India
                  </p>
                </div>
              </Reveal>

              {/* 2. Helplines & Inboxes Row */}
              <Reveal direction="up" delay={70}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                  <div className={styles.infoBlock}>
                    <h3 className={styles.infoHeading}>Helplines</h3>
                    <p className={styles.infoText}>
                      <strong>0120-4315451</strong><br />
                      <strong>0120-4315450</strong>
                    </p>
                  </div>
                  <div className={styles.infoBlock}>
                    <h3 className={styles.infoHeading}>Inboxes</h3>
                    <p className={styles.infoText}>
                      <strong>info@tramo.in</strong><br />
                      <strong>support@tramo.in</strong>
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* 3. Interactive Embedded Google Map Card (Covering the bottom-right space) */}
              <Reveal direction="up" delay={90}>
                <div className={styles.sidebarMapCard}>
                  <div className={styles.sidebarMapHeader}>
                    <div className={styles.sidebarMapTitleGroup}>
                      <div className={styles.sidebarMapIcon}>
                        <Building2 style={{ width: 17, height: 17 }} />
                      </div>
                      <div>
                        <h4 className={styles.sidebarMapTitle}>Tramo Technolab Headquarters</h4>
                        <span className={styles.sidebarMapSub}>H-87, Sector-63, Noida</span>
                      </div>
                    </div>
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.sidebarMapBtn}
                      title="Open full interactive location in Google Maps"
                    >
                      <span>Open Maps</span>
                      <ExternalLink style={{ width: 11, height: 11 }} />
                    </a>
                  </div>

                  <div className={styles.sidebarMapIframeWrapper}>
                    <iframe
                      src={GOOGLE_MAPS_EMBED_URL}
                      title="Tramo Technolab Private Limited Office Location"
                      className={styles.sidebarMapIframe}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>

                  <div className={styles.sidebarMapFooter}>
                    <span className={styles.transitBadge}>
                      <Train style={{ width: 13, height: 13, color: 'var(--brand-red)' }} />
                      <span>Noida Electronic City Metro (1.2 km)</span>
                    </span>
                    <span className={styles.coordsText}>
                      28.6284° N, 77.3779° E
                    </span>
                  </div>
                </div>
              </Reveal>

              {/* 4. Customer Principle Quote */}
              <Reveal direction="up" delay={110}>
                <div className={styles.philosophyQuote}>
                  <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--brand-red)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>
                    Our Customer Principle
                  </span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                    "We treat our customers like gods, upholding the cherished tradition of India. With deep respect and belief in this principle, we provide exceptional service, ensuring our partners feel valued, heard, and supported."
                  </p>
                </div>
              </Reveal>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
