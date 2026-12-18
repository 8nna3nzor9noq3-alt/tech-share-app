import Button from '../atoms/Button'
import { useAuth } from '../../contexts/AuthContext'

export default function UserMenu() {
  const { user, logout } = useAuth()

  if (!user) {
    return (
      <div className="flex flex-col gap-1">
        <Button to="/login" variant="light">ログイン</Button>
        <Button to="/register" variant="accent">新規登録</Button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <p className="text-sm text-white">こんにちわ {user.name}さん</p>
      <Button variant="light" onClick={logout}>ログアウト</Button>
    </div>
  )
}
