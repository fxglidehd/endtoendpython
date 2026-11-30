import { useEffect, useState } from 'react'
import { getContent, submitContent } from '../api.js'
import { useAsync } from '../hooks.js'
import { Search, Chevron, Filter, Refresh, Download } from './Icons.jsx'

export default function ContentTable() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')      // debounced search value
  const [reload, setReload] = useState(0)     // bump to refetch
  const { data, loading } = useAsync(() => getContent({ page, search: query }), [page, query, reload])

  // Debounce typing, and jump back to page 1 for a new search.
  useEffect(() => {
    const t = setTimeout(() => { setQuery(search); setPage(1) }, 250)
    return () => clearTimeout(t)
  }, [search])

  const items = data?.items ?? []
  const pages = data?.pages ?? 1

  async function onSubmitNew() {
    const name = window.prompt('Title of your new piece:')
    if (!name?.trim()) return
    await submitContent(name.trim())
    setPage(1)
    setReload((n) => n + 1)
  }

  return (
    <section className="panel content">
      <div className="content-head">
        <h2>Content</h2>
        <div className="actions">
          <label className="search">
            <Search size={18} />
            <input placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
          </label>
          <button className="btn-primary" onClick={onSubmitNew}>Submit new</button>
        </div>
      </div>

      <table className={loading ? 'loading' : ''}>
        <thead>
          <tr><th>Name</th><th>Status</th><th>Submit by</th><th>Publish date</th><th className="num">Views (k)</th></tr>
        </thead>
        <tbody>
          {items.map((r) => (
            <tr key={r.id} className={r.status === 'Published' ? 'published' : ''}>
              <td className="name">{r.name}</td>
              <td><span className={`pill ${r.status.toLowerCase()}`}>{r.status}</span></td>
              <td>{r.submit_by}</td>
              <td>{r.publish_date}</td>
              <td className="num">{r.views_k != null && <span className="views">{r.views_k.toFixed(2)}</span>}</td>
            </tr>
          ))}
          {!loading && items.length === 0 && <tr><td colSpan="5" className="empty">No content found</td></tr>}
        </tbody>
      </table>

      <footer className="table-foot">
        <span className="muted">Showing {items.length} of {data?.total ?? 0}</span>
        <div className="pager">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)} aria-label="Previous"><Chevron dir="left" size={16} /></button>
          <input value={page} aria-label="Page"
                 onChange={(e) => { const n = Number(e.target.value); if (n >= 1 && n <= pages) setPage(n) }} />
          <span>of {pages}</span>
          <button disabled={page >= pages} onClick={() => setPage(page + 1)} aria-label="Next"><Chevron dir="right" size={16} /></button>
        </div>
        <div className="tools">
          <Filter size={18} /><button onClick={() => setReload((n) => n + 1)} aria-label="Refresh"><Refresh size={18} /></button><Download size={18} />
        </div>
      </footer>
    </section>
  )
}
