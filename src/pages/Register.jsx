import { Navigate } from 'react-router'
import AuthForm from '../components/organism/AuthForm'
import { useAuth } from '../contexts/AuthContext'

export default function Register() {
  const { user, register } = useAuth()

  if (user) return <Navigate to="/" replace />
  return <AuthForm title="新規登録" withName onSubmit={register} />
}
