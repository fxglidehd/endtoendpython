import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import CriticalDates from './components/CriticalDates.jsx'
import PerformanceStats from './components/PerformanceStats.jsx'
import ContentTable from './components/ContentTable.jsx'
import { getProfile } from './api.js'
import { useAsync } from './hooks.js'

export default function App() {
  const { data: profile } = useAsync(getProfile, [])
  const [active, setActive] = useState('Content manager')

  return (
    <div className="layout">
      <Sidebar profile={profile} active={active} onSelect={setActive} />
      <main className="main">
        <Header profile={profile} />
        <section className="panel top-panel">
          <CriticalDates />
          <PerformanceStats />
        </section>
        <ContentTable />
      </main>
    </div>
  )
}
