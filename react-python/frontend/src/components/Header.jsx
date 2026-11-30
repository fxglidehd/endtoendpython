import { Cloud } from './Icons.jsx'

export default function Header({ profile }) {
  const now = profile ? new Date(profile.now) : null
  const day = now?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
  const time = now?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
  return (
    <header className="header">
      <div>
        <h1>Content manager</h1>
        <p className="muted">{profile?.company}</p>
      </div>
      <div className="header-right">
        <div className="muted right">{day}<br />{time && `${time} PT`}</div>
        <span className="weather"><Cloud size={22} /></span>
      </div>
    </header>
  )
}
