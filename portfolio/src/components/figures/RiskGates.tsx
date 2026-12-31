import styles from './figures.module.css'

export function RiskPreview() {
  return (
    <svg className={styles.preview} viewBox="0 0 480 220" role="img"
      aria-label="A proposed buy order passes through liquidity and exposure checks before sizing. A failed check rejects the order.">
      <g className={styles.hairline}>
        <path d="M15 94H456M448 86l8 8 -8 8" />
        <path d="M149 94V168H270V94 M209 168V181" className={styles.signal} />
        <path d="M145 60v68 M153 60v68 M266 60v68 M274 60v68 M384 60v68" strokeWidth="3" />
      </g>
      <g textAnchor="middle" fontSize="23">
        <text x="45" y="67">Buy</text>
        <text x="149" y="39">Liquidity</text>
        <text x="270" y="39">Exposure</text>
        <text x="384" y="39">Sizing</text>
        <text x="209" y="206" className={styles.signal}>Reject</text>
      </g>
      <g fill="currentColor">
        {[65, 207, 328, 424].map(x => (
          <path key={x} d={`M${x} 87l11 7 -11 7z`} />
        ))}
        <path d="M142 139l7 11 7 -11z M263 139l7 11 7 -11z" fill="currentColor" className={styles.signal} />
        <circle cx="15" cy="94" r="6" />
      </g>
    </svg>
  )
}

export default function RiskGates() {
  return (
    <figure className={styles.figure}>
      <div className={styles.split}>
        <div className={styles.illustration}><RiskPreview /></div>
        <div className={styles.caption}>
          <p className={styles.title}>A proposed purchase</p>
          <p>Claude reads market data from MCP tools and proposes a decision. Python checks the liquidity floor and position limits, then sizes an eligible order using volatility.</p>
          <p>The default dry run simulates the order. A stop-loss forces an exit decision even if the model recommends holding.</p>
        </div>
      </div>
      <p className={`${styles.note} ${styles.rule}`}>
        The optional weekly sentiment pipeline scores headlines with ModernBERT to select a watchlist before the decision cycle.
      </p>
    </figure>
  )
}
