import { useMemo, useState } from 'react'

export default function useSearch(articles) {
  const [searchQuery, setSearchQuery] = useState('')

  // articles か searchQuery が変わったときだけ再計算する
  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return articles
    return articles.filter((a) =>
      [a.title, a.content].some((text) => (text ?? '').toLowerCase().includes(q)),
    )
  }, [articles, searchQuery])

  return { searchQuery, setSearchQuery, filteredArticles }
}
