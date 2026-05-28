# CLAUDE.md — Portfólio Vinicius Andrade

## Visão geral do projeto
Site de portfólio profissional bilíngue (PT/EN) para Vinicius Henrique Albino Andrade,
desenvolvedor full stack e especialista em automação. Objetivo: conversão de clientes
freelance no Upwork, 99Freelas e Workana.

**Domínio:** `viniandrade.dev`
**Deploy:** Vercel (automático via GitHub)
**Analytics:** Umami self-hosted (Vercel + Supabase)

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 14 (App Router) |
| Estilização | Tailwind CSS + Shadcn/ui |
| Animações | Framer Motion |
| Banco de dados | Supabase (PostgreSQL) |
| Autenticação admin | Supabase Auth (magic link) |
| Internacionalização | next-intl |
| Formulário contato | Resend |
| Analytics | Umami self-hosted |
| Hospedagem | Vercel |

---

## Comandos principais

```bash
npm run dev          # servidor de desenvolvimento
npm run build        # build de produção
npm run lint         # checar erros
supabase gen types typescript --local > lib/supabase/types.ts  # regenerar types
```

---

## Estrutura de pastas

```
portfolio/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx                  # Home
│   │   ├── projects/
│   │   │   ├── page.tsx              # Lista de projetos
│   │   │   └── [slug]/page.tsx       # Case study
│   │   ├── studies/
│   │   │   ├── page.tsx              # Posts técnicos
│   │   │   └── [slug]/page.tsx
│   │   ├── about/page.tsx
│   │   ├── now/page.tsx
│   │   ├── uses/page.tsx
│   │   └── contact/page.tsx
│   └── admin/
│       ├── layout.tsx                # Auth guard
│       ├── page.tsx                  # Dashboard
│       ├── projects/page.tsx         # CRUD projetos
│       ├── studies/page.tsx          # CRUD estudos
│       ├── analytics/page.tsx        # Dashboard Umami
│       └── messages/page.tsx         # Mensagens de contato
├── components/
│   ├── ui/                           # Shadcn components
│   ├── sections/                     # Hero, Projects, Skills, etc.
│   ├── admin/                        # Componentes do painel
│   └── shared/                       # Header, Footer, Nav
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── types.ts                  # Gerado pelo Supabase CLI
│   ├── umami.ts                      # Helper Umami API
│   └── utils.ts
├── messages/
│   ├── pt.json                       # Textos em português
│   └── en.json                       # Textos em inglês
└── middleware.ts                     # Roteamento i18n + auth admin
```

---

## Banco de dados (Supabase)

### Rodar as migrations nessa ordem:

```sql
-- 1. projects
create table projects (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title_pt    text not null,
  title_en    text not null,
  summary_pt  text,
  summary_en  text,
  body_pt     text,
  body_en     text,
  stack       text[],
  result_pt   text,
  result_en   text,
  screenshot  text,
  demo_url    text,
  github_url  text,
  category    text check (category in ('dashboard','automation','saas','study','tool','ai')),
  featured    boolean default false,
  most_viewed boolean default false,
  order_index int default 0,
  published   boolean default true,
  created_at  timestamptz default now()
);

-- 2. studies
create table studies (
  id         uuid primary key default gen_random_uuid(),
  slug       text unique not null,
  title_pt   text not null,
  title_en   text not null,
  body_pt    text,
  body_en    text,
  tags       text[],
  published  boolean default true,
  created_at timestamptz default now()
);

-- 3. skills
create table skills (
  id       uuid primary key default gen_random_uuid(),
  name     text not null,
  category text check (category in ('backend','frontend','database','infra','automation','ai')),
  visible  boolean default true,
  order_index int default 0
);

-- 4. contact_messages
create table contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  message    text not null,
  read       boolean default false,
  created_at timestamptz default now()
);

-- 5. settings (disponibilidade e conteúdo dinâmico)
create table settings (
  key   text primary key,
  value text not null
);

-- Valores iniciais de settings:
insert into settings (key, value) values
  ('availability_status', 'available'),   -- 'available' | 'busy' | 'consulting'
  ('availability_label_pt', 'Disponível para projetos'),
  ('availability_label_en', 'Available for projects'),
  ('now_content_pt', ''),
  ('now_content_en', ''),
  ('response_time', '< 24h');
```

### Supabase Storage
- Bucket `project-screenshots` — público, aceita jpg/png/webp
- Bucket `study-assets` — público

### RLS (Row Level Security)
- Tabelas públicas (leitura): `projects`, `studies`, `skills`, `settings`
- Tabelas privadas (só admin): `contact_messages`
- Escrita em todas: apenas usuário autenticado via Supabase Auth

---

## Regras de desenvolvimento

### Componentes
- Server Components por padrão
- Client Components (`'use client'`) APENAS quando necessário: hooks, eventos, animações Framer Motion
- Nomes: PascalCase para componentes, kebab-case para arquivos

### Internacionalização
- ZERO texto hardcoded em componentes
- Sempre via `useTranslations()` do next-intl
- Chaves em `messages/pt.json` e `messages/en.json`
- Estrutura de chaves: `secao.subsecao.elemento`

### Supabase
- Queries em Server Components: sempre via `lib/supabase/server.ts`
- Queries em Client Components: via `lib/supabase/client.ts`
- NUNCA editar `lib/supabase/types.ts` manualmente — regenerar com CLI

### Animações (Framer Motion)
- Usar `whileInView` para reveals ao entrar na viewport
- `initial={{ opacity: 0, y: 20 }}` + `animate={{ opacity: 1, y: 0 }}`
- Stagger em listas: `staggerChildren: 0.1`
- Transições de página: `layoutId` para shared element transitions
- NUNCA animações em Server Components

### Imagens
- Sempre via `next/image` com `width` e `height` explícitos
- Screenshots de projetos: vêm do Supabase Storage via URL pública
- Otimização automática do Next.js

---

## Design system

### Filosofia visual: "Jornal animado"
Inspirado na estrutura editorial do New York Times, mas com vida:
- Estrutura de jornal broadsheet (masthead, grid assimétrico, dividers verticais)
- Cores de accent nos pontos importantes (números, badges, resultados)
- Animações sutis que fazem o site "respirar" sem distrair
- Fundo branco puro — estética limpa e editorial
- Indigo (#6366f1) como ÚNICO accent — sem múltiplas cores
- ZERO parallax, ZERO autoplay de vídeo

### Paleta
```css
--bg-primary:     #ffffff;       /* branco puro */
--bg-secondary:   #f8fafc;
--bg-tertiary:    #f3f4f6;
--accent:         #6366f1;       /* indigo — único accent */
--accent-light:   #818cf8;
--accent-glow:    rgba(99, 102, 241, 0.08);
--text-primary:   #1a1a1a;
--text-secondary: #555555;
--text-muted:     #9ca3af;
--border:         #e5e7eb;
--border-hover:   rgba(99, 102, 241, 0.25);
```

### Tipografia
```css
--font-display: Georgia, serif;               /* títulos — vibe editorial */
--font-body:    'Geist', -apple-system, sans-serif;  /* corpo — limpo */
--font-code:    'Geist Mono', 'Fira Code', monospace; /* código */
```

### Estrutura da home (NYT-style)
1. **Top bar** — data dinâmica (dia atual) + links sociais
2. **Masthead** — nome centralizado em serif grande + subtítulo uppercase
3. **Nav strip** — links centralizados com underline animado no hover + scroll spy
4. **Availability bar** — dot pulsante com glow
5. **Hero grid assimétrico** — 1.6fr texto | divider | 1fr stats
6. **Projetos featured** — carrossel com destaque grande esquerda + 3 menores direita, auto-rotação 5s
7. **Mais projetos** — 3 colunas com dividers verticais
8. **Skills** — 5 colunas em lista simples (sem pills, sem borders)
9. **Experiência** — timeline com período na esquerda
10. **Certificações** — grid 3 colunas compacto
11. **CTA** — barra horizontal com título + botão à direita

### Animações obrigatórias
- **Fade-in ao scroll** — todos os elementos com IntersectionObserver, `opacity: 0 → 1` + `translateY(20px → 0)`
- **Slide from left** — título do hero desliza da esquerda
- **CountUp** — números (73%, 40%, 50+) contam de 0 ao valor com `react-countup`
- **Barras de progresso** — preenchem ao entrar no viewport (acompanham os stats)
- **Typing effect** — título do hero aparece como se estivesse sendo digitado
- **Dot pulsante** — availability dot com glow que pulsa
- **Badge shimmer** — brilho que passa nas badges dos projetos
- **Scroll spy na nav** — link ativo muda ao descer a página
- **Carrossel auto-play** — projetos featured rodam a cada 5s com barra de progresso
- **Hover nos projetos** — fundo muda para accent-glow, seta translada (3px, -3px)
- **Hover nas skills** — texto desliza para direita (padding-left: 6px) + cor accent

### O que NÃO fazer
- NUNCA parallax
- NUNCA múltiplas cores de accent
- NUNCA animações em excesso — se tudo se mexe, nada se destaca
- NUNCA bordas arredondadas nos componentes editoriais (usar cantos retos, linhas finas)
- NUNCA autoplay de vídeo/gif
- Animações APENAS nos: números, badges, hover, entrada no viewport

---

## KPIs da home (hero sidebar)

Stats exibidos na coluna direita do hero com CountUp + barra de progresso:

```
73%  →  redução de esforço manual
40%  →  carregamento mais rápido
50+  →  usuários atendidos
```

Stack principal: `Python · SQL Server · Power BI · Next.js · AWS`

---

## Projetos em destaque na home

Carrossel com auto-rotação (5s) de todos os projetos publicados.
Projeto ativo: card expandido na esquerda (título grande, descrição, resultado, stack, links).
Demais projetos: lista compacta na direita com seta animada no hover.

**Badges customizáveis:** campo `most_viewed` no banco + badges personalizadas via settings.
Exemplo: "Meu orgulho" no agente IA, "Esse foi massa de fazer" no ML.

---

## Alpha Engine

**NÃO** vai em `/projects`. Vai em `/studies` como post técnico.
Título sugerido: "Construindo um motor de predição esportiva com modelo Poisson"
Tags: `['python', 'machine-learning', 'statistics', 'sports']`

---

## Rotas completas

```
/[locale]/                    → Home
/[locale]/projects            → Grid de projetos (filtro por categoria)
/[locale]/projects/[slug]     → Case study completo
/[locale]/studies             → Posts técnicos
/[locale]/studies/[slug]      → Post individual
/[locale]/about               → Sobre + foto + experiência
/[locale]/now                 → O que está fazendo agora (conteúdo via settings)
/[locale]/uses                → Ferramentas que usa
/[locale]/contact             → Formulário + links

/admin                        → Dashboard admin (protegido)
/admin/projects               → CRUD projetos
/admin/studies                → CRUD estudos
/admin/analytics              → Dashboard Umami
/admin/messages               → Mensagens de contato
/admin/settings               → Disponibilidade, /now, /uses
```

---

## Middleware

```typescript
// middleware.ts — duas responsabilidades:
// 1. Roteamento i18n (next-intl)
// 2. Proteção da rota /admin (Supabase Auth)

// Locales: ['pt', 'en']
// Default locale: 'pt'
// /admin/* → verificar sessão Supabase, redirecionar para /admin/login se não autenticado
```

---

## Umami Analytics

Deploy separado na Vercel usando o mesmo banco Supabase.
Repositório: https://github.com/umami-software/umami

Após o deploy do Umami:
1. Adicionar script no `layout.tsx` raiz
2. Configurar `UMAMI_API_KEY` e `UMAMI_WEBSITE_ID` nas env vars
3. Helper em `lib/umami.ts` para consumir a API no admin

```typescript
// lib/umami.ts
export async function getTopPages(days = 30) { ... }
export async function getPageviews(slug: string, days = 30) { ... }
export async function getVisitors(days = 7) { ... }
```

---

## Variáveis de ambiente necessárias

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Resend (formulário de contato)
RESEND_API_KEY=
CONTACT_EMAIL=

# Umami
NEXT_PUBLIC_UMAMI_WEBSITE_ID=
UMAMI_API_KEY=
UMAMI_API_URL=

# Next.js
NEXTAUTH_SECRET=
NEXT_PUBLIC_SITE_URL=https://viniandrade.dev
```

---

## Ordem de desenvolvimento recomendada

### Fase 1 — Fundação (não pular etapas)
1. `npx create-next-app@latest portfolio --typescript --tailwind --app`
2. Instalar dependências: `shadcn/ui`, `framer-motion`, `next-intl`, `@supabase/ssr`
3. Configurar Supabase: criar projeto, rodar migrations, gerar types
4. Configurar next-intl: middleware, `messages/pt.json`, `messages/en.json`
5. Layout base: dark theme, fonte Geist, CSS variables
6. Header com nav + toggle PT/EN + scroll spy

### Fase 2 — Home
7. Hero section (nome, role, frase, CTAs, availability badge)
8. Stats bar com CountUp (3 KPIs + linguagens)
9. Featured projects (3 cards)
10. Skills grid
11. CTA final

### Fase 3 — Páginas de conteúdo
12. `/projects` com filtro por categoria
13. `/projects/[slug]` case study
14. `/studies` e `/studies/[slug]`
15. `/about` com foto
16. `/now` e `/uses` (conteúdo via settings do Supabase)
17. `/contact` com Resend

### Fase 4 — Admin
18. Auth guard no middleware
19. Login via magic link
20. CRUD projetos com upload screenshot
21. CRUD estudos
22. Gerenciar settings (disponibilidade, /now)
23. Ver mensagens
24. Aba analytics (Umami API)

### Fase 5 — Polish e deploy
25. SEO: generateMetadata em todas as páginas
26. Open Graph dinâmico por projeto
27. Sitemap via next-sitemap
28. Lighthouse audit
29. Deploy Vercel + domínio viniandrade.dev
30. Deploy Umami self-hosted

---

## Commits — conventional commits

```
feat: adiciona hero section com availability badge
feat: implementa CRUD de projetos no admin
fix: corrige scroll spy na navegação lateral
chore: atualiza types do Supabase
```

---

*Documento gerado em março 2026 — usar como contexto inicial no Claude Code*
