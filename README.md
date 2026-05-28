# viniandrade.dev

Portfólio profissional bilíngue (PT/EN) — Vinicius Andrade, desenvolvedor full stack e especialista em automação.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Estilização:** Tailwind CSS + Shadcn/ui
- **Animações:** Framer Motion
- **Banco de dados:** Supabase (PostgreSQL)
- **Autenticação:** Supabase Auth (magic link)
- **i18n:** next-intl
- **Contato:** Resend
- **Analytics:** Umami self-hosted
- **Deploy:** Vercel

## Rodar localmente

```bash
# Clonar
git clone https://github.com/vini-haa/portfolio.git
cd portfolio

# Instalar dependências
npm install

# Copiar variáveis de ambiente
cp .env.local.example .env.local
# Editar .env.local com suas credenciais

# Rodar
npm run dev
```

Acesse `http://localhost:3000` — redireciona para `/pt`.

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Sim | URL do projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Sim | Chave anon do Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Sim | Chave service role (admin) |
| `RESEND_API_KEY` | Não | API key do Resend (formulário de contato) |
| `CONTACT_EMAIL` | Não | Email para receber mensagens |
| `NEXT_PUBLIC_SITE_URL` | Sim | URL do site (https://viniandrade.dev) |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Não | ID do website no Umami |
| `UMAMI_API_KEY` | Não | API key do Umami |
| `UMAMI_API_URL` | Não | URL da instância Umami |

## Banco de dados

Rodar as migrations no Supabase SQL Editor na seguinte ordem:

1. `projects` — projetos do portfólio
2. `studies` — posts técnicos
3. `skills` — habilidades/tecnologias
4. `contact_messages` — mensagens do formulário
5. `settings` — configurações dinâmicas (disponibilidade, /now)

As queries SQL completas estão no arquivo `CLAUDE.md`.

### Storage

Criar dois buckets públicos:
- `project-screenshots` — screenshots dos projetos (jpg/png/webp)
- `study-assets` — assets dos estudos

### RLS

- Leitura pública: `projects`, `studies`, `skills`, `settings`
- Privado (só admin): `contact_messages`
- Escrita: apenas usuário autenticado

## Deploy na Vercel

1. Conectar repositório GitHub na Vercel
2. Configurar variáveis de ambiente no painel da Vercel
3. Deploy automático a cada push na main
4. Configurar domínio `viniandrade.dev`

## Umami Analytics (opcional)

1. Fazer fork do [Umami](https://github.com/umami-software/umami)
2. Deploy na Vercel usando o mesmo banco Supabase
3. Criar website no painel Umami
4. Adicionar `UMAMI_API_KEY`, `UMAMI_API_URL` e `NEXT_PUBLIC_UMAMI_WEBSITE_ID` nas env vars
5. O dashboard em `/admin/analytics` ativa automaticamente

## Estrutura

```
app/
├── [locale]/          # Rotas públicas (PT/EN)
│   ├── page.tsx       # Home
│   ├── projects/      # Lista + case study
│   ├── studies/       # Posts técnicos
│   ├── about/         # Sobre
│   ├── now/           # O que estou fazendo
│   ├── uses/          # Ferramentas
│   └── contact/       # Formulário
├── admin/             # Painel admin (protegido)
│   ├── projects/      # CRUD projetos
│   ├── studies/       # CRUD estudos
│   ├── messages/      # Mensagens de contato
│   ├── analytics/     # Dashboard Umami
│   └── settings/      # Configurações
└── opengraph-image.tsx  # OG image dinâmica
```
