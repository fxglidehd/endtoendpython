import { Calendar, Grid, Chart, Wallet, Chevron, Help, Message, Bell } from './Icons.jsx'

const NAV = [
  { label: 'Calendar', icon: Calendar },
  { label: 'Content manager', icon: Grid },
  { label: 'Content performance', icon: Chart },
  { label: 'Payroll', icon: Wallet, chevron: true },
]

export default function Sidebar({ profile, active, onSelect }) {
  const user = profile?.user
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo"><span className="logo-mark">⟋⟋</span>NewsNow</div>
        <div className="brand-sub">Freelancer Tools Portal</div>
      </div>

      <nav className="nav">
        {NAV.map(({ label, icon: Icon, chevron }) => (
          <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => onSelect(label)}>
            <Icon /> <span>{label}</span>
            {chevron && <Chevron size={16} className="nav-chev" />}
          </button>
        ))}
      </nav>

      <div className="side-bottom">
        <a className="side-link"><Help size={18} /> Help</a>
        <a className="side-link"><Message size={18} /> Send feedback</a>
        <a className="side-link"><Bell size={18} /> Notifications
          {profile && <span className="badge">{profile.notifications}</span>}
        </a>
      </div>

      <div className="user">
        {user && <img src={user.avatar} alt="" />}
        <div className="user-text">
          <strong>{user?.name ?? '…'}</strong>
          <span>{user?.email}</span>
        </div>
        <Chevron size={16} />
      </div>
    </aside>
  )
}
