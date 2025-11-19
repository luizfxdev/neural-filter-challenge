import { useState } from 'react';
import { apiService, FiltroResponse } from '../services/api';
import AnimatedButton from './AnimatedButton';

const FilterChallenge = () => {
  const [numeros, setNumeros] = useState('');
  const [tipoFiltro, setTipoFiltro] = useState('par');
  const [resultado, setResultado] = useState<FiltroResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCalcular = async () => {
    setError('');
    setResultado(null);

    if (!numeros.trim()) {
      setError('Por favor, insira os números');
      return;
    }

    try {
      setLoading(true);
      const numerosArray = numeros
        .split(/[\s,]+/)
        .map(n => parseInt(n.trim()))
        .filter(n => !isNaN(n));

      if (numerosArray.length === 0) {
        setError('Nenhum número válido foi inserido');
        return;
      }

      const response = await apiService.processar({
        numeros: numerosArray,
        tipoFiltro
      });

      if (response.sucesso) {
        setResultado(response);
      } else {
        setError(response.mensagem);
      }
    } catch (err) {
      setError('Erro ao processar a requisição. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  };

  const handleRetornar = () => {
    setNumeros('');
    setTipoFiltro('par');
    setResultado(null);
    setError('');
  };

  return (
    <div className="fixed left-8 top-1/2 transform -translate-y-1/2 w-[500px]">
      <div className="bg-neural-dark/30 backdrop-blur-xl border border-neural-primary/30 rounded-2xl p-8 shadow-2xl">
        {/* Header */}
        <div className="mb-6 border-b border-neural-primary/20 pb-4">
          <h1 className="text-3xl font-bold text-neural-primary mb-2 tracking-wide">🧠 Filtragem Neural</h1>
          <p className="text-gray-300 text-sm leading-relaxed">
            <span className="text-neural-primary font-semibold">Desafio:</span> Sistema de filtragem inteligente usando{' '}
            <span className="text-neural-secondary">Interfaces Funcionais</span> e
            <span className="text-neural-secondary"> Expressões Lambda</span> em Java. Selecione o critério de filtro e
            processe os dados através da rede neural artificial.
          </p>
        </div>

        {/* Input de Números */}
        <div className="mb-6">
          <label className="block text-neural-primary text-sm font-semibold mb-2">📊 Dados de Entrada</label>
          <input
            type="text"
            value={numeros}
            onChange={e => setNumeros(e.target.value)}
            placeholder="Ex: 2 3 4 5 6 15 20"
            className="w-full bg-neural-darker/50 border border-neural-primary/40 rounded-lg px-4 py-3
                     text-white placeholder-gray-500 focus:outline-none focus:border-neural-primary
                     focus:ring-2 focus:ring-neural-primary/20 transition-all"
          />
          <p className="text-xs text-gray-400 mt-1">Separe os números por espaço ou vírgula</p>
        </div>

        {/* Seletor de Filtro */}
        <div className="mb-6">
          <label className="block text-neural-primary text-sm font-semibold mb-2">🎯 Tipo de Filtro</label>
          <select
            value={tipoFiltro}
            onChange={e => setTipoFiltro(e.target.value)}
            className="w-full bg-neural-darker/50 border border-neural-primary/40 rounded-lg px-4 py-3
                     text-white focus:outline-none focus:border-neural-primary
                     focus:ring-2 focus:ring-neural-primary/20 transition-all cursor-pointer"
          >
            <option value="par">Números Pares</option>
            <option value="impar">Números Ímpares</option>
            <option value="multiplo3">Múltiplos de 3</option>
            <option value="maior10">Maiores que 10</option>
          </select>
        </div>

        {/* Botões */}
        <div className="flex gap-4 mb-6">
          <AnimatedButton onClick={handleCalcular} text={loading ? 'PROCESSANDO...' : 'CALCULAR'} disabled={loading} />
          <AnimatedButton onClick={handleRetornar} text="RETORNAR" disabled={loading} />
        </div>

        {/* Erro */}
        {error && (
          <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-red-400 text-sm">⚠️ {error}</p>
          </div>
        )}

        {/* Resultado */}
        {resultado && resultado.sucesso && (
          <div className="space-y-4 animate-slide-in">
            {/* Info do Processamento */}
            <div className="bg-neural-primary/5 border border-neural-primary/30 rounded-lg p-4">
              <h3 className="text-neural-primary font-semibold mb-2 flex items-center gap-2">
                <span>⚡</span> Análise Neural Concluída
              </h3>
              <p className="text-gray-300 text-sm mb-2">
                <span className="text-neural-secondary">Filtro Aplicado:</span> {resultado.descricaoFiltro}
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-neural-darker/50 rounded p-2">
                  <span className="text-gray-400">Total Original:</span>
                  <span className="text-white font-bold ml-2">{resultado.totalOriginal}</span>
                </div>
                <div className="bg-neural-darker/50 rounded p-2">
                  <span className="text-gray-400">Total Filtrado:</span>
                  <span className="text-neural-primary font-bold ml-2">{resultado.totalFiltrado}</span>
                </div>
              </div>
            </div>

            {/* Dados Processados */}
            <div className="bg-neural-darker/30 border border-neural-secondary/30 rounded-lg p-4">
              <h3 className="text-neural-secondary font-semibold mb-3 flex items-center gap-2">
                <span>🔍</span> Validação de Dados
              </h3>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-start gap-2">
                  <span className="text-gray-400 min-w-[120px]">Entrada Original:</span>
                  <span className="text-white font-mono">[{resultado.numerosOriginais.join(', ')}]</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-gray-400 min-w-[120px]">Critério:</span>
                  <span className="text-neural-primary">{resultado.descricaoFiltro}</span>
                </div>
              </div>

              {/* Resultado Final Destacado */}
              <div
                className="bg-gradient-to-r from-neural-primary/20 to-neural-secondary/20 
                            border-2 border-neural-primary rounded-lg p-4 animate-glow"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">✨</span>
                  <h4 className="text-white font-bold text-lg">Resultado Final</h4>
                </div>
                <div className="bg-neural-darker/80 rounded-lg p-3 font-mono">
                  <span className="text-neural-primary text-xl font-bold">
                    [{resultado.numerosFiltrados.join(', ')}]
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterChallenge;
