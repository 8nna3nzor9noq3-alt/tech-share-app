import Button from '../atoms/Button'

export default function Pagination({ page, total, onChange }) {
  return (
    <nav className="mt-6 flex justify-center gap-2">
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <Button key={n} variant={n === page ? 'primary' : 'light'} aria-current={n === page ? 'page' : undefined} onClick={() => onChange(n)}>
          {n}
        </Button>
      ))}
    </nav>
  )
}
