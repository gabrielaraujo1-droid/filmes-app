// Traduz erros do Supabase/PostgreSQL para mensagens que o usuário entende.
// Os códigos (23505, 23503...) vêm do PostgreSQL.
export function mensagemErro(error) {
  const code = error?.code
  const msg = error?.message ?? ''
  if (code === '23505') return 'Já existe um registro com esse valor.'
  if (code === '23503') return 'Este item está em uso por outros registros e não pode ser excluído.'
  if (code === '22P02') return 'Endereço inválido.'
  if (code === '42501' || msg.includes('row-level security')) {
    return 'Você não tem permissão para fazer isso.'
  }
  if (code === 'PGRST116') return 'Registro não encontrado, ou você não tem permissão para alterá-lo.'
  if (msg.includes('Failed to fetch')) return 'Sem conexão com o servidor. Verifique sua internet.'
  return msg || 'Ocorreu um erro. Tente novamente.'
}
