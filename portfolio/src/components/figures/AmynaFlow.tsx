import styles from './figures.module.css'

export function AmynaPreview() {
  return (
    <svg className={styles.preview} viewBox="0 0 480 220" role="img"
      aria-label="The orchestrator exchanges typed messages with Visit, Claim and Dispute agents. All four use Core tools.">
      <g className={styles.hairline}>
        <path d="M80 81V25H182 M80 139V195H182 M164 110H182" />
        <path d="M400 81V25H292 M400 139V195H292 M360 110H292" className={styles.signal} />
        <path d="M80 195V211H400V195" className={styles.signal} strokeDasharray="4 4" />
      </g>
      <g textAnchor="middle">
        <text x="80" y="117" textLength="152" lengthAdjust="spacingAndGlyphs">Orchestrator</text>
        <text x="400" y="117" className={styles.signal}>Core</text>
      </g>
      <g fill="currentColor">
        {[25, 110, 195].map((y, index) => (
          <g key={y}>
            <circle cx="182" cy={y} r="5" />
            <text x="240" y={y + 7} textAnchor="middle">{['Visit', 'Claim', 'Dispute'][index]}</text>
            <path d={`M292 ${y - 6}l10 6 -10 6z`} className={styles.signal} fill="currentColor" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export default function AmynaFlow() {
  return (
    <figure className={styles.figure}>
      <div className={styles.split}>
        <div className={styles.illustration}><AmynaPreview /></div>
        <div className={styles.caption}>
          <p className={styles.title}>Who can act on a case?</p>
          <p>The orchestrator exchanges typed messages with the Visit, Claim and Dispute agents. All four use scoped tools to reach Core, which stores case state and checks consent before a call.</p>
          <p>For sensitive requests, the call passes to a person. Policy citations point back to the passages retrieved by BM25.</p>
        </div>
      </div>
      <dl className={`${styles.ledger} ${styles.rule}`}>
        <dt>Two workers, one job</dt>
        <dd>Both workers try to update the same queued row. Only the worker that changes its state gets the job back from <code>UPDATE RETURNING</code>.</dd>
        <dt>Five race tests</dt>
        <dd>In each test, two workers start together. The test checks that the handler runs exactly once.</dd>
      </dl>
    </figure>
  )
}
