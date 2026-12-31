'use client'

import { useState } from 'react'
import styles from './figures.module.css'

const inputs = ['order', 'claim', 'order', 'appeal', 'order', 'claim']

function tokenize(text: string) {
  return text.toLowerCase().split(/\s+/)
}

function traceRun(enabled: boolean) {
  const cache = new Map<string, string[]>()
  return inputs.map((text) => {
    const cached = cache.get(text)
    const tokens = cached ?? tokenize(text)
    if (enabled) {
      cache.delete(text)
      cache.set(text, tokens)
      if (cache.size > 2) {
        const oldest = cache.keys().next().value
        if (oldest !== undefined) cache.delete(oldest)
      }
    }
    return { text, hit: cached !== undefined }
  })
}

export function CachePreview() {
  return (
    <svg className={styles.preview} viewBox="0 0 480 220" role="img"
      aria-label="An illustrative cache trace. Repeated inputs can reuse a prior tokenization.">
      <g className={styles.hairline}>
        <path d="M42 108H438" />
        <path d="M42 108C42 12 200 12 200 108 M200 108C200 12 359 12 359 108" className={styles.signal} />
        <path d="M121 108C121 202 438 202 438 108" strokeDasharray="5 4" />
      </g>
      <g textAnchor="middle" fontSize="22">
        {inputs.map((text, i) => (
          <g key={i} transform={`translate(${42 + i * 79.2} 108)`}>
            <circle r="6" fill="currentColor" />
            <text y={i === 1 || i === 5 ? -18 : 32}>{text}</text>
          </g>
        ))}
        <text x="240" y="207" className={styles.muted}>Repeated inputs</text>
      </g>
    </svg>
  )
}

export default function CacheBench() {
  const [enabled, setEnabled] = useState(true)
  const trace = traceRun(enabled)
  const hits = trace.filter(row => row.hit).length

  return (
    <figure className={styles.figure}>
      <div className={styles.caption}>
        <p className={styles.title}>Which inputs can reuse tokens?</p>
        <p>Try a two-entry cache on six sample inputs. Each run starts empty. A new entry displaces the least recently used one when the cache is full.</p>
      </div>
      <div className={styles.controls} role="group" aria-label="Tokenization mode">
        <button type="button" className={styles.control} aria-pressed={!enabled} onClick={() => setEnabled(false)}>Without cache</button>
        <button type="button" className={styles.control} aria-pressed={enabled} onClick={() => setEnabled(true)}>With cache</button>
      </div>
      <ol className={styles.trace} aria-label="Input order and tokenization results">
        {trace.map(({ text, hit }, index) => (
          <li key={index}>
            {text}
            <span className={hit ? styles.hit : undefined}>{hit ? 'Reuse' : 'Tokenize'}</span>
          </li>
        ))}
      </ol>
      <p className={styles.note} role="status" style={{ marginTop: '0.8rem' }}>
        {trace.length - hits} tokenizations and {hits} cache {hits === 1 ? 'hit' : 'hits'}.
        {enabled && ' Reusing order keeps it in the cache when appeal displaces claim.'}
      </p>
      <div className={styles.rule}>
        <p className={styles.title}>Local benchmark in PR #6703</p>
        <dl className={styles.benchmark}>
          <div><dt>Uncached</dt><i aria-hidden="true" /><dd>0.22 s</dd></div>
          <div><dt>Cached</dt><i aria-hidden="true" className={styles.cached} style={{ width: `${100 * 0.003 / 0.22}%` }} /><dd>0.003 s</dd></div>
        </dl>
        <p className={styles.note}>These rounded times come from the pull request’s repeated-input workload with a 4,096-entry cache.</p>
      </div>
    </figure>
  )
}
