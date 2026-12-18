import { Navigate, useLocation } from 'react-router'
import AuthForm from '../components/organism/AuthForm'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const { user, login } = useAuth()
  const { state } = useLocation()

  // ログインできたら、元のページ（なければホーム）へ移動
  if (user) return <Navigate to={state?.from ?? '/'} replace />
  return <AuthForm title="ログイン" onSubmit={login} />
}
