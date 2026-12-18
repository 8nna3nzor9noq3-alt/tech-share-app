import { useSearchParams } from 'react-router'
import ArticleCard from '../molecules/ArticleCard'
import Pagination from '../molecules/Pagination'

const PER_PAGE = 9 // 3列×3段

export default function ArticleGrid({ articles, emptyMessage = '記事はまだありません。' }) {
  const [params, setParams] = useSearchParams()

  if (articles.length === 0) return <p>{emptyMessage}</p>

  const sorted = [...articles].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const total = Math.ceil(sorted.length / PER_PAGE)
  const page = Math.min(Math.max(Math.floor(Number(params.get('page'))) || 1, 1), total)

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
      {total > 1 && <Pagination page={page} total={total} onChange={(n) => setParams({ page: n })} />}
    </>
  )
}
