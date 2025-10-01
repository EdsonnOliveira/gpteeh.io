import Head from 'next/head';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';

export default function Dashboard() {
  const router = useRouter();

  const handleConsultaDoubleClick = (consultaId: string) => {
    router.push(`/consultas/detalhes/${consultaId}`);
  };

  return (
    <Layout title="Dashboard">
      <Head>
        <title>Dashboard - GPTeeth.IO</title>
        <meta name="description" content="Dashboard do sistema GPTeeth.IO" />
      </Head>
      
      <div className="p-4 lg:p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
          <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs lg:text-sm font-medium text-gray-600 truncate">Total de Pacientes</p>
                <p className="text-xl lg:text-2xl font-bold text-gray-900">1,234</p>
                <p className="text-xs lg:text-sm text-green-600">+12% este mês</p>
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
                <p className="text-xs lg:text-sm font-medium text-gray-600 truncate">Consultas Hoje</p>
                <p className="text-xl lg:text-2xl font-bold text-gray-900">24</p>
                <p className="text-xs lg:text-sm text-green-600">+8% vs ontem</p>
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
                <p className="text-xs lg:text-sm font-medium text-gray-600 truncate">Faturamento</p>
                <p className="text-xl lg:text-2xl font-bold text-gray-900">R$ 45.2K</p>
                <p className="text-xs lg:text-sm text-green-600">+23% este mês</p>
              </div>
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 lg:w-6 lg:h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs lg:text-sm font-medium text-gray-600 truncate">Taxa de Ocupação</p>
                <p className="text-xl lg:text-2xl font-bold text-gray-900">78%</p>
                <p className="text-xs lg:text-sm text-red-600">-2% vs ontem</p>
              </div>
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 lg:w-6 lg:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Charts and Tables */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
          {/* Bar Chart */}
          <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
            <h3 className="text-base lg:text-lg font-semibold text-gray-800 mb-4">Consultas por Mês</h3>
            <div className="h-48 lg:h-64 flex items-end justify-between space-x-1 lg:space-x-2 px-2 lg:px-4 mb-4 lg:mb-6 overflow-x-auto">
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '96px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Jan</span>
              </div>
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '64px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Fev</span>
              </div>
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '128px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Mar</span>
              </div>
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '80px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Abr</span>
              </div>
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '112px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Mai</span>
              </div>
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '144px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Jun</span>
              </div>
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '160px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Jul</span>
              </div>
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '72px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Ago</span>
              </div>
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '88px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Set</span>
              </div>
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '104px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Out</span>
              </div>
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '120px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Nov</span>
              </div>
              <div className="flex flex-col items-center min-w-0">
                <div className="w-6 lg:w-8 bg-blue-500 rounded-t" style={{ height: '136px' }}></div>
                <span className="text-xs text-gray-500 mt-2">Dez</span>
              </div>
            </div>
            
            {/* Estatísticas do Gráfico */}
            <div className="border-t border-gray-100 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <div className="w-2 h-2 lg:w-3 lg:h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-xs lg:text-sm font-medium text-gray-700">Mês Pico</span>
                  </div>
                  <p className="text-sm lg:text-lg font-bold text-green-600">Julho</p>
                  <p className="text-xs text-gray-500">200 consultas</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <div className="w-2 h-2 lg:w-3 lg:h-3 bg-red-500 rounded-full mr-2"></div>
                    <span className="text-xs lg:text-sm font-medium text-gray-700">Mês Baixo</span>
                  </div>
                  <p className="text-sm lg:text-lg font-bold text-red-600">Fevereiro</p>
                  <p className="text-xs text-gray-500">80 consultas</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <div className="w-2 h-2 lg:w-3 lg:h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span className="text-xs lg:text-sm font-medium text-gray-700">Média Anual</span>
                  </div>
                  <p className="text-sm lg:text-lg font-bold text-blue-600">1.380</p>
                  <p className="text-xs text-gray-500">consultas/ano</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Appointments Table */}
          <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
            <h3 className="text-base lg:text-lg font-semibold text-gray-800 mb-4">Consultas Recentes</h3>
            <div className="space-y-3 lg:space-y-4">
              <div 
                className="flex items-center justify-between py-2 lg:py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors"
                onDoubleClick={() => handleConsultaDoubleClick('1')}
                title="Duplo clique para ver detalhes"
              >
                <div className="flex items-center space-x-2 lg:space-x-3 min-w-0 flex-1">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 text-xs lg:text-sm font-medium">MP</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">Maria Pereira</p>
                    <p className="text-xs text-gray-500 truncate">Limpeza</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className="text-sm text-gray-900">09:00</p>
                  <p className="text-xs text-gray-500">Hoje</p>
                </div>
              </div>

              <div 
                className="flex items-center justify-between py-2 lg:py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors"
                onDoubleClick={() => handleConsultaDoubleClick('2')}
                title="Duplo clique para ver detalhes"
              >
                <div className="flex items-center space-x-2 lg:space-x-3 min-w-0 flex-1">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 text-xs lg:text-sm font-medium">JS</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">João Silva</p>
                    <p className="text-xs text-gray-500 truncate">Consulta</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className="text-sm text-gray-900">10:30</p>
                  <p className="text-xs text-gray-500">Hoje</p>
                </div>
              </div>

              <div 
                className="flex items-center justify-between py-2 lg:py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors"
                onDoubleClick={() => handleConsultaDoubleClick('3')}
                title="Duplo clique para ver detalhes"
              >
                <div className="flex items-center space-x-2 lg:space-x-3 min-w-0 flex-1">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-purple-600 text-xs lg:text-sm font-medium">AS</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">Ana Santos</p>
                    <p className="text-xs text-gray-500 truncate">Ortodontia</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className="text-sm text-gray-900">14:00</p>
                  <p className="text-xs text-gray-500">Hoje</p>
                </div>
              </div>

              <div 
                className="flex items-center justify-between py-2 lg:py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors"
                onDoubleClick={() => handleConsultaDoubleClick('4')}
                title="Duplo clique para ver detalhes"
              >
                <div className="flex items-center space-x-2 lg:space-x-3 min-w-0 flex-1">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-yellow-600 text-xs lg:text-sm font-medium">CO</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">Carlos Oliveira</p>
                    <p className="text-xs text-gray-500 truncate">Extração</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className="text-sm text-gray-900">15:30</p>
                  <p className="text-xs text-gray-500">Hoje</p>
                </div>
              </div>

              <div 
                className="flex items-center justify-between py-2 lg:py-3 cursor-pointer hover:bg-gray-50 transition-colors"
                onDoubleClick={() => handleConsultaDoubleClick('5')}
                title="Duplo clique para ver detalhes"
              >
                <div className="flex items-center space-x-2 lg:space-x-3 min-w-0 flex-1">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-red-600 text-xs lg:text-sm font-medium">LF</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">Lucia Ferreira</p>
                    <p className="text-xs text-gray-500 truncate">Implante</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className="text-sm text-gray-900">16:00</p>
                  <p className="text-xs text-gray-500">Hoje</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}