// Campo de formulário reutilizável: recebe tudo por PROPS.
// O label fica ligado ao input pelo htmlFor/id (acessibilidade).
export default function Campo({ label, id, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="mt-1 w-full rounded border border-slate-300 px-3 py-2 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />
    </div>
  )
}
