require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// ====================================
// CONFIGURAÇÃO CRÍTICA DE CORS
// ====================================
// Permite requisições de:
// 1. localhost:3000 (desenvolvimento local do frontend)
// 2. Domínio da Vercel (produção)
const allowedOrigins = [
  'http://localhost:3000',
  process.env.FRONTEND_URL, // URL do Vercel (configurar na Railway)
];

// Remove valores undefined do array
const validOrigins = allowedOrigins.filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // Permite requisições sem origin (ex: Postman, curl)
    if (!origin) return callback(null, true);
    
    // Verifica se a origin está na lista permitida
    // Também aceita qualquer subdomínio .vercel.app
    if (validOrigins.indexOf(origin) !== -1 || origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

app.use(express.json());

// ====================================
// ENDPOINT DE HEALTH CHECK
// ====================================
app.get('/', (req, res) => {
  res.json({ 
    status: 'VaiMenos API is running! 🚗',
    version: '1.0.0',
    endpoints: ['/api/estimate']
  });
});

// ====================================
// ENDPOINT PRINCIPAL: /api/estimate
// ====================================
app.post('/api/estimate', (req, res) => {
  const { origem, destino } = req.body;

  // Validação simples
  if (!origem || !destino) {
    return res.status(400).json({ 
      error: 'Origem e destino são obrigatórios' 
    });
  }

  // Dados mockados (em produção real, integrar com APIs das empresas)
  const estimates = [
    {
      id: 1,
      service: 'Uber X',
      provider: 'Uber',
      price: 18.50,
      estimatedTime: '5 min',
      icon: '🚗',
      color: '#000000'
    },
    {
      id: 2,
      service: '99 Pop',
      provider: '99',
      price: 16.90,
      estimatedTime: '7 min',
      icon: '🚕',
      color: '#FFD700'
    },
    {
      id: 3,
      service: 'InDrive',
      provider: 'InDrive',
      price: 15.20,
      estimatedTime: '6 min',
      icon: '🚙',
      color: '#00C853'
    }
  ];

  // Ordena por preço (menor primeiro)
  estimates.sort((a, b) => a.price - b.price);

  res.json({
    success: true,
    route: {
      from: origem,
      to: destino
    },
    estimates,
    timestamp: new Date().toISOString()
  });
});

// ====================================
// TRATAMENTO DE ERROS
// ====================================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Algo deu errado!',
    message: err.message 
  });
});

// ====================================
// INICIALIZAÇÃO DO SERVIDOR
// ====================================
app.listen(PORT, () => {
  console.log(`🚀 VaiMenos Backend rodando na porta ${PORT}`);
  console.log(`📍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS habilitado para: ${validOrigins.join(', ')}`);
});
