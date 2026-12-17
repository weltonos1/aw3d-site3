# 🚀 AW3D - Guia de Deploy Produção

## ✅ Checklist Pré-Deploy (Tudo Pronto)

| Item | Status |
|------|--------|
| Build Next.js | ✅ Passando |
| TypeScript | ✅ Zero erros |
| ESLint | ✅ Zero warnings |
| PostgreSQL (Neon) + Drizzle ORM | ✅ Configurado |
| Security Headers | ✅ Implementados |
| Sitemap.xml / Robots.txt | ✅ Automáticos |
| CI/CD GitHub Actions | ✅ `.github/workflows/ci-cd.yml` |
| Hydration Error Fix | ✅ HeroParticles client-only |
| Layout/Spacing Fixes | ✅ Aplicados |

---

## 🔐 Variáveis de Ambiente Obrigatórias

### Vercel (Settings → Environment Variables)
```bash
# Banco de Dados (Neon PostgreSQL)
DATABASE_URL=postgresql://user:pass@ep-xxx.neon.tech/db?sslmode=require

# NextAuth
NEXTAUTH_SECRET=FYpMnuPvpHFYhU/RkKcYR41FGlHzWhx1PRoIGNDruyM=
NEXTAUTH_URL=https://seudominio.com

# Site
NEXT_PUBLIC_SITE_URL=https://seudominio.com
```

### GitHub Secrets (para CI/CD)
```
VERCEL_TOKEN          # Vercel Account Settings → Tokens
VERCEL_ORG_ID         # Vercel CLI: vercel inspect <deployment> --token
VERCEL_PROJECT_ID     # Vercel CLI: vercel inspect <deployment> --token
DATABASE_URL          # Same as above
NEXTAUTH_SECRET       # Same as above
NEXTAUTH_URL          # Same as above
NEXT_PUBLIC_SITE_URL  # Same as above
```

---

## 📦 1. Criar Banco Neon (PostgreSQL)

```bash
# 1. Acesse https://neon.tech → Create Project
# 2. Copie a connection string
# 3. Rode a migration inicial:
npx drizzle-kit push
```

---

## 📦 2. Deploy Vercel (Recomendado)

### Opção A: Via Dashboard (Mais Simples)
1. Push para GitHub (branch `main`)
2. Vercel → **Add New Project** → Import Git Repository
3. Configure **Environment Variables** (tabela acima)
4. **Deploy**

### Opção B: Via CLI
```bash
npm i -g vercel
vercel login
vercel link
vercel env add DATABASE_URL
vercel env add NEXTAUTH_SECRET
vercel env add NEXTAUTH_URL
vercel env add NEXT_PUBLIC_SITE_URL
vercel --prod
```

---

## 🔧 3. Configurar DNS (Domínio Próprio)

| Tipo | Nome | Valor |
|------|------|-------|
| A | @ | 76.76.21.21 (Vercel) |
| CNAME | www | cname.vercel-dns.com |

**Aguarde propagação** (até 48h, geralmente minutos).

---

## 🔄 4. CI/CD Automático (GitHub Actions)

O workflow `.github/workflows/ci-cd.yml` faz:

```
Push/PR → Lint & TypeCheck → Build → Deploy Preview (PR)
                                        → Deploy Production (main)
```

**Pré-requisitos:**
1. Secrets configurados no GitHub (tabela acima)
2. Vercel project linked

---

## 🧪 5. Testes Pós-Deploy

```bash
# 1. Homepage carrega
curl -I https://seudominio.com

# 2. Sitemap acessível
curl https://seudominio.com/sitemap.xml

# 3. Robots.txt
curl https://seudominio.com/robots.txt

# 4. Admin login
# https://seudominio.com/admin/login
# admin@aw3d.com / aw3d123

# 5. API Products
curl https://seudominio.com/api/products

# 6. Security Headers
curl -I https://seudominio.com | grep -i "x-frame\|x-content\|referrer"
```

---

## 📊 6. Observabilidade (Opcional mas Recomendado)

### Sentry (Error Tracking)
```bash
npm i @sentry/nextjs
npx @sentry/wizard -i nextjs
```

### Vercel Analytics (Já incluso no plano Pro)
Dashboard → Analytics → Enable

---

## 🔑 Credenciais Padrão (ALTERAR IMEDIATAMENTE)

| Área | Email | Senha |
|------|-------|-------|
| Admin | admin@aw3d.com | aw3d123 |

```bash
# Após primeiro login, altere em /admin/settings ou via SQL:
UPDATE users SET password_hash = crypt('nova-senha-forte', gen_salt('bf')) WHERE email = 'admin@aw3d.com';
```

---

## 📁 Estrutura de Arquivos Críticos

```
├── lib/db/
│   ├── schema.ts      # Drizzle schema (PostgreSQL)
│   ├── index.ts       # Conexão Neon
│   └── helpers.ts     # CRUD tipado
├── app/
│   ├── sitemap.ts     # Sitemap.xml automático
│   ├── robots.ts      # Robots.txt automático
│   └── api/           # Todas as rotas API
├── components/
│   └── HeroParticles.tsx  # Client-only (fix hydration)
├── next.config.js     # Security headers
├── .github/workflows/ci-cd.yml
└── DEPLOY.md          # Este arquivo
```

---

## 🆘 Troubleshooting

| Erro | Solução |
|------|---------|
| `DATABASE_URL` não encontrado | Verifique Environment Variables na Vercel |
| `NEXTAUTH_SECRET` muito curto | Use 32+ chars: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` |
| Build falha no `getProducts` | Normal durante build sem DB - fallback para dados estáticos ativo |
| Hydration error no Hero | Já corrigido com `HeroParticles` client-only |
| CSS quebrado | Reset global movido para `@layer base` em `globals.css` |

---

## 📞 Suporte

- **Neon Docs**: https://neon.tech/docs
- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Drizzle ORM**: https://orm.drizzle.team

---

**Última atualização**: $(date)
**Versão**: 1.0.0-production-ready