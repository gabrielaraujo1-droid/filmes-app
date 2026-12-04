import { supabase } from './supabase'

// Catálogo: o filme + o nome do gênero + nota/status das avaliações.
// A MÉDIA não é coluna: a tela calcula a partir das notas (veja NotaMedia).
const CAMPOS_CATALOGO = '*, genres(nome), reviews(nota, status)'

export async function listMovies(genreId) {
  let consulta = supabase.from('movies').select(CAMPOS_CATALOGO).order('titulo')
  if (genreId) consulta = consulta.eq('genre_id', genreId)
  const { data, error } = await consulta
  if (error) throw error
  return data
}

// maybeSingle: devolve null (em vez de erro) quando o filme não existe
export async function getMovie(id) {
  const { data, error } = await supabase
    .from('movies')
    .select('*, genres(nome)')
    .eq('id', id)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function createMovie(filme) {
  const { error } = await supabase.from('movies').insert(filme)
  if (error) throw error
}

export async function updateMovie(id, filme) {
  const { error } = await supabase.from('movies').update(filme).eq('id', id).select().single()
  if (error) throw error
}

export async function deleteMovie(id) {
  const { error } = await supabase.from('movies').delete().eq('id', id)
  if (error) throw error
}
