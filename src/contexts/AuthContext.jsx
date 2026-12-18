import { createContext, useContext, useState } from 'react'

// 学習・試作用の仮実装。公開時はサーバー側の認証に置き換える

// 1. 認証状態を入れる器
const AuthContext = createContext(null)

const USERS = 'users'
const SESSION = 'session'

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

// 2. 状態と関数を配るコンポーネント
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read(SESSION, null))

  const start = (name) => {
    localStorage.setItem(SESSION, JSON.stringify({ name }))
    setUser({ name })
  }

  const register = async ({ name, password }) => {
    const users = read(USERS, [])
    const newName = name.trim()
    if (users.some((u) => u.name === newName)) throw new Error('この名前は登録済みです')
    const passwordHash = await hash(password)
    localStorage.setItem(USERS, JSON.stringify([...users, { name: newName, passwordHash }]))
    start(newName)
  }

  const login = async ({ name, password }) => {
    const passwordHash = await hash(password)
    const found = read(USERS, []).find((u) => u.name === name.trim() && u.passwordHash === passwordHash)
    if (!found) throw new Error('名前またはパスワードが違います')
    start(found.name)
  }

  const logout = () => {
    localStorage.removeItem(SESSION)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// 3. 認証状態を取り出すカスタムフック
export const useAuth = () => useContext(AuthContext)
