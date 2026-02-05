# ====================================
# RESUMO DAS VARIÁVEIS DE AMBIENTE
# ====================================

## 🚂 RAILWAY (Backend)

No painel da Railway, configure em "Variables":

PORT=                                    # Deixe vazio (Railway define automaticamente)
NODE_ENV=production
FRONTEND_URL=https://vaimenos.vercel.app # Atualize com a URL do Vercel após deploy

---

## ▲ VERCEL (Frontend)

No painel da Vercel, configure em "Settings > Environment Variables":

NEXT_PUBLIC_API_URL=https://vaimenos-backend.railway.app # Atualize com a URL da Railway

---

## 💻 DESENVOLVIMENTO LOCAL

Arquivo: frontend/.env.local

NEXT_PUBLIC_API_URL=https://vaimenos-backend.railway.app # Para testar com backend na Railway
# OU
NEXT_PUBLIC_API_URL=http://localhost:5000                # Para testar com backend local

---

## ⚠️ IMPORTANTE

1. FRONTEND_URL na Railway deve ser EXATAMENTE a URL da Vercel (sem barra final)
2. NEXT_PUBLIC_API_URL na Vercel deve ser EXATAMENTE a URL da Railway (sem barra final)
3. Variáveis que começam com NEXT_PUBLIC_ são PÚBLICAS (visíveis no navegador)
4. Sempre redeploye após mudar variáveis de ambiente
