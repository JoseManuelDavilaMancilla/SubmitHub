import { useState } from 'react'

import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import ActiveTab from './tabs/ActiveTab.jsx'
import PastTab from './tabs/PastTab.jsx'
import GradesTab from './tabs/GradesTab.jsx'
import styles from './App.module.css'

function App() {
  const user = {
    firstName: 'Jose Manuel',
    lastName: 'Davila',
    initials: 'JD',
  }

  const [activeTab, setActiveTab] = useState('active')

  let content = <ActiveTab />
  if (activeTab === 'past') content = <PastTab />
  if (activeTab === 'grades') content = <GradesTab />

  return (
    <div className={styles.app}>
      <Header activeTab={activeTab} onTabChange={setActiveTab} user={user} />
      <div className={styles.main}>
        {content}
      </div>
      <Footer />
    </div>
  )
}

export default App
