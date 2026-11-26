import React, { useState } from 'react';
import { tatMatrix } from '../data/faqData';
import { Search, ShieldCheck } from 'lucide-react';
import styles from './TatTable.module.css';

export default function TatTable() {
  const [filter, setFilter] = useState('');

  const filtered = tatMatrix.filter(
    (item) =>
      item.service.toLowerCase().includes(filter.toLowerCase()) ||
      item.normalStatus.toLowerCase().includes(filter.toLowerCase()) ||
      item.tatPending.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className={styles.tatContainer}>
      <div className={styles.tableHeader}>
        <div>
          <div className={styles.slaLabel}>
            OPERATIONAL SLA & SETTLEMENT TIMELINES
          </div>
          <h3 className={styles.headerTitle}>
            Official Resolution Turnaround Times (TAT)
          </h3>
        </div>

        <div className={styles.searchBox}>
          <Search className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Filter SLA by service..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.tatTable}>
          <thead>
            <tr>
              <th className={styles.th}>Service Specification</th>
              <th className={styles.th}>Normal Processing SLA</th>
              <th className={styles.th}>Pending / Exception SLA</th>
              <th className={styles.th}>Escalation & Settlement Path</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, idx) => (
              <tr key={idx} className={styles.tr}>
                <td className={styles.tdService}>{item.service}</td>
                <td className={styles.tdNormal}>{item.normalStatus}</td>
                <td className={styles.tdPending}>{item.tatPending}</td>
                <td className={styles.tdResolution}>{item.resolutionPath}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.tableFooter}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <ShieldCheck style={{ width: 14, height: 14, color: 'var(--accent-emerald)' }} />
          Governed under NPCI & RBI Transaction TAT Directives
        </span>
        <span>Corporate Desk: 0120-4315451 • support@tramo.in</span>
      </div>
    </div>
  );
}
