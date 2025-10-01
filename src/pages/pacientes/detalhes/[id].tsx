import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Layout from '../../../components/Layout';
import Link from 'next/link';

interface Paciente {
  id: string;
  nome: string;
  cpf: string;
  dataNascimento: string;
  telefone: string;
  email: string;
  endereco: string;
  sus: string;
  status: 'ativo' | 'inativo';
}

interface Consulta {
  id: string;
  data: string;
  horario: string;
  procedimento: string;
  status: 'agendada' | 'realizada' | 'cancelada';
  valor: number;
  observacoes: string;
}

export default function DetalhesPaciente() {
  const router = useRouter();
  const { id } = router.query;
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const [consultas, setConsultas] = useState<Consulta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      // Simular busca de dados do paciente
      const mockPaciente: Paciente = {
        id: id as string,
        nome: 'Maria Silva Santos',
        cpf: '123.456.789-00',
        dataNascimento: '1985-03-15',
        telefone: '(11) 99999-9999',
        email: 'maria@email.com',
        endereco: 'Rua das Flores, 123 - São Paulo/SP',
        sus: '123456789012345',
        status: 'ativo'
      };

      // Simular consultas do paciente
      const mockConsultas: Consulta[] = [
        {
          id: '1',
          data: '2024-01-15',
          horario: '09:00',
          procedimento: 'Limpeza e profilaxia',
          status: 'realizada',
          valor: 150.00,
          observacoes: 'Primeira consulta, paciente em bom estado'
        },
        {
          id: '2',
          data: '2024-02-15',
          horario: '14:30',
          procedimento: 'Consulta de rotina',
          status: 'agendada',
          valor: 200.00,
          observacoes: 'Retorno para avaliação'
        },
        {
          id: '3',
          data: '2024-03-15',
          horario: '10:15',
          procedimento: 'Restauração',
          status: 'agendada',
          valor: 300.00,
          observacoes: 'Restauração no dente 16'
        }
      ];

      setPaciente(mockPaciente);
      setConsultas(mockConsultas);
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

  const calcularIdade = (dataNascimento: string) => {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mesAtual = hoje.getMonth();
    const mesNascimento = nascimento.getMonth();
    
    if (mesAtual < mesNascimento || (mesAtual === mesNascimento && hoje.getDate() < nascimento.getDate())) {
      idade--;
    }
    
    return idade;
  };

  if (loading) {
    return (
      <Layout title="Detalhes do Paciente">
        <div className="p-6">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!paciente) {
    return (
      <Layout title="Paciente não encontrado">
        <div className="p-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Paciente não encontrado</h1>
            <Link href="/pacientes" className="text-blue-600 hover:text-blue-800">
              ← Voltar para lista de pacientes
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Detalhes do Paciente">
      <Head>
        <title>Detalhes - {paciente.nome} - GPTeeth.IO</title>
        <meta name="description" content={`Detalhes do paciente ${paciente.nome}`} />
      </Head>
      
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link
              href="/pacientes"
              className="text-gray-500 hover:text-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <h1 className="text-2xl font-bold text-gray-800">Detalhes do Paciente</h1>
          </div>
          <div className="flex space-x-3">
            <Link
              href={`/pacientes/editar/${paciente.id}`}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Editar Paciente
            </Link>
            <Link
              href={`/consultas/nova?paciente=${paciente.id}`}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Nova Consulta
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Informações Pessoais */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Informações Pessoais</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Nome Completo</label>
                  <p className="text-sm text-gray-900">{paciente.nome}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">CPF</label>
                  <p className="text-sm text-gray-900">{paciente.cpf}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Data de Nascimento</label>
                  <p className="text-sm text-gray-900">
                    {new Date(paciente.dataNascimento).toLocaleDateString('pt-BR')} 
                    <span className="text-gray-500 ml-2">({calcularIdade(paciente.dataNascimento)} anos)</span>
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Telefone</label>
                  <p className="text-sm text-gray-900">{paciente.telefone}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Email</label>
                  <p className="text-sm text-gray-900">{paciente.email}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Endereço</label>
                  <p className="text-sm text-gray-900">{paciente.endereco}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Cartão</label>
                  <p className="text-sm text-gray-900">{paciente.sus}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Status</label>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    paciente.status === 'ativo' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {paciente.status === 'ativo' ? 'Ativo' : 'Inativo'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Histórico de Consultas */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Histórico de Consultas</h2>
                <span className="text-sm text-gray-500">{consultas.length} consulta(s)</span>
              </div>
              
              {consultas.length > 0 ? (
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
                          Valor
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Ações
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {consultas.map((consulta) => (
                        <tr key={consulta.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{new Date(consulta.data).toLocaleDateString('pt-BR')}</div>
                            <div className="text-sm text-gray-500">{consulta.horario}</div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="text-sm text-gray-900">{consulta.procedimento}</div>
                            {consulta.observacoes && (
                              <div className="text-sm text-gray-500">{consulta.observacoes}</div>
                            )}
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(consulta.status)}`}>
                              {getStatusText(consulta.status)}
                            </span>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                            R$ {consulta.valor.toFixed(2)}
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                            <Link
                              href={`/consultas/editar/${consulta.id}`}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              Editar
                            </Link>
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
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhuma consulta encontrada</h3>
                  <p className="mt-1 text-sm text-gray-500">Este paciente ainda não possui consultas agendadas.</p>
                  <div className="mt-6">
                    <Link
                      href={`/consultas/nova?paciente=${paciente.id}`}
                      className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    >
                      Agendar primeira consulta
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
