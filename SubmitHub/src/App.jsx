import { useState } from 'react'

import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import ActiveTab from './tabs/ActiveTab.jsx'
import styles from './App.module.css'

function App() {
  const user = {
    firstName: 'Jose Manuel',
    lastName: 'Davila',
    initials: 'JD',
  }

  const [activeTab, setActiveTab] = useState('active')

  return (
    <div className={styles.app}>
      <Header activeTab={activeTab} onTabChange={setActiveTab} user={user} />
      <div className={styles.main}>
        <ActiveTab />
      </div>
      <Footer />
    </div>
  )
}

export default App
