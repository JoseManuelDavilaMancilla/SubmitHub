import styles from './Badge.module.css'

const STATUS = {
  submitted: {
    label: 'Submitted',
    className: styles.submitted,
  },
  graded: {
    label: 'Graded',
    className: styles.submitted,
  },
  pending: {
    label: 'Pending',
    className: styles.pending,
  },
}

function Badge({ status = 'pending' }) {
  const config = STATUS[status] ?? STATUS.pending

  return (
    <span className={`${styles.badge} ${config.className}`}>
      <span className={styles.dot} aria-hidden="true" />
      {config.label}
    </span>
  )
}

export default Badge
