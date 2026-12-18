import { useEffect, useState } from 'react'
import ArticleGrid from '../components/organism/ArticleGrid'
import { useAuth } from '../contexts/AuthContext'
import { request } from '../api'

export default function MyPage() {
  const { user } = useAuth()
  const [articles, setArticles] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    request()
      .then((data) => setArticles(data.filter((a) => a.author === user.name)))
      .catch((e) => setError(e.message))
  }, [user.name])

  return (
    <>
      <h1 className="text-2xl font-bold">マイページ</h1>
      <dl className="mt-4 space-y-2">
        <dt className="font-bold">名前</dt>
        <dd>{user.name}</dd>
        <dt className="font-bold">メールアドレス</dt>
        <dd>{user.email}</dd>
      </dl>
      <h2 className="mt-8 mb-4 text-xl font-bold">投稿した記事</h2>
      {error ? <p role="alert">取得に失敗しました: {error}</p>
        : !articles ? <p>読み込み中…</p>
        : <ArticleGrid articles={articles} />}
    </>
  )
}
