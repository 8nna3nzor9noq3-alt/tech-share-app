import { Outlet } from 'react-router'
import Header from '../organism/Header'
import ActionBar from '../molecules/ActionBar'

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <ActionBar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
