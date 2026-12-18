import { useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const { user, login } = useAuth()
  const { state } = useLocation()
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (user) return <Navigate to={state?.from ?? '/'} replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await login({ name, password })
    } catch (err) {
      setError(err.message)
    }
  }

  const input = 'block w-full rounded-md border border-slate-300 bg-white px-3 py-2'

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-sm space-y-4">
      <h1 className="text-2xl font-bold">ログイン（直接版）</h1>
      <label className="block">名前
        <input required value={name} onChange={(e) => setName(e.target.value)} className={input} />
      </label>
      <label className="block">パスワード
        <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
      </label>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button type="submit" className="w-full rounded-md bg-sky-700 py-2 text-white">ログイン</button>
    </form>
  )
}