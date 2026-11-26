import React from 'react';
import styles from './PartnerLogosCarousel.module.css';

const partnerLogos = [
  {
    name: 'AePS',
    src: '/assets/logos/aeps.png',
    alt: 'AePS - Aadhaar Enabled Payment System'
  },
  {
    name: 'Bharat BillPay',
    src: '/assets/logos/bharat-billpay.png',
    alt: 'Bharat BillPay'
  },
  {
    name: 'Airtel Payments Bank',
    src: '/assets/logos/airtel-payments-bank.png',
    alt: 'Airtel Payments Bank'
  },
  {
    name: 'Pine Labs',
    src: '/assets/logos/pine-labs.svg',
    alt: 'Pine Labs'
  },
  {
    name: 'PayU',
    src: '/assets/logos/payu.svg',
    alt: 'PayU'
  }
];

export default function PartnerLogosCarousel() {
  return (
    <section className={styles.carouselWrapper} aria-label="Our Trusted Banking & Infrastructure Partners">
      <div className={styles.track}>
        {/* Set 1 */}
        <div className={styles.logoGroup}>
          {partnerLogos.map((logo, idx) => (
            <div key={`logo-1-${idx}`} className={styles.logoItem}>
              <img
                src={logo.src}
                alt={logo.alt}
                className={styles.logoImage}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Set 2 (Duplicated for seamless continuous loop) */}
        <div className={styles.logoGroup} aria-hidden="true">
          {partnerLogos.map((logo, idx) => (
            <div key={`logo-2-${idx}`} className={styles.logoItem}>
              <img
                src={logo.src}
                alt=""
                className={styles.logoImage}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Set 3 (Ensures wide 4K screens have seamless content coverage before loop reset) */}
        <div className={styles.logoGroup} aria-hidden="true">
          {partnerLogos.map((logo, idx) => (
            <div key={`logo-3-${idx}`} className={styles.logoItem}>
              <img
                src={logo.src}
                alt=""
                className={styles.logoImage}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Set 4 */}
        <div className={styles.logoGroup} aria-hidden="true">
          {partnerLogos.map((logo, idx) => (
            <div key={`logo-4-${idx}`} className={styles.logoItem}>
              <img
                src={logo.src}
                alt=""
                className={styles.logoImage}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
