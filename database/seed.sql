-- =====================================================================
-- seed.sql — dados de exemplo (OPCIONAL). Rode no SQL Editor do Supabase
-- DEPOIS do schema.sql. Pode rodar mais de uma vez: não duplica nada.
-- Os filmes ficam sem pôster (poster_url vazio): o app mostra "Sem pôster".
-- Você pode colar um link de imagem depois, editando o filme como admin.
-- =====================================================================

insert into public.genres (nome) values
  ('Ação'), ('Animação'), ('Comédia'), ('Drama'), ('Ficção científica'), ('Suspense')
on conflict (nome) do nothing;

insert into public.movies (titulo, sinopse, ano_lancamento, duracao_min, genre_id)
select v.titulo, v.sinopse, v.ano, v.duracao, g.id
from (values
  ('Matrix',
   'Um programador descobre que a realidade em que vive é uma simulação e se une a rebeldes para lutar contra as máquinas.',
   1999, 136, 'Ficção científica'),
  ('Interestelar',
   'Com a Terra ameaçada, um ex-piloto lidera uma missão espacial em busca de um novo lar para a humanidade.',
   2014, 169, 'Ficção científica'),
  ('Cidade de Deus',
   'Dois jovens seguem caminhos opostos numa favela do Rio de Janeiro dominada pelo tráfico entre os anos 1960 e 1980.',
   2002, 130, 'Drama'),
  ('Central do Brasil',
   'Uma ex-professora que escreve cartas para analfabetos acompanha um menino em busca do pai pelo interior do país.',
   1998, 110, 'Drama'),
  ('O Auto da Compadecida',
   'No sertão nordestino, dois amigos espertos vivem de pequenos golpes e acabam enfrentando até o julgamento final.',
   2000, 104, 'Comédia'),
  ('Parasita',
   'Uma família pobre se infiltra, um a um, na casa de uma família rica, até que segredos vêm à tona.',
   2019, 132, 'Suspense'),
  ('Toy Story',
   'Os brinquedos de um menino ganham vida quando ninguém está olhando e precisam lidar com a chegada de um novo favorito.',
   1995, 81, 'Animação'),
  ('Mad Max: Estrada da Fúria',
   'Num deserto pós-apocalíptico, uma guerreira e um andarilho fogem de um tirano numa perseguição sem trégua.',
   2015, 120, 'Ação')
) as v(titulo, sinopse, ano, duracao, genero)
join public.genres g on g.nome = v.genero
where not exists (select 1 from public.movies m where m.titulo = v.titulo);
