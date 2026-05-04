import { assignments } from '../data/mock.js'
import AssignmentCard from '../components/AssignmentCard.jsx'
import PageTitle from '../components/PageTitle.jsx'
import styles from './ActiveTab.module.css'

function ActiveTab() {
  return (
    <main className={styles.wrap}>
      <PageTitle>Active Assignments</PageTitle>
      <div className={styles.list}>
        {assignments.map((a) => (
          <AssignmentCard key={a.id} assignment={a} />
        ))}
      </div>
    </main>
  )
}

export default ActiveTab
