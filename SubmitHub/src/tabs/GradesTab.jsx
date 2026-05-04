import { grades } from '../data/mock.js'
import Badge from '../components/Badge.jsx'
import PageTitle from '../components/PageTitle.jsx'
import styles from './GradesTab.module.css'

function GradesTab() {
  return (
    <main className={styles.wrap}>
      <PageTitle>Grades</PageTitle>

      <div className={styles.tableCard}>
        <div className={styles.headerRow}>
          <div>Assignment</div>
          <div>Submitted</div>
          <div>Grade</div>
          <div>Status</div>
        </div>

        {grades.map((row, idx) => (
          <div
            key={row.id}
            className={`${styles.bodyRow} ${
              idx === grades.length - 1 ? styles.lastRow : ''
            }`}
          >
            <div className={styles.assignment}>{row.title}</div>
            <div className={styles.submitted}>{row.submitted}</div>
            <div className={styles.grade}>{row.grade}</div>
            <div>
              <Badge status={row.status} />
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default GradesTab
