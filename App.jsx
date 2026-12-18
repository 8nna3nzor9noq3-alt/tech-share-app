import { BrowserRouter, Routes, Route } from 'react-router'
import { AuthProvider } from './contexts/AuthContext'
import Layout from './components/templates/Layout'
import ProtectedRoute from './components/templates/ProtectedRoute'
import Home from './pages/Home'
import Article from './pages/Article'
import Editor from './pages/Editor'
import Login from './pages/Login'
import Register from './pages/Register'
import MyPage from './pages/MyPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="articles/:id" element={<Article />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="create" element={<Editor key="create" />} />
            <Route path="edit/:id" element={<Editor key="edit" />} />
            <Route element={<ProtectedRoute />}>
              <Route path="mypage" element={<MyPage />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
