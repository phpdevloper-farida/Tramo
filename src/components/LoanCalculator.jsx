import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './LoanCalculator.module.css';

export default function LoanCalculator() {
  const [loanType, setLoanType] = useState('personal');
  const [amount, setAmount] = useState(25000);
  const [tenor, setTenor] = useState(6);
  const [rate, setRate] = useState(18);

  const loanTypes = {
    personal: {
      name: "Personal Micro-Credit",
      minAmount: 5000,
      maxAmount: 50000,
      minTenor: 3,
      maxTenor: 12,
      annualRate: 18,
      defaultAmount: 25000,
      defaultTenor: 6,
      borrower: "Migrant & daily-wage workforce",
      purpose: "Remittance support, medical emergencies, household expenses"
    },
    family: {
      name: "Family Needs Credit",
      minAmount: 10000,
      maxAmount: 75000,
      minTenor: 6,
      maxTenor: 18,
      annualRate: 16,
      defaultAmount: 40000,
      defaultTenor: 12,
      borrower: "Migrants & working parents",
      purpose: "School fees, seasonal festival travel, home maintenance"
    },
    merchant: {
      name: "Merchant Working Capital",
      minAmount: 25000,
      maxAmount: 300000,
      minTenor: 6,
      maxTenor: 24,
      annualRate: 15,
      defaultAmount: 100000,
      defaultTenor: 12,
      borrower: "Kirana stores, pharmacies, distributors",
      purpose: "Float liquidity, inventory procurement, terminal expansion"
    },
    durable: {
      name: "Consumer Durable Finance",
      minAmount: 5000,
      maxAmount: 100000,
      minTenor: 3,
      maxTenor: 18,
      annualRate: 16,
      defaultAmount: 30000,
      defaultTenor: 9,
      borrower: "White-collar & aspirational earners",
      purpose: "Smartphones, home appliances, two-wheeler finance"
    }
  };

  const handleTypeChange = (key) => {
    setLoanType(key);
    setAmount(loanTypes[key].defaultAmount);
    setTenor(loanTypes[key].defaultTenor);
    setRate(loanTypes[key].annualRate);
  };

  const currentConfig = loanTypes[loanType];
  const monthlyRate = rate / 12 / 100;
  const emi = monthlyRate > 0
    ? Math.round(
        (amount * monthlyRate * Math.pow(1 + monthlyRate, tenor)) /
          (Math.pow(1 + monthlyRate, tenor) - 1)
      )
    : Math.round(amount / tenor);
  const totalRepayable = emi * tenor;
  const totalInterest = Math.max(0, totalRepayable - amount);

  return (
    <div className={styles.calcContainer}>
      <div className={styles.calcGrid}>
        
        {/* Left Controls */}
        <div className={styles.formSide}>
          <div>
            <div className={styles.headerRow}>
              <span className="badge badge-red">Credit for Bharat</span>
              <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                Institutional Co-Lending Simulator
              </span>
            </div>

            <h3 className={styles.calcHeading}>
              Last-Mile Credit & EMI Assessment
            </h3>
            <p className={styles.calcDesc}>
              Simulate loan deployment models across Tramo's active base of 81 Lakh transacting customers with built-in doorstep collection.
            </p>

            {/* Product Tabs */}
            <div className={styles.productTabRow}>
              {Object.entries(loanTypes).map(([k, v]) => (
                <button
                  key={k}
                  onClick={() => handleTypeChange(k)}
                  className={`${styles.tabButton} ${loanType === k ? styles.tabButtonActive : ''}`}
                >
                  {v.name}
                </button>
              ))}
            </div>

            {/* Principal Slider */}
            <div className={styles.controlBlock}>
              <div className={styles.controlHeader}>
                <span className={styles.controlLabel}>Loan Principal</span>
                <span className={styles.controlValue}>₹{amount.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min={currentConfig.minAmount}
                max={currentConfig.maxAmount}
                step={currentConfig.maxAmount > 50000 ? 5000 : 1000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className={styles.rangeInput}
              />
              <div className={styles.rangeMeta}>
                <span>Min: ₹{currentConfig.minAmount.toLocaleString('en-IN')}</span>
                <span>Max: ₹{currentConfig.maxAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Tenor Slider */}
            <div className={styles.controlBlock}>
              <div className={styles.controlHeader}>
                <span className={styles.controlLabel}>Repayment Tenor</span>
                <span className={styles.controlValue}>{tenor} Months</span>
              </div>
              <input
                type="range"
                min={currentConfig.minTenor}
                max={currentConfig.maxTenor}
                step={1}
                value={tenor}
                onChange={(e) => setTenor(Number(e.target.value))}
                className={styles.rangeInput}
              />
              <div className={styles.rangeMeta}>
                <span>Min: {currentConfig.minTenor} Mo</span>
                <span>Max: {currentConfig.maxTenor} Mo</span>
              </div>
            </div>

            {/* Interest Rate Slider */}
            <div className={styles.controlBlock}>
              <div className={styles.controlHeader}>
                <span className={styles.controlLabel}>Interest Rate (Per Annum)</span>
                <span className={styles.controlValue}>{rate}% p.a.</span>
              </div>
              <input
                type="range"
                min={8}
                max={36}
                step={0.5}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className={styles.rangeInput}
              />
              <div className={styles.rangeMeta}>
                <span>Min: 8% p.a.</span>
                <span>Max: 36% p.a.</span>
              </div>
            </div>

            <div className={styles.paramBox}>
              <div><strong className={styles.paramLabel}>Target Segment:</strong> <span className={styles.paramValue}>{currentConfig.borrower}</span></div>
              <div><strong className={styles.paramLabel}>Core Use Case:</strong> <span className={styles.paramValue}>{currentConfig.purpose}</span></div>
            </div>
          </div>
        </div>

        {/* Right Output Ledger */}
        <div className={styles.outputLedger}>
          <div>
            <span className={styles.outputHeader}>Estimated Monthly Installment (EMI)</span>
            <div className={styles.emiNumber}>
              ₹{emi.toLocaleString('en-IN')} <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)' }}>/ month</span>
            </div>

            <div className={styles.breakdownTable}>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownKey}>Principal Disbursed:</span>
                <span className={styles.breakdownVal}>₹{amount.toLocaleString('en-IN')}</span>
              </div>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownKey}>Interest Rate:</span>
                <span className={styles.breakdownVal}>{rate}% p.a.</span>
              </div>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownKey}>Total Interest Accrual:</span>
                <span className={styles.breakdownVal}>₹{totalInterest.toLocaleString('en-IN')}</span>
              </div>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownKey}>Total Repayable:</span>
                <span className={styles.breakdownVal}>₹{totalRepayable.toLocaleString('en-IN')}</span>
              </div>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownKey}>Origination Channel:</span>
                <span className={styles.breakdownVal} style={{ color: 'var(--accent-emerald)' }}>1L+ Merchant Points</span>
              </div>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownKey}>Collection Method:</span>
                <span className={styles.breakdownVal}>Assisted Doorstep Cash / BBPS</span>
              </div>
            </div>
          </div>

          <div className={styles.ledgerActions}>
            <Link
              to="/contact"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <span>Partner as Capital Provider</span>
              <ArrowRight style={{ width: 16, height: 16 }} />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
