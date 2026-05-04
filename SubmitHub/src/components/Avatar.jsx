import styles from './Avatar.module.css'

function Avatar({ initials = 'JD' }) {
  return (
    <div className={styles.avatar} aria-label="User avatar">
      {initials}
    </div>
  )
}

export default Avatar
