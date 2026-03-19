# Palloma Chrystyne Arquitetura

Sistema web institucional com painel administrativo completo, construido com Next.js App Router, TypeScript, Tailwind CSS, Prisma e PostgreSQL.

## Stack

- Frontend: Next.js 16 + TypeScript + Tailwind CSS + shadcn/ui
- Backend: API Routes do Next.js
- Banco de dados: PostgreSQL
- ORM: Prisma
- Autenticacao: NextAuth (JWT via Credentials)
- Upload de imagens: armazenamento local em `public/uploads`
- Animacoes: Framer Motion

## Estrutura principal

- `src/app`: rotas publicas, admin e APIs
- `src/components`: componentes reutilizaveis e modulos do admin
- `src/lib`: servicos, autenticacao, validacoes e utilitarios
- `prisma`: schema e seed

## Requisitos

- Node.js 20+
- PostgreSQL ativo

## Como rodar

1. Instale dependencias:

```bash
npm install
```

2. Configure variaveis de ambiente:

```bash
cp .env.example .env
```

3. Ajuste `DATABASE_URL`, `NEXTAUTH_SECRET` e `NEXTAUTH_URL` no `.env`.

4. Gere o client Prisma e rode migrations:

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
```

5. Popule dados iniciais:

```bash
npm run prisma:seed
```

6. Rode o projeto:

```bash
npm run dev
```

## Credenciais iniciais do admin

- Email: `admin@palloma.com`
- Senha: `admin123`
- URL: `/admin/login`

## Funcionalidades implementadas

### Publico

- Home com hero premium, destaques, depoimentos e CTA
- Sobre
- Projetos com filtro por categoria
- Pagina individual de projeto com galeria
- Servicos
- Contato com formulario + mapa + WhatsApp

### Admin

- Dashboard com metricas
- CRUD de Projetos (inclui upload multiplo)
- CRUD de Servicos
- CRUD de Depoimentos
- Visualizacao e gestao de Mensagens
- Gestao de Usuarios (admin/editor)

### Extras

- SEO dinamico por pagina
- Rotas amigaveis (slugs)
- Protecao de rotas admin com middleware
- Lazy loading em imagens do portfolio
- Mock data fallback para ambiente sem banco

## Observacoes

- Upload atual em disco local para simplificar deploy inicial.
- Para producao, recomendo trocar para Cloudinary/S3 e adicionar fila para processamento de imagem.
