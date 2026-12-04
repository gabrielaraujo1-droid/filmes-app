// Texto de várias linhas com label ligado pelo htmlFor/id.
export default function CampoTextarea({ label, id, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <textarea
        id={id}
        rows={4}
        {...props}
        className="mt-1 w-full rounded border border-slate-300 px-3 py-2 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />
    </div>
  )
}
