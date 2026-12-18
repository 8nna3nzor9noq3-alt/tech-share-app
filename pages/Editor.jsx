import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import Button from '../components/atoms/Button'
import FormField from '../components/molecules/FormField'
import MarkdownView from '../components/molecules/MarkdownView'
import { useAuth } from '../contexts/AuthContext'
import { request } from '../api'

export default function Editor() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const { user } = useAuth()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [author, setAuthor] = useState(null)
  const [loading, setLoading] = useState(isEdit)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  // 編集モードのときだけ既存の記事を読み込む
  useEffect(() => {
    if (!isEdit || !user) return
    request(`/${id}`)
      .then((a) => {
        setTitle(a.title)
        setContent(a.content)
        setAuthor(a.author)
        setLoading(false)
      })
      .catch((e) => setError(`取得に失敗しました: ${e.message}`))
  }, [id, isEdit, user])

  if (!user) return <Navigate to="/" replace />
  if (loading) return <p>{error || '読み込み中…'}</p>
  if (isEdit && author !== user.name) return <p>この記事は編集できません。</p>

  const handleSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    const data = isEdit
      ? { title, content }
      : { title, content, author: user.name, createdAt: new Date().toISOString() }
    try {
      await request(isEdit ? `/${id}` : '', {
        method: isEdit ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      navigate('/')
    } catch (err) {
      setError(`送信に失敗しました: ${err.message}`)
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h1 className="text-2xl font-bold">{isEdit ? '記事の編集' : '記事の作成'}</h1>
      <FormField label="タイトル" value={title} onChange={(e) => setTitle(e.target.value)} />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col text-sm font-bold">
          本文（Markdown）
          <textarea required rows={16} value={content} onChange={(e) => setContent(e.target.value)} className="mt-1 grow rounded-md border border-slate-300 bg-white p-3 font-mono font-normal" />
        </label>
        <section className="flex min-w-0 flex-col">
          <h2 className="text-sm font-bold">プレビュー</h2>
          <div className="mt-1 grow rounded-md border border-slate-200 bg-white p-3">
            <MarkdownView>{content}</MarkdownView>
          </div>
        </section>
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <Button type="submit" disabled={busy}>{isEdit ? '更新する' : '投稿する'}</Button>
    </form>
  )
}
