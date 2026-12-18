import { Link } from 'react-router'

const styles = {
  primary: 'bg-sky-700 text-white hover:bg-sky-800',
  light: 'bg-white text-slate-800 hover:bg-slate-100',
  accent: 'bg-amber-100 text-slate-800 hover:bg-amber-200',
}

// to を渡すとリンク、渡さなければボタンになる
export default function Button({ to, variant = 'primary', type = 'button', className = '', ...props }) {
  const classes = `rounded-md px-4 py-1.5 text-center text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:opacity-50 ${styles[variant]} ${className}`
  return to ? (
    <Link to={to} className={classes} {...props} />
  ) : (
    <button type={type} className={classes} {...props} />
  )
}
