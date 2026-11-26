import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import styles from './Legal.module.css';

export default function Privacy() {
  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="Privacy & Data Protection Policy — Tramo Technolab"
        description="Official Privacy and Data Protection Policy of Tramo Technolab Private Limited governing the collection, processing, and safeguarding of customer and merchant information."
      />

      <div className="site-container max-w-4xl mx-auto">
        <Link to="/" className={styles.backLink}>
          <ArrowLeft style={{ width: 13, height: 13 }} /> Back to Home
        </Link>

        <Reveal direction="up" delay={50}>
          <div className={styles.legalCard}>
            <div className={styles.headerTags}>
              <span className="badge badge-neutral">Data Governance</span>
              <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                256-Bit Encryption
              </span>
            </div>

            <h1 className={styles.pageHeadline}>
              Privacy & Data Security Policy
            </h1>

            <div className={styles.contentBody}>
              <p>
                Tramo Technolab Private Limited ("Tramo", "we", "us", or "our") recognizes the critical importance of protecting personal details, financial records, and sensitive biometric data. This Privacy Policy governs the access and use of <strong>tramo.in</strong>, the Tramo mobile applications, and our API infrastructure.
              </p>

              <h3 className={styles.sectionHeading}>1. Information We Collect</h3>
              <p>
                To provide compliant financial services, we collect information including:
              </p>
              <ul className={styles.bulletList}>
                <li><strong>Personal Identifiers:</strong> Name, mobile phone number, email address, postal address, and demographic details.</li>
                <li><strong>Government Identification:</strong> Aadhaar numbers (encrypted and vaulted in accordance with UIDAI regulations), PAN card data, and voter identification.</li>
                <li><strong>Financial & Transaction Data:</strong> Bank account numbers, IFSC codes, transaction amounts, timestamps, and payment receipt metadata.</li>
                <li><strong>Technical Metadata:</strong> Device identifiers, IP addresses, geo-location data, and app telemetry used solely for fraud prevention and risk scoring.</li>
              </ul>

              <h3 className={styles.sectionHeading}>2. How We Use Your Information</h3>
              <p>
                Collected data is utilized strictly for:
              </p>
              <ul className={styles.bulletList}>
                <li>Processing domestic remittances, AePS cash disbursements, and BBPS utility collections.</li>
                <li>Fulfilling statutory KYC requirements under the Prevention of Money Laundering Act (PMLA) and RBI directives.</li>
                <li>Detecting and mitigating unauthorized financial access, fraud, or transaction anomalies.</li>
                <li>Delivering automated SMS transaction confirmations and dispute resolution updates.</li>
              </ul>

              <h3 className={styles.sectionHeading}>3. Information Sharing & Third Parties</h3>
              <p>
                We do not sell or monetize personal customer records. Information is shared strictly with regulated banking partners (Sponsor Banks, NPCI, UIDAI) and authorized law enforcement agencies under statutory court orders or regulatory mandates.
              </p>

              <h3 className={styles.sectionHeading}>4. Data Security & Storage</h3>
              <p>
                All data transmission is encrypted using TLS 1.3 cryptographic protocols with 256-bit encryption. Card and Aadhaar data are handled in compliant tokenized vaults in full compliance with RBI data localization directives.
              </p>

              <h3 className={styles.sectionHeading}>5. Grievance Officer</h3>
              <p>
                In accordance with the Information Technology Act, 2000, the details of the Grievance Officer are:<br />
                <strong>Grievance Officer:</strong> Tramo Technolab Private Limited<br />
                <strong>Address:</strong> H-87, Sector-63, Noida, Uttar Pradesh — 201301<br />
                <strong>Email:</strong> grievance@tramo.in
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
