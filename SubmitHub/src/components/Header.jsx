import Avatar from './Avatar.jsx'
import Button from './Button.jsx'
import styles from './Header.module.css'

function Header({ activeTab = 'active', onTabChange, user }) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logoMark} aria-hidden="true">
          S
        </div>
        <div className={styles.brand}>SubmitHub</div>
      </div>

      <nav className={styles.tabs} aria-label="Primary">
        <button
          type="button"
          className={`${styles.tab} ${
            activeTab === 'active' ? styles.tabActive : ''
          }`}
          onClick={() => onTabChange?.('active')}
        >
          Active Assignments
        </button>
        <button
          type="button"
          className={`${styles.tab} ${
            activeTab === 'past' ? styles.tabActive : ''
          }`}
          onClick={() => onTabChange?.('past')}
        >
          Past Submissions
        </button>
        <button
          type="button"
          className={`${styles.tab} ${
            activeTab === 'grades' ? styles.tabActive : ''
          }`}
          onClick={() => onTabChange?.('grades')}
        >
          Grades
        </button>
      </nav>

      <div className={styles.right}>
        <Avatar initials={user?.initials ?? 'JD'} />
        <Button variant="primary">Logout</Button>
      </div>
    </header>
  )
}

export default Header
