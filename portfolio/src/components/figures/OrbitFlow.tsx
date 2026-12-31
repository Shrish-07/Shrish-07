import styles from './figures.module.css'

const estimates = [
  ['Mayoral, two-party', '0.0001', '0.1658'],
  ['Mayoral, all candidates', '0.0047', '0.1626'],
  ['Presidential, two-party', '0.0001', '0.9536'],
]

export function OrbitPreview() {
  return (
    <svg className={styles.preview} viewBox="0 0 480 220" role="img"
      aria-label="ORBIT sample funnel. 845,607 raw records, 566,956 sales after filtering, 520,365 with complete controls.">
      <g fill="none" stroke="currentColor" strokeWidth="1.3">
        {Array.from({ length: 33 }, (_, i) => {
          const offset = i - 16
          return (
            <path key={i} d={`M55 ${83 + offset * 4.2} C140 ${83 + offset * 4.2} 155 ${83 + offset * 2.82} 240 ${83 + offset * 2.82} S340 ${83 + offset * 2.58} 425 ${83 + offset * 2.58}`}
              className={Math.abs(offset) > 10 ? styles.muted : styles.signal} />
          )
        })}
        <path d="M55 8V158 M240 29V158 M425 33V158" strokeWidth="2.5" />
      </g>
      <g textAnchor="middle" fontSize="24">
        <text x="55" y="185">845,607</text>
        <text x="240" y="185">566,956</text>
        <text x="425" y="185" className={styles.signal}>520,365</text>
      </g>
      <g textAnchor="middle" fontSize="21" className={styles.muted}>
        <text x="55" y="211">Raw</text>
        <text x="240" y="211">Filtered</text>
        <text x="425" y="211">Complete</text>
      </g>
    </svg>
  )
}

export default function OrbitFlow() {
  return (
    <figure className={styles.figure}>
      <div className={styles.split}>
        <div className={styles.illustration}><OrbitPreview /></div>
        <div className={styles.caption}>
          <p className={styles.title}>The analysis sample</p>
          <p>We removed duplicate records and sales at or below $10,000. The main sample includes sales with complete data for the regression controls.</p>
        </div>
      </div>
      <div className={styles.rule}>
        <table className={styles.table}>
          <caption className={styles.title}>How the p-values changed</caption>
          <thead>
            <tr>
              <th scope="col">Vote share</th>
              <th scope="col">District effects</th>
              <th scope="col">District and year effects</th>
            </tr>
          </thead>
          <tbody>
            {estimates.map(([measure, district, year]) => (
              <tr key={measure}>
                <th scope="row">{measure}</th>
                <td className={styles.significant}>{district}</td>
                <td>{year}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.note}>
          Wild-cluster bootstrap p-values from models 4 and 6 in the committed robustness results.
          Model 4 uses 520,365 sales. Model 6 also controls for unit counts, reducing its sample to 355,480 sales.
        </p>
      </div>
    </figure>
  )
}
