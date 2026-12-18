const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/articles'
console.log('API先:', BASE)

export async function request(path = '', options) {
  const res = await fetch(BASE + path, options)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}