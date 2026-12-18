import Logo from '../atoms/Logo'
import UserMenu from '../molecules/UserMenu'

export default function Header() {
  return (
    <header className="bg-sky-600">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-2">
        <Logo />
        <UserMenu />
      </div>
    </header>
  )
}
