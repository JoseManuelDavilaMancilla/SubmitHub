import { useState } from 'react'

import { past } from '../data/mock.js'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import PageTitle from '../components/PageTitle.jsx'
import styles from './PastTab.module.css'

function PastSubmissionCard({ item }) {
  const [expanded, setExpanded] = useState(false)

  const files = [
    { id: 1, name: 'preprocessing_pipeline.py', size: '3.8 KB' },
    { id: 2, name: 'report_hw1.pdf', size: '1.2 MB' },
  ]

  return (
    <div className={styles.card}>
      <div className={`${styles.row} ${expanded ? styles.rowBorder : ''}`}>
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

        <Button
          variant="outline"
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? 'Hide' : 'View'}
        </Button>
      </div>

      {expanded ? (
        <div className={styles.details}>
          <div className={styles.detailsTitle}>Submitted Files</div>
          <div className={styles.fileList}>
            {files.map((f) => (
              <div key={f.id} className={styles.fileRow}>
                <div className={styles.fileName}>{f.name}</div>
                <div className={styles.fileSize}>{f.size}</div>
              </div>
            ))}
          </div>

          <div className={styles.note}>
            Note: This is mock data. In a real app, files would be downloadable
            or viewable.
          </div>
        </div>
      ) : null}
    </div>
  )
}

function PastTab() {
  return (
    <main className={styles.wrap}>
      <PageTitle>Past Submissions</PageTitle>

      <div className={styles.list}>
        {past.map((item) => (
          <PastSubmissionCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  )
}

export default PastTab
