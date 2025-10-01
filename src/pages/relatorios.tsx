import { useState, useEffect } from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';

interface RelatorioData {
  totalPacientes: number;
  totalConsultas: number;
  consultasRealizadas: number;
  consultasCanceladas: number;
  faturamentoTotal: number;
  procedimentosMaisComuns: Array<{
    procedimento: string;
    quantidade: number;
  }>;
  consultasPorMes: Array<{
    mes: string;
    quantidade: number;
  }>;
}

export default function Relatorios() {
  const [relatorioData, setRelatorioData] = useState<RelatorioData | null>(null);
  const [filtroData, setFiltroData] = useState({
    dataInicio: '',
    dataFim: ''
  });

  // Dados mockados para demonstração
  useEffect(() => {
    const mockData: RelatorioData = {
      totalPacientes: 1247,
      totalConsultas: 3456,
      consultasRealizadas: 3120,
      consultasCanceladas: 336,
      faturamentoTotal: 456780.50,
      procedimentosMaisComuns: [
        { procedimento: 'Limpeza e profilaxia', quantidade: 1240 },
        { procedimento: 'Consulta de rotina', quantidade: 980 },
        { procedimento: 'Restauração', quantidade: 650 },
        { procedimento: 'Extração de dente', quantidade: 320 },
        { procedimento: 'Tratamento de canal', quantidade: 180 },
        { procedimento: 'Implante', quantidade: 86 }
      ],
      consultasPorMes: [
        { mes: 'Jan', quantidade: 280 },
        { mes: 'Fev', quantidade: 320 },
        { mes: 'Mar', quantidade: 290 },
        { mes: 'Abr', quantidade: 350 },
        { mes: 'Mai', quantidade: 380 },
        { mes: 'Jun', quantidade: 420 },
        { mes: 'Jul', quantidade: 450 },
        { mes: 'Ago', quantidade: 380 },
        { mes: 'Set', quantidade: 340 },
        { mes: 'Out', quantidade: 360 },
        { mes: 'Nov', quantidade: 320 },
        { mes: 'Dez', quantidade: 280 }
      ]
    };
    setRelatorioData(mockData);
  }, []);

  const gerarRelatorio = () => {
    // Aqui seria implementada a lógica para gerar relatório com filtros
    console.log('Gerando relatório com filtros:', filtroData);
  };

  const exportarRelatorio = (formato: 'pdf' | 'excel') => {
    // Aqui seria implementada a lógica para exportar relatório
    console.log(`Exportando relatório em formato ${formato}`);
  };

  if (!relatorioData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Carregando dados...</p>
      </div>
    );
  }

  return (
    <Layout title="Relatórios">
      <Head>
        <title>Relatórios - GPTeeth.IO</title>
        <meta name="description" content="Relatórios do sistema" />
      </Head>
      
      <div className="p-4 lg:p-6">
        {/* Botões de Exportação */}
        <div className="mb-4 lg:mb-6 flex flex-col sm:flex-row justify-end gap-3">
          <button
            onClick={() => exportarRelatorio('pdf')}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Exportar PDF
          </button>
          <button
            onClick={() => exportarRelatorio('excel')}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Exportar Excel
          </button>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6 mb-4 lg:mb-6">
          <h3 className="text-base lg:text-lg font-semibold text-gray-800 mb-4">Filtros</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Data Início</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                value={filtroData.dataInicio}
                onChange={(e) => setFiltroData({...filtroData, dataInicio: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Data Fim</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                value={filtroData.dataFim}
                onChange={(e) => setFiltroData({...filtroData, dataFim: e.target.value})}
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={gerarRelatorio}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                Gerar Relatório
              </button>
            </div>
          </div>
        </div>

        {/* Cards de Estatísticas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
          <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs lg:text-sm font-medium text-gray-600 truncate">Total de Pacientes</p>
                <p className="text-xl lg:text-2xl font-bold text-gray-900">{relatorioData.totalPacientes.toLocaleString()}</p>
              </div>
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 lg:w-6 lg:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs lg:text-sm font-medium text-gray-600 truncate">Total de Consultas</p>
                <p className="text-xl lg:text-2xl font-bold text-gray-900">{relatorioData.totalConsultas.toLocaleString()}</p>
              </div>
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 lg:w-6 lg:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs lg:text-sm font-medium text-gray-600 truncate">Consultas Realizadas</p>
                <p className="text-xl lg:text-2xl font-bold text-gray-900">{relatorioData.consultasRealizadas.toLocaleString()}</p>
                <p className="text-xs lg:text-sm text-green-600">
                  {((relatorioData.consultasRealizadas / relatorioData.totalConsultas) * 100).toFixed(1)}% do total
                </p>
              </div>
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 lg:w-6 lg:h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs lg:text-sm font-medium text-gray-600 truncate">Faturamento Total</p>
                <p className="text-lg lg:text-2xl font-bold text-gray-900">
                  R$ {relatorioData.faturamentoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 lg:w-6 lg:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6 mb-6 lg:mb-8">
          {/* Gráfico de Consultas por Mês */}
          <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
            <h3 className="text-base lg:text-lg font-semibold text-gray-800 mb-4">Consultas por Mês</h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {relatorioData.consultasPorMes.map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-8 bg-blue-500 rounded-t"
                    style={{ height: `${(item.quantidade / 500) * 200}px` }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">{item.mes}</span>
                  <span className="text-xs text-gray-700 font-medium">{item.quantidade}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gráfico de Procedimentos Mais Comuns */}
          <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
            <h3 className="text-base lg:text-lg font-semibold text-gray-800 mb-4">Procedimentos Mais Comuns</h3>
            <div className="space-y-3">
              {relatorioData.procedimentosMaisComuns.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{item.procedimento}</span>
                      <span className="text-sm text-gray-500">{item.quantidade}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${(item.quantidade / relatorioData.procedimentosMaisComuns[0].quantidade) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabela de Estatísticas Detalhadas */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-4 lg:px-6 py-4 border-b border-gray-200">
            <h3 className="text-base lg:text-lg font-semibold text-gray-800">Estatísticas Detalhadas</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Métrica
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Valor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Percentual
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Consultas Realizadas
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {relatorioData.consultasRealizadas.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {((relatorioData.consultasRealizadas / relatorioData.totalConsultas) * 100).toFixed(1)}%
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Consultas Canceladas
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {relatorioData.consultasCanceladas.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {((relatorioData.consultasCanceladas / relatorioData.totalConsultas) * 100).toFixed(1)}%
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Taxa de Ocupação
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {((relatorioData.consultasRealizadas / relatorioData.totalConsultas) * 100).toFixed(1)}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    -
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Valor Médio por Consulta
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    R$ {(relatorioData.faturamentoTotal / relatorioData.consultasRealizadas).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    -
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}