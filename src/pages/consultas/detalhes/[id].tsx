import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Layout from '../../../components/Layout';
import Link from 'next/link';

interface Consulta {
  id: string;
  pacienteId: string;
  pacienteNome: string;
  pacienteCpf: string;
  pacienteTelefone: string;
  data: string;
  horario: string;
  procedimento: string;
  status: 'agendada' | 'realizada' | 'cancelada';
  observacoes: string;
  valor: number;
  dentista: string;
  sala: string;
  duracao: number; // em minutos
  tipoPagamento: 'dinheiro' | 'cartao' | 'pix' | 'sus';
  dataCriacao: string;
  dataAtualizacao: string;
}

interface HistoricoConsulta {
  id: string;
  data: string;
  horario: string;
  procedimento: string;
  status: string;
  observacoes: string;
}

export default function DetalhesConsulta() {
  const router = useRouter();
  const { id } = router.query;
  const [consulta, setConsulta] = useState<Consulta | null>(null);
  const [historico, setHistorico] = useState<HistoricoConsulta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      // Simular busca de dados da consulta
      const mockConsulta: Consulta = {
        id: id as string,
        pacienteId: '1',
        pacienteNome: 'Maria Silva Santos',
        pacienteCpf: '123.456.789-00',
        pacienteTelefone: '(11) 99999-9999',
        data: '2024-01-15',
        horario: '09:00',
        procedimento: 'Limpeza e profilaxia',
        status: 'agendada',
        observacoes: 'Primeira consulta do paciente. Realizar limpeza completa e avaliação geral da saúde bucal. Verificar necessidade de outros procedimentos.',
        valor: 150.00,
        dentista: 'Dr. João Silva',
        sala: 'Sala 1',
        duracao: 60,
        tipoPagamento: 'sus',
        dataCriacao: '2024-01-10T10:30:00Z',
        dataAtualizacao: '2024-01-12T14:20:00Z'
      };

      // Simular histórico de consultas do paciente
      const mockHistorico: HistoricoConsulta[] = [
        {
          id: '1',
          data: '2023-12-15',
          horario: '14:30',
          procedimento: 'Consulta de rotina',
          status: 'realizada',
          observacoes: 'Consulta de retorno, paciente em bom estado'
        },
        {
          id: '2',
          data: '2023-11-20',
          horario: '10:15',
          procedimento: 'Restauração',
          status: 'realizada',
          observacoes: 'Restauração no dente 16, procedimento realizado com sucesso'
        },
        {
          id: '3',
          data: '2023-10-10',
          horario: '16:00',
          procedimento: 'Extração de dente',
          status: 'realizada',
          observacoes: 'Extração do dente 18, pós-operatório sem complicações'
        }
      ];

      setConsulta(mockConsulta);
      setHistorico(mockHistorico);
      setLoading(false);
    }
  }, [id]);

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

  const getTipoPagamentoText = (tipo: string) => {
    switch (tipo) {
      case 'dinheiro':
        return 'Dinheiro';
      case 'cartao':
        return 'Cartão';
      case 'pix':
        return 'PIX';
      case 'sus':
        return 'Cartão';
      default:
        return tipo;
    }
  };

  if (loading) {
    return (
      <Layout title="Detalhes da Consulta">
        <div className="p-6">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!consulta) {
    return (
      <Layout title="Consulta não encontrada">
        <div className="p-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Consulta não encontrada</h1>
            <Link href="/consultas" className="text-blue-600 hover:text-blue-800">
              ← Voltar para lista de consultas
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Detalhes da Consulta">
      <Head>
        <title>Detalhes da Consulta - {consulta.pacienteNome} - GPTeeth.IO</title>
        <meta name="description" content={`Detalhes da consulta de ${consulta.pacienteNome}`} />
      </Head>
      
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link
              href="/consultas"
              className="text-gray-500 hover:text-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <h1 className="text-2xl font-bold text-gray-800">Detalhes da Consulta</h1>
          </div>
          <div className="flex space-x-3">
            <Link
              href={`/consultas/editar/${consulta.id}`}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Editar Consulta
            </Link>
            <Link
              href={`/pacientes/detalhes/${consulta.pacienteId}`}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Ver Paciente
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Informações da Consulta */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Informações da Consulta</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Data e Horário</label>
                  <p className="text-sm text-gray-900">
                    {new Date(consulta.data).toLocaleDateString('pt-BR')} às {consulta.horario}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Status</label>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(consulta.status)}`}>
                    {getStatusText(consulta.status)}
                  </span>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Procedimento</label>
                  <p className="text-sm text-gray-900">{consulta.procedimento}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Duração</label>
                  <p className="text-sm text-gray-900">{consulta.duracao} minutos</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Dentista Responsável</label>
                  <p className="text-sm text-gray-900">{consulta.dentista}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Sala</label>
                  <p className="text-sm text-gray-900">{consulta.sala}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Valor</label>
                  <p className="text-sm text-gray-900 font-semibold">R$ {consulta.valor.toFixed(2)}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Tipo de Pagamento</label>
                  <p className="text-sm text-gray-900">{getTipoPagamentoText(consulta.tipoPagamento)}</p>
                </div>
              </div>
              
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-500 mb-2">Observações</label>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-900">{consulta.observacoes}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Informações do Paciente */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Informações do Paciente</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Nome</label>
                  <p className="text-sm text-gray-900">{consulta.pacienteNome}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">CPF</label>
                  <p className="text-sm text-gray-900">{consulta.pacienteCpf}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Telefone</label>
                  <p className="text-sm text-gray-900">{consulta.pacienteTelefone}</p>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <Link
                    href={`/pacientes/detalhes/${consulta.pacienteId}`}
                    className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center block"
                  >
                    Ver Perfil Completo
                  </Link>
                </div>
              </div>
            </div>

            {/* Informações do Sistema */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Informações do Sistema</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Data de Criação</label>
                  <p className="text-sm text-gray-900">
                    {new Date(consulta.dataCriacao).toLocaleDateString('pt-BR')} às {new Date(consulta.dataCriacao).toLocaleTimeString('pt-BR')}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Última Atualização</label>
                  <p className="text-sm text-gray-900">
                    {new Date(consulta.dataAtualizacao).toLocaleDateString('pt-BR')} às {new Date(consulta.dataAtualizacao).toLocaleTimeString('pt-BR')}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">ID da Consulta</label>
                  <p className="text-sm text-gray-900 font-mono">{consulta.id}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Histórico de Consultas do Paciente */}
        <div className="mt-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Histórico de Consultas do Paciente</h2>
              <span className="text-sm text-gray-500">{historico.length} consulta(s) anterior(es)</span>
            </div>
            
            {historico.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Data/Hora
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Procedimento
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Observações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {historico.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{new Date(item.data).toLocaleDateString('pt-BR')}</div>
                          <div className="text-sm text-gray-500">{item.horario}</div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="text-sm text-gray-900">{item.procedimento}</div>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                            {getStatusText(item.status)}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="text-sm text-gray-900 max-w-xs truncate">{item.observacoes}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhum histórico encontrado</h3>
                <p className="mt-1 text-sm text-gray-500">Este é o primeiro atendimento deste paciente.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
