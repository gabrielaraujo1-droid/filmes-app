# Modelo de dados

Tabelas: `perfis`, `generos`, `filmes`, `avaliacoes`, `favoritos`.

```mermaid
erDiagram
    perfis {
        bigint id_perfil PK
        uuid user_id FK
        text nome
        text perfil
        timestamptz created_at
    }
    generos {
        bigint id_genero PK
        text nome
        text descricao
        boolean ativo
    }
    filmes {
        bigint id_filme PK
        bigint id_genero FK
        text titulo
        text diretor
        integer ano_lancamento
        integer duracao
        text classificacao
    }
    avaliacoes {
        bigint id_avaliacao PK
        bigint id_filme FK
        uuid user_id FK
        smallint nota
        text comentario
        timestamptz created_at
    }
    favoritos {
        bigint id_favorito PK
        bigint id_filme FK
        uuid user_id FK
        timestamptz created_at
    }

    generos ||--o{ filmes : "classifica"
    filmes ||--o{ avaliacoes : "recebe"
    perfis ||--o{ avaliacoes : "escreve"
    perfis ||--o{ favoritos : "marca"
    filmes ||--o{ favoritos : "é marcado em"
```

## Regras de integridade
- `perfis.user_id` referencia `auth.users(id)` e é único (`on delete cascade`).
- `perfis.perfil` só aceita `admin` ou `usuario` (padrão `usuario`).
- `filmes.id_genero` referencia `generos(id_genero)`; `ano_lancamento` e `duracao` (em minutos) são maiores que zero.
- `avaliacoes.nota` entre 1 e 5.
- `avaliacoes`: única por `(user_id, id_filme)` — um usuário avalia cada filme no máximo uma vez.
- `favoritos`: único por `(user_id, id_filme)` — um usuário favorita cada filme no máximo uma vez.
- `avaliacoes.user_id` e `favoritos.user_id` referenciam `perfis(user_id)`, não `auth.users(id)` diretamente.
- Excluir filme apaga suas avaliações e favoritos (`on delete cascade`).
- Não se exclui gênero que ainda tem filmes (`on delete restrict`).
- A média das notas **não é coluna**: é calculada na tela, a partir das avaliações.
- Não há `sinopse`, `poster_url` nem coluna `status` neste modelo.
