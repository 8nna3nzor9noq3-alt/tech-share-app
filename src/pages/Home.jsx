import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import ArticleGrid from '../components/organism/ArticleGrid'
import useSearch from '../hooks/useSearch'
import { request } from '../api'

export default function Home() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [, setParams] = useSearchParams()
  const { searchQuery, setSearchQuery, filteredArticles } = useSearch(articles)

  useEffect(() => {
    request()
      .then(setArticles)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const handleSearch = (e) => {
    setSearchQuery(e.target.value)
    setParams({}, { replace: true }) // 検索したら1ページ目に戻す
  }

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">記事一覧</h1>
        <input
          type="search"
          aria-label="記事を検索"
          placeholder="タイトル・本文を検索"
          value={searchQuery}
          onChange={handleSearch}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 sm:max-w-xs"
        />
      </div>
      {error ? (
        <p role="alert">取得に失敗しました: {error}</p>
      ) : loading ? (
        <p>読み込み中…</p>
      ) : (
        <ArticleGrid articles={filteredArticles} emptyMessage="記事が見つかりません" />
      )}
    </>
  )
}
