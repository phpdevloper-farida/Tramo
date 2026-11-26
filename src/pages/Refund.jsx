import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import styles from './Legal.module.css';

export default function Refund() {
  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="Refund & Dispute Policy — Tramo Technolab"
        description="Official Refund, Failed Transaction Settlement, and Dispute Resolution Policy of Tramo Technolab Private Limited."
      />

      <div className="site-container max-w-4xl mx-auto">
        <Link to="/" className={styles.backLink}>
          <ArrowLeft style={{ width: 13, height: 13 }} /> Back to Home
        </Link>

        <Reveal direction="up" delay={50}>
          <div className={styles.legalCard}>
            <div className={styles.headerTags}>
              <span className="badge badge-neutral">Settlement Guidelines</span>
              <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                Failed Transactions
              </span>
            </div>

            <h1 className={styles.pageHeadline}>
              Refund & Failed Transaction Policy
            </h1>

            <div className={styles.contentBody}>
              <p>
                Tramo Technolab Private Limited maintains an industry-leading transaction success ratio exceeding 99%. However, in instances where technical switch timeouts, bank server latency, or network interruptions occur, this Refund Policy outlines the eligibility, procedure, and timelines for financial reconciliation.
              </p>

              <h3 className={styles.sectionHeading}>1. Refund Eligibility & Circumstances</h3>
              <ul className={styles.bulletList}>
                <li>
                  <strong>Failed Transactions with Debit:</strong> In cases where funds were deducted from the remitter's or merchant's wallet/account but the beneficiary did not receive the credit, the transaction will undergo automated reconciliation and be credited back to the source.
                </li>
                <li>
                  <strong>Unauthorized Transactions:</strong> If a user suspects unauthorized transactions on their terminal or account, they must report the incident to Tramo Customer Support within <strong>three (3) days</strong> of the transaction date for immediate security review.
                </li>
                <li>
                  <strong>Service Disruptions:</strong> In the event of confirmed upstream bank server outages that result in transaction drop-offs, refunds are processed systematically upon receiving settlement confirmation from the sponsor bank.
                </li>
              </ul>

              <h3 className={styles.sectionHeading}>2. Official Turnaround Times (TAT) for Resolution</h3>
              <div className={styles.tatCardsGrid}>
                <div className={styles.tatItem}>
                  <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', display: 'block', marginBottom: 2 }}>
                    DMT & AePS Pending
                  </span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', fontFamily: 'var(--font-mono)' }}>
                    T + 2 Working Days
                  </span>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>Maximum 3 days for NPCI switch clearing.</p>
                </div>

                <div className={styles.tatItem}>
                  <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', display: 'block', marginBottom: 2 }}>
                    Mobile & DTH Recharge
                  </span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', fontFamily: 'var(--font-mono)' }}>
                    2 Hours Max
                  </span>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>Direct operator reconciliation.</p>
                </div>

                <div className={styles.tatItem}>
                  <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', display: 'block', marginBottom: 2 }}>
                    Disputed Claims Window
                  </span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', fontFamily: 'var(--font-mono)' }}>
                    Up to 45 Days
                  </span>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>For inter-bank chargeback investigations.</p>
                </div>
              </div>

              <h3 className={styles.sectionHeading}>3. How to Initiate a Refund Claim</h3>
              <p>
                To report a failed or disputed transaction:
              </p>
              <ol style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: 4 }}>
                <li>Approach the originating Tramo Retail Outlet with your transaction slip or SMS confirmation.</li>
                <li>Call Tramo Central Helpline at <strong>0120-4315451, 0120-4315450</strong> from your registered mobile number.</li>
                <li>Email <strong>support@tramo.in</strong> with the Transaction Reference Number, Date, Amount, and Bank Name.</li>
              </ol>

              <h3 className={styles.sectionHeading}>4. Incorrect Beneficiary Details Disclaimer</h3>
              <p className={styles.noticeBox}>
                <strong>Important Note:</strong> Domestic Money Transfer (DMT) transactions are processed electronically based solely on the account number and IFSC code provided by the remitter. Tramo and its partner banks cannot be held liable for funds successfully credited to an erroneous account due to incorrect digits provided by the remitter. Remitters must verify all recipient details before confirming the transaction.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
