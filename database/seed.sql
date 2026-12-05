-- Dados de exemplo (rode depois do schema.sql)
insert into generos (nome, descricao) values
  ('Drama','Histórias de conflitos humanos'),
  ('Ficção científica','Ciência, futuro e o desconhecido'),
  ('Comédia','Filmes para rir'),
  ('Suspense','Tensão e reviravoltas'),
  ('Animação','Desenhos e mundos animados'),
  ('Ação','Perseguições, lutas e adrenalina')
on conflict (nome) do nothing;

insert into filmes (id_genero, titulo, diretor, ano_lancamento, duracao, classificacao)
select g.id_genero, v.titulo, v.diretor, v.ano, v.dur, v.clas
from (values
  ('Drama','Cidade de Deus','Fernando Meirelles',2002,130,'18'),
  ('Ficção científica','Interestelar','Christopher Nolan',2014,169,'10'),
  ('Comédia','O Auto da Compadecida','Guel Arraes',2000,104,'12'),
  ('Suspense','Parasita','Bong Joon-ho',2019,132,'16'),
  ('Animação','Divertida Mente','Pete Docter',2015,95,'Livre'),
  ('Ação','Tropa de Elite','José Padilha',2007,115,'16')
) as v(genero,titulo,diretor,ano,dur,clas)
join generos g on g.nome = v.genero;
