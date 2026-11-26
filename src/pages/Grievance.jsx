import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import styles from './Legal.module.css';

export default function Grievance() {
  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="Grievance Redressal Policy & Escalation Matrix — Tramo Technolab"
        description="Official Grievance Redressal Mechanism and Escalation Matrix of Tramo Technolab Private Limited for transparent customer and retailer dispute resolution."
      />

      <div className="site-container max-w-4xl mx-auto">
        <Link to="/" className={styles.backLink}>
          <ArrowLeft style={{ width: 13, height: 13 }} /> Back to Home
        </Link>

        <Reveal direction="up" delay={50}>
          <div className={styles.legalCard}>
            <div className={styles.headerTags}>
              <span className="badge badge-neutral">Customer Protection</span>
              <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                Escalation Matrix
              </span>
            </div>

            <h1 className={styles.pageHeadline}>
              Grievance Redressal Policy
            </h1>

            <div className={styles.contentBody}>
              <p>
                Tramo Technolab Private Limited is committed to providing a seamless, transparent, and prompt experience to all users, merchants, and enterprise partners. In the event that users encounter issues, transaction disputes, or grievances related to our platform, we have established a formal multi-tier Grievance Redressal Mechanism.
              </p>

              <h3 className={styles.sectionHeading}>Multi-Tier Escalation Matrix</h3>

              {/* Level 1 */}
              <div className={styles.levelCard}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-main)' }}>
                    LEVEL 1 — CUSTOMER HELPDESK
                  </span>
                  <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                    First Contact Resolution
                  </span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Users can report transaction concerns or service disruptions to our dedicated customer support team:
                </p>
                <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <div>• Helpline: <strong>0120-4315451, 0120-4315450</strong> (Mon–Sat, 9:30 AM – 6:30 PM)</div>
                  <div>• Support Email: <strong>support@tramo.in</strong> / <strong>info@tramo.in</strong></div>
                  <div>• Resolution TAT: Initial acknowledgement within 24 hours; resolution within standard service TATs (T+2 working days).</div>
                </div>
              </div>

              {/* Level 2 */}
              <div className={styles.levelCard}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--brand-red)' }}>
                    LEVEL 2 — GRIEVANCE OFFICER
                  </span>
                  <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                    Escalated Disputes
                  </span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  If the grievance is not resolved satisfactorily at Level 1 within 7 business days, the user may escalate the matter in writing to our designated Grievance Officer:
                </p>
                <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <div>• <strong>Grievance Officer:</strong> Tramo Technolab Private Limited</div>
                  <div>• <strong>Address:</strong> H-87, Sector-63, Noida, Uttar Pradesh — 201301, India</div>
                  <div>• <strong>Escalation Email:</strong> grievance@tramo.in / support@tramo.in</div>
                  <div>• <strong>Resolution TAT:</strong> Comprehensive investigation and final response within 15 business days.</div>
                </div>
              </div>

              {/* Level 3 */}
              <div className={styles.levelCard}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-emerald)' }}>
                    LEVEL 3 — REGULATORY OMBUDSMAN
                  </span>
                  <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                    External Recourse
                  </span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  If the dispute remains unaddressed after 30 days, users have the right to approach the Reserve Bank of India (RBI) Integrated Ombudsman Scheme or the respective sponsor bank's grievance portal.
                </p>
              </div>

              <h3 className={styles.sectionHeading}>Information Required When Reporting</h3>
              <p>
                To expedite the investigation of any grievance, users must provide:
              </p>
              <ul className={styles.bulletList}>
                <li>Registered Mobile Number & Retailer ID / Customer Name</li>
                <li>Transaction Reference ID & Date of Transaction</li>
                <li>Bank Name, Account Number, and remitted amount</li>
                <li>Clear description of the discrepancy along with any transaction receipt</li>
              </ul>
            </div>
          </div>
        </Reveal>

      </div>
    </div>
  );
}
