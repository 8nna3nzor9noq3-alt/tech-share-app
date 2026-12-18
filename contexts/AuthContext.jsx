import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

async function hash(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('')
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read('session', null))

  const start = (name) => {
    localStorage.setItem('session', JSON.stringify({ name }))
    setUser({ name })
  }

  const register = async ({ name, password }) => {
    const users = read('users', [])
    const newName = name.trim()
    if (users.some((u) => u.name === newName)) throw new Error('この名前は登録済みです')
    const passwordHash = await hash(password)
    localStorage.setItem('users', JSON.stringify([...users, { name: newName, passwordHash }]))
    start(newName)
  }

  const login = async ({ name, password }) => {
    const passwordHash = await hash(password)
    const found = read('users', []).find(
      (u) => u.name === name.trim() && u.passwordHash === passwordHash,
    )
    if (!found) throw new Error('名前またはパスワードが違います')
    start(found.name)
  }

  const logout = () => {
    localStorage.removeItem('session')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)