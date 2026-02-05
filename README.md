# 🚗 VaiMenos - Comparador de Preços de Transporte

<div align="center">

![VaiMenos](https://img.shields.io/badge/VaiMenos-MVP-purple?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**Compare preços de Uber, 99 e InDrive em tempo real e economize em cada viagem!**

[Demo ao Vivo](#) • [Documentação](./DEPLOYMENT.md) • [Reportar Bug](#)

</div>

---

## 📋 Sobre o Projeto

VaiMenos é um MVP de comparador de preços de transporte que permite aos usuários comparar estimativas de diferentes serviços (Uber, 99, InDrive) em uma única interface moderna e intuitiva.

### ✨ Funcionalidades

- 🎯 Comparação de preços em tempo real
- 💰 Identificação automática da melhor oferta
- ⏱️ Tempo estimado de chegada para cada serviço
- 🎨 Interface moderna com glassmorphism
- 📱 Totalmente responsivo
- 🚀 Deploy automático via Vercel e Railway

---

## 🛠️ Tecnologias

### Frontend
- **Next.js 14** - App Router
- **React 18** - Biblioteca UI
- **TailwindCSS** - Estilização
- **Axios** - Cliente HTTP

### Backend
- **Node.js 18+** - Runtime
- **Express** - Framework web
- **CORS** - Controle de acesso
- **dotenv** - Variáveis de ambiente

### Infraestrutura
- **Vercel** - Frontend (Produção)
- **Railway** - Backend (Produção e Teste)

---

## 🚀 Início Rápido

### Pré-requisitos

- Node.js 18+ instalado
- Conta no [Railway](https://railway.app)
- Conta no [Vercel](https://vercel.com)

### 1️⃣ Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/vaimenos.git
cd vaimenos
```

### 2️⃣ Configurar Backend (Railway)

```bash
cd backend
npm install

# Fazer push para Railway (ver DEPLOYMENT.md)
# Ou usar Railway CLI:
railway login
railway init
railway up
```

Após o deploy, você receberá uma URL como: `https://vaimenos-backend.railway.app`

### 3️⃣ Configurar Frontend (Local)

```bash
cd ../frontend
npm install

# Criar arquivo .env.local
echo "NEXT_PUBLIC_API_URL=https://vaimenos-backend.railway.app" > .env.local

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse: `http://localhost:3000`

### 4️⃣ Deploy Frontend (Vercel)

```bash
# No diretório frontend
vercel

# Configure a variável de ambiente no painel Vercel:
# NEXT_PUBLIC_API_URL=https://vaimenos-backend.railway.app
```

---

## 📦 Estrutura do Projeto

```
VaiMenos/
├── backend/
│   ├── server.js              # Servidor Express principal
│   ├── package.json           # Dependências do backend
│   ├── Procfile               # Configuração Railway
│   └── .env.example           # Template de variáveis
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.jsx       # Página principal
│   │   │   ├── layout.jsx     # Layout raiz
│   │   │   └── globals.css    # Estilos globais
│   │   └── lib/
│   │       └── api.js         # Cliente Axios
│   ├── package.json           # Dependências do frontend
│   ├── tailwind.config.js     # Configuração Tailwind
│   └── .env.local.example     # Template de variáveis
│
├── README.md
└── DEPLOYMENT.md              # Guia de deploy completo
```

---

## ⚙️ Configuração de Variáveis de Ambiente

### Backend (Railway)

No painel da Railway, configure:

| Variável | Valor Exemplo | Descrição |
|----------|---------------|-----------|
| `PORT` | `5000` | Porta do servidor (Railway define automaticamente) |
| `FRONTEND_URL` | `https://vaimenos.vercel.app` | URL do frontend na Vercel |
| `NODE_ENV` | `production` | Ambiente de execução |

### Frontend (Vercel)

No painel da Vercel, configure:

| Variável | Valor Exemplo | Descrição |
|----------|---------------|-----------|
| `NEXT_PUBLIC_API_URL` | `https://vaimenos-backend.railway.app` | URL da API no Railway |

---

## 🔧 Desenvolvimento Local

### Opção 1: Backend na Railway + Frontend Local

```bash
# Frontend
cd frontend
npm install
echo "NEXT_PUBLIC_API_URL=https://seu-backend.railway.app" > .env.local
npm run dev
```

### Opção 2: Tudo Local (Opcional)

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend
cd frontend
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local
npm run dev
```

---

## 🎨 Design

O VaiMenos utiliza:
- **Glassmorphism** para efeitos de vidro fosco
- **Gradientes vibrantes** (roxo/lilás)
- **Animações suaves** com CSS
- **Responsividade total** para mobile/desktop

---

## 📝 API Endpoints

### `POST /api/estimate`

Retorna estimativas de preço para uma rota.

**Request:**
```json
{
  "origem": "Av. Paulista, 1000",
  "destino": "Aeroporto Guarulhos"
}
```

**Response:**
```json
{
  "success": true,
  "route": {
    "from": "Av. Paulista, 1000",
    "to": "Aeroporto Guarulhos"
  },
  "estimates": [
    {
      "id": 3,
      "service": "InDrive",
      "provider": "InDrive",
      "price": 15.20,
      "estimatedTime": "6 min",
      "icon": "🚙",
      "color": "#00C853"
    }
  ],
  "timestamp": "2026-02-05T17:00:00.000Z"
}
```

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

---

## 📄 Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais informações.

---

## 👨‍💻 Autor

Desenvolvido com 💜 para economizar em cada viagem!

---

## 🔗 Links Úteis

- [Documentação Next.js](https://nextjs.org/docs)
- [Documentação Railway](https://docs.railway.app)
- [Documentação Vercel](https://vercel.com/docs)
- [TailwindCSS](https://tailwindcss.com)

---

<div align="center">

**[⬆ Voltar ao topo](#-vaimenos---comparador-de-preços-de-transporte)**

</div>
