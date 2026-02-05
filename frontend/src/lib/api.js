import axios from 'axios';

// ====================================
// CONFIGURAÇÃO DINÂMICA DA API
// ====================================
// Usa variável de ambiente NEXT_PUBLIC_API_URL
// Fallback para localhost se não configurada
const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 segundos
});

// Interceptor para logging (desenvolvimento)
api.interceptors.request.use(
    (config) => {
        console.log(`🌐 API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
    },
    (error) => {
        console.error('❌ API Request Error:', error);
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => {
        console.log(`✅ API Response: ${response.status}`, response.data);
        return response;
    },
    (error) => {
        console.error('❌ API Response Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

// ====================================
// SERVIÇO DE ESTIMATIVAS
// ====================================
export const getEstimate = async (origem, destino) => {
    try {
        const response = await api.post('/api/estimate', {
            origem,
            destino,
        });
        return response.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.error ||
            'Erro ao buscar estimativas. Verifique sua conexão.'
        );
    }
};

export default api;
