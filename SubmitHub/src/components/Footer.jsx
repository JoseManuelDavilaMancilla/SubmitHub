import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.col}>
          <div className={styles.heading}>Teaching Assistant Emails</div>
          <div className={styles.body}>
            ta1@tsinghua.edu.cn
            <br />
            ta2@tsinghua.edu.cn
            <br />
            ta3@tsinghua.edu.cn
          </div>
        </div>

        <div className={styles.col}>
          <div className={styles.heading}>Professor Contact</div>
          <div className={styles.body}>
            prof.nlp@tsinghua.edu.cn
            <br />
            Office Hours: Mon-Fri, 2-4 PM
          </div>
        </div>

        <div className={styles.col}>
          <div className={styles.heading}>Course Discord/Forum</div>
          <div className={styles.body}>
            <a className={styles.link} href="#">
              Join NLP 2026 Discord
            </a>
            <br />
            Forum: forum.tsinghua.edu/nlp
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
