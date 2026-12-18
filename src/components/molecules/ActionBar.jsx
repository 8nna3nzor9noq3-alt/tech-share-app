import Button from '../atoms/Button'

export default function ActionBar() {
  return (
    <nav className="mx-auto flex max-w-5xl justify-end gap-2 px-4 pt-2">
      <Button to="/create">投稿する</Button>
      <Button to="/mypage">マイページ</Button>
    </nav>
  )
}
