import { Link } from 'react-router'

export default function LinkButton({ to, children }) {
  return (
    <Link
      to={to}
      className="w-28 rounded-md border border-[#1f3a5f] bg-[#5b9bd5] py-2 text-center text-sm text-slate-900 hover:bg-[#4a8ac4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]"
    >
      {children}
    </Link>
  )
}
