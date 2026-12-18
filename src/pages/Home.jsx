import { useEffect, useState } from 'react'
import ArticleGrid from '../components/organism/ArticleGrid'
import { request } from '../api'

export default function Home() {
  const [articles, setArticles] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    request().then(setArticles).catch((e) => setError(e.message))
  }, [])

  if (error) return <p role="alert">取得に失敗しました: {error}</p>
  if (!articles) return <p>読み込み中…</p>
  return <ArticleGrid articles={articles} />
}
