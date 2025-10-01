import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Layout from '../../../components/Layout';

export default function EditarConsulta() {
  const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState({
    pacienteId: '',
    pacienteNome: '',
    data: '',
    horario: '',
    procedimento: '',
    status: 'agendada' as 'agendada' | 'realizada' | 'cancelada',
    observacoes: '',
    valor: 0
  });

  useEffect(() => {
    if (id) {
      // Aqui seria implementada a lógica para buscar os dados da consulta
      // Por enquanto, vamos simular dados
      setFormData({
        pacienteId: '1',
        pacienteNome: 'Maria Silva Santos',
        data: '2024-01-15',
        horario: '09:00',
        procedimento: 'Limpeza e profilaxia',
        status: 'agendada',
        observacoes: 'Primeira consulta',
        valor: 150.00
      });
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui seria implementada a lógica para atualizar a consulta
    console.log('Atualizando consulta:', formData);
    // Redirecionar de volta para a lista de consultas
    router.push('/consultas');
  };

  const handleCancel = () => {
    router.push('/consultas');
  };

  return (
    <Layout title="Editar Consulta">
      <Head>
        <title>Editar Consulta - GPTeeth.IO</title>
        <meta name="description" content="Edição de consulta" />
      </Head>
      
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-gray-800">Editar Consulta</h1>
              <button
                onClick={handleCancel}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome do Paciente *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                    value={formData.pacienteNome}
                    onChange={(e) => setFormData({...formData, pacienteNome: e.target.value})}
                    placeholder="Digite o nome do paciente"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data *
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                    value={formData.data}
                    onChange={(e) => setFormData({...formData, data: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Horário *
                  </label>
                  <input
                    type="time"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                    value={formData.horario}
                    onChange={(e) => setFormData({...formData, horario: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Procedimento *
                  </label>
                  <select
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                    value={formData.procedimento}
                    onChange={(e) => setFormData({...formData, procedimento: e.target.value})}
                  >
                    <option value="">Selecione um procedimento</option>
                    <option value="Consulta de rotina">Consulta de rotina</option>
                    <option value="Limpeza e profilaxia">Limpeza e profilaxia</option>
                    <option value="Extração de dente">Extração de dente</option>
                    <option value="Restauração">Restauração</option>
                    <option value="Tratamento de canal">Tratamento de canal</option>
                    <option value="Implante">Implante</option>
                    <option value="Ortodontia">Ortodontia</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as 'agendada' | 'realizada' | 'cancelada'})}
                  >
                    <option value="agendada">Agendada</option>
                    <option value="realizada">Realizada</option>
                    <option value="cancelada">Cancelada</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Valor (R$) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                    value={formData.valor}
                    onChange={(e) => setFormData({...formData, valor: parseFloat(e.target.value) || 0})}
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Observações
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                  value={formData.observacoes}
                  onChange={(e) => setFormData({...formData, observacoes: e.target.value})}
                  placeholder="Digite observações sobre a consulta..."
                />
              </div>

              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Atualizar Consulta
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
