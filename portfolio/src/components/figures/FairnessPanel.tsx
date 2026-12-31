import styles from './figures.module.css'

export default function FairnessPanel() {
  return (
    <figure className={styles.figure}>
      <div className={styles.split}>
        <div className={styles.caption}>
          <p className={styles.label}>Held-out 20% of records</p>
          <p className={styles.title}>ROC-AUC ≈ 0.79</p>
          <p>The baseline report measures how often the classifier ranks an approved application above a rejected one.</p>
        </div>
        <div className={styles.caption}>
          <p className={styles.label}>Full sample</p>
          <p className={styles.title}>Decision threshold of 0.7</p>
          <p>The audit counts a predicted approval when the model score reaches 0.7. It compares two rates across groups.</p>
        </div>
      </div>
      <dl className={`${styles.fractions} ${styles.rule}`}>
        <div>
          <dt>Demographic parity</dt>
          <dd>
            <span>Predicted approvals in the group</span>
            <span>All applications in the group</span>
          </dd>
        </div>
        <div>
          <dt>Equal opportunity</dt>
          <dd>
            <span>Correctly predicted approvals in the group</span>
            <span>All approved applications in the group</span>
          </dd>
        </div>
      </dl>
    </figure>
  )
}
