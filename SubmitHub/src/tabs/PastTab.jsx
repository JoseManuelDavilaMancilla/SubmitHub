import { past } from '../data/mock.js'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import PageTitle from '../components/PageTitle.jsx'
import styles from './PastTab.module.css'

function PastTab() {
  return (
    <main className={styles.wrap}>
      <PageTitle>Past Submissions</PageTitle>

      <div className={styles.list}>
        {past.map((item) => (
          <div key={item.id} className={styles.card}>
            <div className={styles.titleWrap}>
              <div className={styles.title}>{item.title}</div>
              <div className={styles.meta}>
                Submitted {item.submitted} · {item.fileCount} files
              </div>
            </div>

            <Badge status="submitted" />

            {item.grade ? (
              <div className={styles.gradeChip}>{item.grade}</div>
            ) : (
              <div />
            )}

            <Button variant="outline">View</Button>
          </div>
        ))}
      </div>
    </main>
  )
}

export default PastTab
