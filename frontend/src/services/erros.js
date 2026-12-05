// Traduz códigos de erro do PostgreSQL para mensagens que o usuário entende
export function mensagemErro(err) {
  if (err?.code === '23505') return 'Já existe um registro com esse valor.'
  if (err?.code === '23503') return 'Este item está em uso por outros registros e não pode ser excluído.'
  if (err?.code === '42501') return 'Você não tem permissão para fazer isso.'
  return err?.message ?? 'Algo deu errado.'
}
