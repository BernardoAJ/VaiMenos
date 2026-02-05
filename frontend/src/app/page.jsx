'use client';

import { useState } from 'react';
import { getEstimate } from '@/lib/api';

export default function Home() {
    const [origem, setOrigem] = useState('');
    const [destino, setDestino] = useState('');
    const [estimates, setEstimates] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleCompare = async (e) => {
        e.preventDefault();

        if (!origem.trim() || !destino.trim()) {
            setError('Por favor, preencha origem e destino');
            return;
        }

        setLoading(true);
        setError('');
        setEstimates([]);

        try {
            const data = await getEstimate(origem, destino);
            setEstimates(data.estimates);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-4xl">
                {/* Header */}
                <div className="text-center mb-8 animate-fadeIn">
                    <h1 className="text-5xl font-bold text-white mb-2">
                        🚗 VaiMenos
                    </h1>
                    <p className="text-white/80 text-lg">
                        Compare preços de transporte e economize
                    </p>
                </div>

                {/* Formulário */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 mb-6 animate-fadeIn">
                    <form onSubmit={handleCompare} className="space-y-4">
                        <div>
                            <label htmlFor="origem" className="block text-white text-sm font-medium mb-2">
                                📍 Origem
                            </label>
                            <input
                                id="origem"
                                type="text"
                                value={origem}
                                onChange={(e) => setOrigem(e.target.value)}
                                placeholder="Ex: Av. Paulista, 1000"
                                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
                            />
                        </div>

                        <div>
                            <label htmlFor="destino" className="block text-white text-sm font-medium mb-2">
                                🎯 Destino
                            </label>
                            <input
                                id="destino"
                                type="text"
                                value={destino}
                                onChange={(e) => setDestino(e.target.value)}
                                placeholder="Ex: Aeroporto Guarulhos"
                                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-white text-purple-700 font-bold py-4 rounded-lg hover:bg-white/90 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
                        >
                            {loading ? '🔄 Buscando preços...' : '🚀 Comparar Preços'}
                        </button>
                    </form>

                    {error && (
                        <div className="mt-4 bg-red-500/20 border border-red-500/50 text-white px-4 py-3 rounded-lg animate-fadeIn">
                            ❌ {error}
                        </div>
                    )}
                </div>

                {/* Resultados */}
                {estimates.length > 0 && (
                    <div className="space-y-4 animate-fadeIn">
                        <h2 className="text-2xl font-bold text-white text-center mb-4">
                            💰 Melhores Preços
                        </h2>

                        {estimates.map((estimate, index) => (
                            <div
                                key={estimate.id}
                                className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:border-white/40 transition-all hover:transform hover:scale-105"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="text-4xl">{estimate.icon}</div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white">
                                                {estimate.service}
                                            </h3>
                                            <p className="text-white/70 text-sm">
                                                ⏱️ Tempo estimado: {estimate.estimatedTime}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <div className="text-3xl font-bold text-white">
                                            R$ {estimate.price.toFixed(2)}
                                        </div>
                                        {index === 0 && (
                                            <div className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full mt-1 inline-block">
                                                🏆 Melhor preço
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Footer */}
                <footer className="text-center text-white/60 text-sm mt-8">
                    <p>VaiMenos © 2026 - Economize em cada viagem</p>
                </footer>
            </div>
        </main>
    );
}
