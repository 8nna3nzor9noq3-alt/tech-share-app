import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Button from '../components/atoms/Button'
import { useAuth } from '../contexts/AuthContext'
import { request } from '../api'

export default function Article() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    setArticle(null)
    setError('')
    request(`/${id}`).then(setArticle).catch((e) => setError(e.message))
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('この記事を削除しますか？')) return
    try {
      await request(`/${id}`, { method: 'DELETE' })
      navigate('/')
    } catch (e) {
      window.alert(`削除に失敗しました: ${e.message}`)
    }
  }

  if (error) return <p role="alert">取得に失敗しました: {error}</p>
  if (!article) return <p>読み込み中…</p>

  const isOwner = user?.name === article.PostedBy

  return (
    <article>
      <h1 className="text-3xl font-bold">{article.title}</h1>
      <p className="mt-2 text-sm text-slate-500">
        {article.PostedBy}・{new Date(article.postDate).toLocaleDateString('ja-JP')}
      </p>
      {isOwner && (
        <div className="mt-3 flex gap-2">
          <Button to={`/editor/${article.id}`}>編集</Button>
          <Button variant="accent" onClick={handleDelete}>削除</Button>
        </div>
      )}
      <div className="prose mt-6 max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.body}</ReactMarkdown>
      </div>
    </article>
  )
}
