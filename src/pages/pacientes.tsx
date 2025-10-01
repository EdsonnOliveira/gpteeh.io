import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Layout from '../components/Layout';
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

export default function Pacientes() {
  const router = useRouter();
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Dados mockados para demonstração
  useEffect(() => {
    const mockPacientes: Paciente[] = [
      {
        id: '1',
        nome: 'Maria Silva Santos',
        cpf: '123.456.789-00',
        dataNascimento: '1985-03-15',
        telefone: '(11) 99999-9999',
        email: 'maria@email.com',
        endereco: 'Rua das Flores, 123 - São Paulo/SP',
        sus: '123456789012345',
        status: 'ativo'
      },
      {
        id: '2',
        nome: 'João Oliveira Costa',
        cpf: '987.654.321-00',
        dataNascimento: '1990-07-22',
        telefone: '(11) 88888-8888',
        email: 'joao@email.com',
        endereco: 'Av. Paulista, 456 - São Paulo/SP',
        sus: '987654321098765',
        status: 'ativo'
      },
      {
        id: '3',
        nome: 'Ana Paula Ferreira',
        cpf: '456.789.123-00',
        dataNascimento: '1978-12-10',
        telefone: '(11) 77777-7777',
        email: 'ana@email.com',
        endereco: 'Rua Augusta, 789 - São Paulo/SP',
        sus: '456789123456789',
        status: 'inativo'
      }
    ];
    setPacientes(mockPacientes);
  }, []);

  const filteredPacientes = pacientes.filter(paciente =>
    paciente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    paciente.cpf.includes(searchTerm) ||
    paciente.sus.includes(searchTerm)
  );

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este paciente?')) {
      setPacientes(pacientes.filter(p => p.id !== id));
    }
  };

  const handleDoubleClick = (id: string) => {
    router.push(`/pacientes/detalhes/${id}`);
  };

  return (
    <Layout title="Pacientes">
      <Head>
        <title>Pacientes - GPTeeth.IO</title>
        <meta name="description" content="Gerenciamento de pacientes" />
      </Head>
      
      <div className="p-4 lg:p-6">
        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6 mb-4 lg:mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
            <h3 className="text-base lg:text-lg font-semibold text-gray-800">Filtros</h3>
            <Link
              href="/pacientes/novo"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center sm:text-left"
            >
              + Novo Paciente
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
                <input
                  type="text"
                  placeholder="Buscar por nome, CPF ou cartão..."
                  className="w-full px-3 lg:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="text-sm text-gray-600 text-center sm:text-left">
              {filteredPacientes.length} paciente(s) encontrado(s)
            </div>
          </div>
        </div>

        {/* Tabela de Pacientes */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-4 lg:px-6 py-4 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h3 className="text-base lg:text-lg font-semibold text-gray-800">Lista de Pacientes</h3>
              <p className="text-xs lg:text-sm text-gray-500">💡 Dica: Clique duas vezes em uma linha para ver os detalhes</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nome
                  </th>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    CPF
                  </th>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    Cartão
                  </th>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                    Telefone
                  </th>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredPacientes.map((paciente) => (
                  <tr 
                    key={paciente.id} 
                    className="hover:bg-gray-50 cursor-pointer"
                    onDoubleClick={() => handleDoubleClick(paciente.id)}
                  >
                    <td className="px-3 lg:px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{paciente.nome}</div>
                        <div className="text-xs lg:text-sm text-gray-500">{paciente.email}</div>
                        <div className="text-xs text-gray-400 sm:hidden">
                          CPF: {paciente.cpf} • Cartão: {paciente.sus}
                        </div>
                        <div className="text-xs text-gray-400 lg:hidden md:hidden">
                          Tel: {paciente.telefone}
                        </div>
                      </div>
                    </td>
                    <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900 hidden sm:table-cell">
                      {paciente.cpf}
                    </td>
                    <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900 hidden md:table-cell">
                      {paciente.sus}
                    </td>
                    <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900 hidden lg:table-cell">
                      {paciente.telefone}
                    </td>
                    <td className="px-3 lg:px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        paciente.status === 'ativo' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {paciente.status === 'ativo' ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                        <Link
                          href={`/pacientes/editar/${paciente.id}`}
                          className="text-blue-600 hover:text-blue-900 text-xs sm:text-sm"
                        >
                          Editar
                        </Link>
                        <button
                          onClick={() => handleDelete(paciente.id)}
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