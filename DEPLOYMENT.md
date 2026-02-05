# 🚀 Guia Completo de Deploy - VaiMenos

Este guia detalha **passo a passo** como fazer o deploy do VaiMenos na Railway (backend) e Vercel (frontend).

---

## 📋 Pré-requisitos

Antes de começar, tenha:

- ✅ Conta no [Railway](https://railway.app) (gratuita)
- ✅ Conta no [Vercel](https://vercel.com) (gratuita)
- ✅ [Git](https://git-scm.com/) instalado
- ✅ Código do VaiMenos em um repositório GitHub

---

## 🎯 Parte 1: Deploy do Backend na Railway

### Opção A: Deploy via GitHub (Recomendado)

#### 1. Preparar o Repositório

```bash
git add .
git commit -m "feat: Initial VaiMenos backend"
git push origin main
```

#### 2. Criar Projeto na Railway

1. Acesse [railway.app](https://railway.app)
2. Clique em **"New Project"**
3. Selecione **"Deploy from GitHub repo"**
4. Escolha o repositório `VaiMenos`
5. Railway detectará automaticamente o `backend/` como Node.js

#### 3. Configurar Root Directory

1. Nas configurações do serviço, vá em **Settings**
2. Em **"Root Directory"**, defina: `backend`
3. Salve as alterações

#### 4. Configurar Variáveis de Ambiente

1. Vá em **Variables**
2. Adicione as seguintes variáveis:

```env
NODE_ENV=production
FRONTEND_URL=
```

> **Nota:** Deixe `FRONTEND_URL` vazio por enquanto. Você atualizará após deploy do frontend.

#### 5. Deploy Automático

Railway fará o deploy automaticamente. Aguarde até ver **"Deployed Successfully"**.

#### 6. Obter URL do Backend

1. Vá em **Settings** → **Networking**
2. Clique em **"Generate Domain"**
3. Copie a URL gerada (ex: `https://vaimenos-backend-production.up.railway.app`)

#### 7. Testar o Backend

```bash
curl https://sua-url.railway.app/
```

Você deve receber:
```json
{
  "status": "VaiMenos API is running! 🚗",
  "version": "1.0.0"
}
```

---

### Opção B: Deploy via Railway CLI

```bash
# Instalar Railway CLI
npm install -g @railway/cli

# Login
railway login

# Ir para o diretório backend
cd backend

# Inicializar projeto
railway init

# Deploy
railway up

# Gerar domínio público
railway domain
```

---

## 🎨 Parte 2: Deploy do Frontend na Vercel

### 1. Preparar Variável de Ambiente

Crie o arquivo `.env.local` no frontend:

```bash
cd frontend
echo "NEXT_PUBLIC_API_URL=https://sua-url.railway.app" > .env.local
```

Substitua `https://sua-url.railway.app` pela URL do seu backend na Railway.

### 2. Fazer Deploy

#### Opção A: Via Vercel CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy (no diretório frontend)
vercel

# Seguir wizard:
# - Link to existing project? No
# - Project name: vaimenos
# - Directory: ./
# - Override settings? No
```

#### Opção B: Via Dashboard Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em **"Add New..."** → **"Project"**
3. Selecione o repositório `VaiMenos`
4. Configure:
   - **Framework Preset:** Next.js
   - **Root Directory:** `frontend`
5. Clique em **"Deploy"**

### 3. Configurar Variáveis de Ambiente na Vercel

1. No painel Vercel, vá em **Settings** → **Environment Variables**
2. Adicione:

| Name | Value | Environment |
|------|-------|-------------|
| `NEXT_PUBLIC_API_URL` | `https://sua-url.railway.app` | Production, Preview, Development |

3. Clique em **"Save"**
4. **Redeploye** o projeto para aplicar as variáveis

### 4. Obter URL do Frontend

Após deploy, copie a URL gerada (ex: `https://vaimenos.vercel.app`)

---

## 🔄 Parte 3: Conectar Backend e Frontend (CORS)

### 1. Atualizar FRONTEND_URL na Railway

1. Volte ao painel da Railway
2. Vá em **Variables**
3. Atualize `FRONTEND_URL` com a URL da Vercel:

```env
FRONTEND_URL=https://vaimenos.vercel.app
```

4. Salve e aguarde o redeploy automático

### 2. Testar Conexão

1. Acesse a URL da Vercel
2. Preencha Origem e Destino
3. Clique em **"Comparar Preços"**
4. Verifique se os resultados aparecem

Se houver erro de CORS:
- Verifique se `FRONTEND_URL` está corretamente configurado na Railway
- Certifique-se de que o Railway fez redeploy após a mudança

---

## 🧪 Parte 4: Ambiente de Teste Local

### Configuração para Testes

```bash
# Frontend local → Backend Railway
cd frontend
echo "NEXT_PUBLIC_API_URL=https://sua-url.railway.app" > .env.local
npm run dev
```

Acesse `http://localhost:3000` e teste!

---

## 🛠️ Troubleshooting

### ❌ Erro: "Not allowed by CORS"

**Solução:**
1. Verifique se `FRONTEND_URL` está configurado na Railway
2. Certifique-se de que não há espaços ou barras finais na URL
3. Aguarde 1-2 minutos para o Railway redeployar

### ❌ Erro: "Network Error" no Frontend

**Solução:**
1. Verifique se `NEXT_PUBLIC_API_URL` está correto no Vercel
2. Teste o backend diretamente com `curl`
3. Redeploye o frontend na Vercel

### ❌ Erro: "Application failed to respond"

**Solução:**
1. Verifique os logs na Railway
2. Certifique-se de que `Procfile` existe e está correto
3. Confirme que `package.json` tem o script `"start": "node server.js"`

### ❌ Frontend não conecta ao Backend

**Checklist:**
- [ ] `NEXT_PUBLIC_API_URL` configurado na Vercel?
- [ ] URL do Railway está correta?
- [ ] Backend está rodando (acesse a URL diretamente)?
- [ ] CORS configurado na Railway (`FRONTEND_URL`)?

---

## 📊 Resumo de Variáveis de Ambiente

### Railway (Backend)

```env
PORT=                    # Automático (Railway define)
NODE_ENV=production
FRONTEND_URL=https://vaimenos.vercel.app
```

### Vercel (Frontend)

```env
NEXT_PUBLIC_API_URL=https://vaimenos-backend.railway.app
```

---

## 🔄 Workflow de Deploy

### Para Backend

```bash
cd backend
# Fazer alterações
git add .
git commit -m "update: backend changes"
git push origin main
# Railway faz redeploy automático
```

### Para Frontend

```bash
cd frontend
# Fazer alterações
git add .
git commit -m "update: frontend changes"
git push origin main
# Vercel faz redeploy automático
```

---

## 🎉 Checklist Final

Após seguir este guia, você deve ter:

- [x] Backend rodando na Railway com URL pública
- [x] Frontend rodando na Vercel com URL pública
- [x] CORS configurado corretamente
- [x] Comunicação frontend ↔ backend funcionando
- [x] Variáveis de ambiente configuradas
- [x] Deploy automático habilitado (via Git push)

---

## 📞 Precisa de Ajuda?

- [Documentação Railway](https://docs.railway.app)
- [Documentação Vercel](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

---

**🎊 Parabéns! Seu VaiMenos está no ar!** 🚗💨
