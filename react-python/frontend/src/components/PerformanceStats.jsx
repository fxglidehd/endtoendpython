import { getPerformance } from '../api.js'
import { useAsync } from '../hooks.js'
import { Trend } from './Icons.jsx'

// Circular progress ring drawn with two SVG circles (stroke-dasharray trick).
function Ring({ value, label }) {
  const r = 38, c = 2 * Math.PI * r
  return (
    <div className="ring">
      <svg width="88" height="88" viewBox="0 0 88 88">
        <circle cx="44" cy="44" r={r} className="ring-bg" />
        <circle cx="44" cy="44" r={r} className="ring-fg" strokeDasharray={c}
                strokeDashoffset={c * (1 - value / 100)} transform="rotate(-90 44 44)" />
        <text x="44" y="50" textAnchor="middle" className="ring-text">{value}%</text>
      </svg>
      <span>{label}</span>
    </div>
  )
}

export default function PerformanceStats() {
  const { data } = useAsync(getPerformance, [])
  return (
    <div className="top-col">
      <div className="col-head"><h3><Trend size={18} className="ico-dark" /> Performance stats</h3></div>
      <div className="card rings">
        {(data ?? []).map((s) => <Ring key={s.label} {...s} />)}
      </div>
    </div>
  )
}
