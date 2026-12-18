export default function FormField({ label, ...props }) {
  return (
    <label className="block text-sm font-bold text-slate-700">
      {label}
      <input
        required
        className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-normal"
        {...props}
      />
    </label>
  )
}
