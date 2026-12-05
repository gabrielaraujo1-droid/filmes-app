// Botão do projeto. Props: variante ('ouro' | 'contorno' | 'perigo'), carregando, textoCarregando
const VARIANTES = { ouro: 'btn-ouro', contorno: 'btn-contorno', perigo: 'btn-perigo' }

export default function Botao({ variante = 'ouro', carregando = false, textoCarregando = 'Salvando...', disabled = false, className = '', children, ...resto }) {
  return (
    <button className={`btn ${VARIANTES[variante]} ${className}`} {...resto} disabled={carregando || disabled}>
      {carregando ? textoCarregando : children}
    </button>
  )
}
