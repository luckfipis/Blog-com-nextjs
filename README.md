# Âmbar & Código — Blog de Tecnologia

Blog construído com **Next.js 15 App Router**, paleta âmbar + esmeralda, seguindo boas práticas de SEO, Data Fetching e Server Components.

## 🚀 Como rodar localmente

```bash
npm install
npm run dev
```

Acesse: `http://localhost:3000`

## 📁 Estrutura de Rotas

```
app/
├── layout.tsx                  # Layout raiz + metadados globais
├── page.tsx                    # Página inicial (listagem de artigos)
├── not-found.tsx               # Página 404 customizada
├── globals.css                 # Estilos globais (paleta âmbar/esmeralda)
├── components/
│   ├── Header.tsx              # Header fixo do site
│   └── Footer.tsx              # Rodapé do site
└── artigos/
    └── [slug]/
        └── page.tsx            # Rota dinâmica por artigo

data/
└── artigos.json                # Fonte de dados local (JSON estático)

lib/
└── artigos.ts                  # Funções de data fetching

types/
└── artigo.ts                   # Tipagem TypeScript
```

## 🔧 Conceitos Aplicados

### App Router & Server Components
- Todas as páginas são **Server Components** por padrão (sem `"use client"`)
- Dados buscados com `async/await` diretamente nas `page.tsx`
- Sem `useEffect` para busca de dados

### Data Fetching
- Fonte: `data/artigos.json` (JSON local, facilmente substituível por API)
- `export const dynamic = "force-static"` na página inicial
- `generateStaticParams()` nas rotas dinâmicas → **SSG** (Static Site Generation)

### SEO Dinâmico
- `generateMetadata()` em `app/artigos/[slug]/page.tsx`
- Cada artigo tem `title`, `description`, `openGraph` e `twitter` únicos
- Metadados globais com template no `layout.tsx`: `"%s | Âmbar & Código"`

## 🌐 Deploy no Vercel

1. Suba o projeto no GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. A Vercel detecta Next.js automaticamente — clique em **Deploy**

> Nenhuma variável de ambiente necessária para a versão com JSON local.

## 📡 Migrando para API externa (opcional)

Substitua as funções em `lib/artigos.ts`:

```ts
// Exemplo com crudcrud.com
export async function getArtigos(): Promise<Artigo[]> {
  const res = await fetch("https://crudcrud.com/api/SEU_ID/artigos", {
    next: { revalidate: 60 }, // ISR: revalida a cada 60s
  });
  if (!res.ok) throw new Error("Falha ao buscar artigos");
  return res.json();
}
```

Para SSR em vez de SSG, substitua `generateStaticParams` por:
```ts
export const dynamic = "force-dynamic";
```
