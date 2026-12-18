import { Link } from 'react-router'

// Markdownの記号を取り除いて本文の冒頭を作る
const excerpt = (md) => {
  const text = md
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*(#{1,6}|[-*>]|\d+\.)\s+/gm, '')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > 60 ? `${text.slice(0, 60)}…` : text
}

export default function ArticleCard({ article }) {
  return (
    <Link to={`/articles/${article.id}`} className="flex min-h-48 flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 hover:border-sky-600 hover:shadow">
      <h2 className="font-bold">{article.title}</h2>
      <p className="grow text-sm text-slate-600">{excerpt(article.content)}</p>
      <p className="text-xs text-slate-500">
        {article.author}・{new Date(article.createdAt).toLocaleDateString('ja-JP')}
      </p>
    </Link>
  )
}
