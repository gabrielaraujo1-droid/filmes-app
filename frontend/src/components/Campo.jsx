// Rótulo + campo no mesmo componente. Props: id, rotulo, as ('input' | 'select' | 'textarea'), className
// Todo o resto (value, onChange, name, required, type...) passa direto para o campo.
export default function Campo({ id, rotulo, as: Tag = 'input', children, className = '', ...resto }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="rotulo">{rotulo}</label>
      <Tag id={id} className="campo" {...resto}>{children}</Tag>
    </div>
  )
}
