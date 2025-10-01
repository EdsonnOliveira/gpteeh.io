import Head from 'next/head';
import Layout from '../components/Layout';
import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function Suporte() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Olá! Sou o assistente virtual do GPTeeth.IO. Como posso ajudá-lo hoje?',
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simular resposta da IA
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateAIResponse(inputMessage),
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Procedimentos
    if (message.includes('procedimento') || message.includes('coberto')) {
      return 'O sistema oferece diversos procedimentos odontológicos, incluindo: limpeza, restaurações, extrações, tratamento de canal, próteses e cirurgias. Para verificar se um procedimento específico está coberto, consulte a tabela de procedimentos ou entre em contato com a coordenação odontológica.';
    }
    
    // Cartão
    if (message.includes('cartão') || message.includes('número')) {
      return 'O cartão é obrigatório para atendimento. O número do cartão deve ser informado no cadastro do paciente. Se o paciente não possui cartão, oriente-o a procurar uma unidade de saúde para emissão. O cartão é gratuito e válido em todo o território nacional.';
    }
    
    // Filas e agendamento
    if (message.includes('fila') || message.includes('espera') || message.includes('agendamento')) {
      return 'O sistema gerencia automaticamente as filas de atendimento. Para agendar uma consulta, acesse "Consultas" > "Nova Consulta". O sistema mostrará os horários disponíveis e permitirá o agendamento conforme a disponibilidade da agenda.';
    }
    
    // Consultas
    if (message.includes('consulta') || message.includes('agendar')) {
      return 'Para agendar uma consulta: 1) Acesse "Consultas" no menu, 2) Clique em "Nova Consulta", 3) Selecione o paciente (ou cadastre um novo), 4) Escolha data, horário e procedimento, 5) Adicione observações se necessário. O sistema validará automaticamente a disponibilidade.';
    }
    
    // Pacientes
    if (message.includes('paciente') || message.includes('cadastrar')) {
      return 'Para cadastrar um paciente: 1) Acesse "Pacientes" no menu, 2) Clique em "Novo Paciente", 3) Preencha os dados obrigatórios (nome, CPF, cartão), 4) Adicione informações de contato e endereço, 5) Salve o cadastro. O sistema validará automaticamente o CPF e cartão.';
    }
    
    // Relatórios
    if (message.includes('relatório') || message.includes('relatórios')) {
      return 'Os relatórios estão em "Relatórios" no menu. Você pode gerar: relatórios de consultas por período, procedimentos mais realizados, estatísticas de pacientes, relatórios financeiros e relatórios oficiais. Todos podem ser exportados em PDF ou Excel.';
    }
    
    // Dashboard
    if (message.includes('dashboard') || message.includes('início') || message.includes('estatística')) {
      return 'O dashboard mostra: total de pacientes cadastrados, consultas do dia, faturamento mensal, taxa de ocupação da agenda, gráficos de consultas por mês e lista de consultas recentes. É atualizado em tempo real.';
    }
    
    // Problemas técnicos
    if (message.includes('sistema') || message.includes('problema') || message.includes('erro') || message.includes('bug')) {
      return 'Para problemas técnicos: 1) Tente atualizar a página (botão no cabeçalho), 2) Verifique sua conexão com a internet, 3) Limpe o cache do navegador, 4) Se o problema persistir, entre em contato com o suporte técnico através do email: suporte@gpteeth.io';
    }
    
    // Procedimentos odontológicos
    if (message.includes('procedimento') || message.includes('tratamento') || message.includes('cirurgia')) {
      return 'O sistema suporta diversos procedimentos: limpeza, restaurações, extrações, tratamento de canal, próteses, implantes, cirurgias, ortodontia e periodontia. Cada procedimento tem códigos específicos e valores associados.';
    }
    
    // FAQ
    if (message.includes('faq') || message.includes('perguntas frequentes')) {
      return '📋 **Perguntas Frequentes - GPTeeth.IO**\n\n**1. Como agendar uma consulta?**\nAcesse "Consultas" > "Nova Consulta" e preencha os dados.\n\n**2. Quais procedimentos o sistema cobre?**\nLimpeza, restaurações, extrações, tratamento de canal, próteses e cirurgias.\n\n**3. É obrigatório o cartão?**\nSim, o cartão é obrigatório para todos os atendimentos.\n\n**4. Como gerar relatórios?**\nAcesse "Relatórios" no menu e escolha o tipo desejado.\n\n**5. O sistema é seguro?**\nSim, possui backup automático e criptografia de dados.\n\nPrecisa de mais informações sobre algum tópico específico?';
    }
    
    // Ajuda geral
    if (message.includes('ajuda') || message.includes('como usar') || message.includes('tutorial')) {
      return 'O GPTeeth.IO é um sistema completo para gestão odontológica. Principais funcionalidades: Dashboard (visão geral), Pacientes (cadastro e gestão), Consultas (agendamento), Relatórios (análises) e este Chat IA (suporte). Precisa de ajuda específica com alguma funcionalidade?';
    }
    
    // Informações sobre o sistema
    if (message.includes('sistema único de saúde')) {
      return 'O sistema oferece atendimento odontológico em todo o Brasil. Este sistema gerencia consultas, procedimentos e relatórios conforme as diretrizes estabelecidas. Todos os procedimentos são registrados e podem ser auditados conforme necessário.';
    }
    
    // Backup e segurança
    if (message.includes('backup') || message.includes('segurança') || message.includes('dados')) {
      return 'O sistema possui backup automático diário e criptografia de dados. Todas as informações são armazenadas de forma segura e seguem as diretrizes de proteção de dados. Os dados são auditados regularmente para garantir a integridade.';
    }
    
    return 'Entendi sua pergunta. O GPTeeth.IO é um sistema completo para gestão odontológica. Posso ajudá-lo com: agendamento de consultas, cadastro de pacientes, geração de relatórios, informações sobre procedimentos, cartão, filas de atendimento e muito mais. Como posso ajudá-lo especificamente?';
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <Layout title="Suporte / Chat IA">
      <Head>
        <title>Suporte / Chat IA - GPTeeth.IO</title>
        <meta name="description" content="Chat com assistente virtual do GPTeeth.IO" />
      </Head>
      
      <div className="flex flex-col h-full">
        {/* Header do Chat */}
        <div className="bg-white border-b border-gray-200 p-3 lg:p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 lg:w-6 lg:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base lg:text-lg font-semibold text-gray-800">Assistente Virtual</h3>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <p className="text-xs lg:text-sm text-green-600 font-medium">Online agora</p>
                  </div>
                  <span className="text-xs lg:text-sm text-gray-400 hidden sm:inline">•</span>
                  <p className="text-xs lg:text-sm text-gray-500">Especializado em GPTeeth.IO</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setInputMessage('FAQ - Perguntas Frequentes')}
                className="px-3 py-1 text-xs bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
              >
                FAQ
              </button>
              <button
                onClick={() => setInputMessage('Procedimentos cobertos')}
                className="px-3 py-1 text-xs bg-green-50 text-green-600 rounded-full hover:bg-green-100 transition-colors"
              >
Sistema
              </button>
            </div>
          </div>
        </div>

        {/* Área de Mensagens */}
        <div className="flex-1 overflow-y-auto p-3 lg:p-4 space-y-3 lg:space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs sm:max-w-sm lg:max-w-md px-3 lg:px-4 py-2 rounded-lg ${
                  message.isUser
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-800 shadow-sm border border-gray-200'
                }`}
              >
                <div className="text-sm whitespace-pre-line">
                  {message.text.split('\n').map((line, index) => {
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return (
                        <div key={index} className="font-semibold mt-2 first:mt-0">
                          {line.replace(/\*\*/g, '')}
                        </div>
                      );
                    }
                    if (line.startsWith('📋') || line.startsWith('**')) {
                      return (
                        <div key={index} className="font-semibold text-blue-600 mt-2 first:mt-0">
                          {line.replace(/\*\*/g, '').replace('📋', '')}
                        </div>
                      );
                    }
                    if (line.startsWith('**') && line.includes('**')) {
                      const parts = line.split('**');
                      return (
                        <div key={index} className="mt-1">
                          <span className="font-semibold">{parts[1]}</span>
                          {parts[2]}
                        </div>
                      );
                    }
                    return (
                      <div key={index} className={line.trim() ? 'mt-1' : ''}>
                        {line}
                      </div>
                    );
                  })}
                </div>
                <p className={`text-xs mt-2 ${
                  message.isUser ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white text-gray-800 shadow-sm border border-gray-200 px-4 py-2 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Área de Input */}
        <div className="bg-white border-t border-gray-200 p-3 lg:p-4">
          <div className="flex space-x-2 lg:space-x-3">
            <div className="flex-1">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite sua mensagem..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm lg:text-base"
                rows={1}
                style={{ minHeight: '40px', maxHeight: '120px' }}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              className="px-3 lg:px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
          
          {/* Sugestões Rápidas */}
          <div className="mt-2 lg:mt-3">
            <p className="text-xs text-gray-500 mb-2">Sugestões:</p>
            <div className="flex flex-wrap gap-1 lg:gap-2">
              {[
                'Como agendar uma consulta?',
                'Quais procedimentos o sistema cobre?',
                'Como cadastrar um paciente?',
                'Como gerar relatórios?',
                'Informações sobre cartão',
                'Como funciona o sistema de filas?'
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setInputMessage(suggestion)}
                  className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
