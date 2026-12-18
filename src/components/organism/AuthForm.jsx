import { useState } from 'react'
import Button from '../atoms/Button'
import FormField from '../molecules/FormField'

export default function AuthForm({ title, withName = false, onSubmit }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await onSubmit(Object.fromEntries(new FormData(e.currentTarget)))
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-sm space-y-4">
      <h1 className="text-2xl font-bold">{title}</h1>
      {withName && <FormField label="名前" name="name" autoComplete="name" pattern=".*\S.*" />}
      <FormField label="メールアドレス" name="email" type="email" autoComplete="email" />
      <FormField
        label={withName ? 'パスワード（8文字以上）' : 'パスワード'}
        name="password"
        type="password"
        minLength={withName ? 8 : undefined}
        autoComplete={withName ? 'new-password' : 'current-password'}
      />
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <Button type="submit" disabled={busy} className="w-full">{title}</Button>
    </form>
  )
}
