# Modelo de dados

Tabelas: `profiles`, `genres`, `movies`, `reviews`, `favorites`.

```mermaid
erDiagram
    profiles {
        uuid id PK
        text nome
        text role
        timestamptz created_at
    }
    genres {
        uuid id PK
        text nome
    }
    movies {
        uuid id PK
        text titulo
        text sinopse
        integer ano_lancamento
        integer duracao_min
        text poster_url
        uuid genre_id FK
        timestamptz created_at
    }
    reviews {
        uuid id PK
        uuid movie_id FK
        uuid user_id FK
        smallint nota
        text comentario
        text status
        timestamptz created_at
    }
    favorites {
        uuid user_id PK, FK
        uuid movie_id PK, FK
        timestamptz created_at
    }

    genres ||--o{ movies : "classifica"
    movies ||--o{ reviews : "recebe"
    profiles ||--o{ reviews : "escreve"
    profiles ||--o{ favorites : "marca"
    movies ||--o{ favorites : "é marcado em"
```

## Regras de integridade
- `profiles.id` referencia `auth.users(id)`.
- `profiles.role` só aceita `admin` ou `usuario` (padrão `usuario`).
- `reviews.nota` entre 1 e 5; `status` só `visivel` ou `oculta`.
- `reviews`: única por `(user_id, movie_id)`.
- `favorites`: chave primária composta `(user_id, movie_id)`.
- Excluir filme ou perfil apaga suas avaliações e favoritos (cascade).
- Não se exclui gênero que ainda tem filmes (`on delete restrict`).
