import { useState } from 'react'
import { getCriticalDates } from '../api.js'
import { useAsync } from '../hooks.js'
import { Calendar } from './Icons.jsx'

const TABS = [['deadlines', 'Deadlines'], ['editorial', 'Editorial'], ['newsroom', 'Newsroom']]

export default function CriticalDates() {
  const [tab, setTab] = useState('deadlines')
  const { data } = useAsync(() => getCriticalDates(tab), [tab])

  return (
    <div className="top-col">
      <div className="col-head">
        <h3><Calendar size={18} className="ico-dark" /> Critical dates</h3>
        <a className="link">View calendar →</a>
      </div>
      <div className="card dates-card">
        <div className="tabs">
          {TABS.map(([key, label]) => (
            <button key={key} className={`tab ${tab === key ? 'on' : ''}`} onClick={() => setTab(key)}>{label}</button>
          ))}
        </div>
        <ul className="timeline">
          {(data ?? []).map((d) => (
            <li key={d.title} className={d.urgent ? 'urgent' : ''}>
              <span className="dot" />
              <b>{d.date}</b>{d.note && <b> ({d.note})</b>} <span className="muted">- {d.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
