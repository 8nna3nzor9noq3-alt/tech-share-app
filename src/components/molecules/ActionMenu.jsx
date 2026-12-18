import LinkButton from '../atoms/LinkButton'

export default function ActionMenu() {
  return (
    <nav className="flex justify-end gap-2 pt-2">
      <LinkButton to="/editor">投稿する</LinkButton>
      <LinkButton to="/mypage">マイページ</LinkButton>
    </nav>
  )
}
