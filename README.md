# Landing — scaffold React para páginas rápidas

Mini projeto para criar landings e páginas auxiliares com React sem setup do zero. Conteúdo editável, componentes Primer prontos, roteamento e HTTP já configurados. Também é um pacote portátil — pode ser extraído para repositório próprio.

## O que é

Boilerplate leve focado em **velocidade**: você edita textos em um arquivo tipado, adiciona rotas em outro, e reutiliza blocos visuais prontos. Ideal para protótipos, landings de produto e páginas estáticas com pouca lógica.

## Stack tecnológica

| Camada | Tecnologia |
|--------|------------|
| Runtime / build | Bun + Vite 8 |
| UI | React 19 + TypeScript |
| Design system | GitHub Primer (`@primer/react`, `@primer/css`) |
| Ícones | Lucide React + Octicons |
| Roteamento | react-router-dom |
| HTTP | axios |

## Metodologias e padrões

1. **Conteúdo declarativo** — seções da landing em `src/content/landingContent.ts`; adicionar bloco = editar o array tipado, sem repetir JSX.
2. **Composição por tipo** — `LandingBlock.tsx` renderiza por `section.type` (hero, cards, faq, pricing, etc.).
3. **CSS Modules** — estilos escopados em `src/styles/*.module.css`.
4. **Tema isolado** — `LandingThemeContext` com chave própria no `localStorage`, sem conflitar com outros apps no mesmo domínio.
5. **Config via env** — `VITE_APP_URL` (CTAs externos), `VITE_API_URL` (backend).
6. **Pacote portátil** — projeto standalone na porta 5174, separado do app principal em 5173.

## Desenvolvimento

```bash
bun install
bun run dev
```

Abre em [http://localhost:5174](http://localhost:5174).

## Variáveis de ambiente

Copie `.env.example` para `.env` e ajuste:

```
VITE_APP_URL=http://localhost:5173
VITE_API_URL=
```

| Variável | Uso |
|----------|-----|
| `VITE_APP_URL` | Base do app externo; botões de login/CTA apontam para `{VITE_APP_URL}/login`. Sem valor, usa `/login` relativo. |
| `VITE_API_URL` | Base da API do backend. Vazio = exemplos usam JSONPlaceholder como fallback. |

## Build

```bash
bun run build
bun run preview
```

## Estrutura

```
src/
  api/client.ts          # cliente axios + funções de exemplo
  router.tsx             # rotas da aplicação
  pages/                 # páginas de exemplo (axios + useParams)
  layouts/               # layouts compartilhados por grupo de rotas
  content/               # textos e seções da landing
  components/            # blocos reutilizáveis da landing
  context/               # tema claro/escuro isolado
  utils/                 # helpers (appUrl)
  styles/                # CSS Modules
```

## Roteamento

| Rota | Página | Descrição |
|------|--------|-----------|
| `/` | `LandingPage` | Landing principal (conteúdo em `landingContent.ts`) |
| `/exemplo` | `ExemploPage` | Lista posts via axios GET |
| `/exemplo/:postId` | `ExemploDetalhePage` | Detalhe com `useParams` + axios GET |

Adicionar rota: edite `src/router.tsx` e crie a página em `src/pages/`.

```tsx
// src/router.tsx
{ path: "/minha-pagina", element: <MinhaPage /> }
```

Navegação client-side:

```tsx
import { Link, useParams } from "react-router-dom";

<Link to="/exemplo/1">Ver post</Link>
const { postId } = useParams();
```

## API (axios)

Cliente em `src/api/client.ts`. Com `VITE_API_URL` definida, todas as requisições usam essa base. Sem ela, os exemplos apontam para JSONPlaceholder.

```tsx
import { api, fetchPosts, fetchPost } from "./api/client.ts";

// Instância configurada (quando VITE_API_URL existe)
const { data } = await api.get("/users");

// Funções de exemplo com fallback automático
const posts = await fetchPosts();
const post = await fetchPost(1);
```

## Conteúdo

Textos atuais são **Lorem Ipsum** genéricos para servir de template. Substitua em `src/content/landingContent.ts` quando for para produção.
