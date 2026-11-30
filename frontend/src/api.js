// Thin fetch wrapper around the mock Flask API (proxied by Vite at /api).
async function request(path, options) {
  const res = await fetch(`/api${path}`, options)
  if (!res.ok) throw new Error(`API ${res.status}`)
  return res.json()
}

export const getProfile = () => request('/profile')
export const getPerformance = () => request('/performance')
export const getCriticalDates = (tab) => request(`/critical-dates?tab=${tab}`)
export const getContent = ({ page, search }) =>
  request(`/content?page=${page}&per_page=12&search=${encodeURIComponent(search)}`)
export const submitContent = (name) =>
  request('/content', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  })
