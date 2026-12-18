export default function SearchBox({ value, onChange }) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="タイトル・本文を検索"
      aria-label="記事を検索"
      className="mb-6 block w-full rounded-md border border-slate-300 bg-white px-3 py-2"
    />
  )
}
