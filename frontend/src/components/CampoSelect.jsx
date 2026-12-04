// Lista de opções (select) com label ligado pelo htmlFor/id.
// As <option> entram como "children".
export default function CampoSelect({ label, id, children, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <select
        id={id}
        {...props}
        className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      >
        {children}
      </select>
    </div>
  )
}
