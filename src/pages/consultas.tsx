import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Layout from '../components/Layout';
import Link from 'next/link';

interface Consulta {
  id: string;
  pacienteId: string;
  pacienteNome: string;
  data: string;
  horario: string;
  procedimento: string;
  status: 'agendada' | 'realizada' | 'cancelada';
  observacoes: string;
  valor: number;
}

export default function Consultas() {
  const router = useRouter();
  const [consultas, setConsultas] = useState<Consulta[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Dados mockados para demonstração
  useEffect(() => {
    const mockConsultas: Consulta[] = [
      {
        id: '1',
        pacienteId: '1',
        pacienteNome: 'Maria Silva Santos',
        data: '2024-01-15',
        horario: '09:00',
        procedimento: 'Limpeza e profilaxia',
        status: 'agendada',
        observacoes: 'Primeira consulta',
        valor: 150.00
      },
      {
        id: '2',
        pacienteId: '2',
        pacienteNome: 'João Oliveira Costa',
        data: '2024-01-16',
        horario: '14:30',
        procedimento: 'Consulta de rotina',
        status: 'realizada',
        observacoes: 'Paciente em bom estado',
        valor: 200.00
      },
      {
        id: '3',
        pacienteId: '3',
        pacienteNome: 'Ana Paula Ferreira',
        data: '2024-01-17',
        horario: '10:15',
        procedimento: 'Extração de dente',
        status: 'cancelada',
        observacoes: 'Paciente cancelou',
        valor: 300.00
      }
    ];
    setConsultas(mockConsultas);
  }, []);

  const filteredConsultas = consultas.filter(consulta =>
    consulta.pacienteNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    consulta.procedimento.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta consulta?')) {
      setConsultas(consultas.filter(c => c.id !== id));
    }
  };

  const handleDoubleClick = (id: string) => {
    router.push(`/consultas/detalhes/${id}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'agendada':
        return 'bg-blue-100 text-blue-800';
      case 'realizada':
        return 'bg-green-100 text-green-800';
      case 'cancelada':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'agendada':
        return 'Agendada';
      case 'realizada':
        return 'Realizada';
      case 'cancelada':
        return 'Cancelada';
      default:
        return status;
    }
  };

  return (
    <Layout title="Consultas">
      <Head>
        <title>Consultas - GPTeeth.IO</title>
        <meta name="description" content="Gerenciamento de consultas" />
      </Head>
      
      <div className="p-4 lg:p-6">
        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6 mb-4 lg:mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
            <h3 className="text-base lg:text-lg font-semibold text-gray-800">Filtros</h3>
            <Link
              href="/consultas/nova"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center sm:text-left"
            >
              + Nova Consulta
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
                <input
                  type="text"
                  placeholder="Buscar por paciente ou procedimento..."
                  className="w-full px-3 lg:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="text-sm text-gray-600 text-center sm:text-left">
              {filteredConsultas.length} consulta(s) encontrada(s)
            </div>
          </div>
        </div>

        {/* Tabela de Consultas */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-4 lg:px-6 py-4 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h3 className="text-base lg:text-lg font-semibold text-gray-800">Lista de Consultas</h3>
              <p className="text-xs lg:text-sm text-gray-500">💡 Dica: Clique duas vezes em uma linha para ver os detalhes</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Paciente
                  </th>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    Data/Hora
                  </th>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    Procedimento
                  </th>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                    Valor
                  </th>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredConsultas.map((consulta) => (
                  <tr 
                    key={consulta.id} 
                    className="hover:bg-gray-50 cursor-pointer"
                    onDoubleClick={() => handleDoubleClick(consulta.id)}
                  >
                    <td className="px-3 lg:px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{consulta.pacienteNome}</div>
                        <div className="text-xs text-gray-400 sm:hidden">
                          {consulta.data} • {consulta.horario}
                        </div>
                        <div className="text-xs text-gray-400 md:hidden">
                          {consulta.procedimento}
                        </div>
                        <div className="text-xs text-gray-400 lg:hidden">
                          R$ {consulta.valor.toFixed(2)}
                        </div>
                      </div>
                    </td>
                    <td className="px-3 lg:px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                      <div className="text-sm text-gray-900">{consulta.data}</div>
                      <div className="text-sm text-gray-500">{consulta.horario}</div>
                    </td>
                    <td className="px-3 lg:px-6 py-4 hidden md:table-cell">
                      <div className="text-sm text-gray-900">{consulta.procedimento}</div>
                      {consulta.observacoes && (
                        <div className="text-sm text-gray-500">{consulta.observacoes}</div>
                      )}
                    </td>
                    <td className="px-3 lg:px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(consulta.status)}`}>
                        {getStatusText(consulta.status)}
                      </span>
                    </td>
                    <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900 hidden lg:table-cell">
                      R$ {consulta.valor.toFixed(2)}
                    </td>
                    <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                        <Link
                          href={`/consultas/editar/${consulta.id}`}
                          className="text-blue-600 hover:text-blue-900 text-xs sm:text-sm"
                        >
                          Editar
                        </Link>
                        <button
                          onClick={() => handleDelete(consulta.id)}
                          className="text-red-600 hover:text-red-900 text-xs sm:text-sm"
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}