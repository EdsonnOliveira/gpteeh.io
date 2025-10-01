# GPTeeth.IO - Sistema de Gestão Odontológica

Sistema completo de gestão odontológica com funcionalidades de gerenciamento de pacientes, consultas, relatórios e autenticação.

## 🚀 Funcionalidades Implementadas

### ✅ Sistema de Acesso Direto
- Acesso direto ao sistema sem autenticação
- Interface simplificada e intuitiva
- Navegação fluida entre páginas

### ✅ Dashboard Principal
- Visão geral das estatísticas
- Cards com métricas importantes
- Gráficos de consultas por mês
- Lista de consultas recentes

### ✅ Gerenciamento de Pacientes
- Cadastro completo de pacientes
- Busca por nome, CPF ou cartão
- Edição e exclusão de pacientes
- Status ativo/inativo
- Dados integrados

### ✅ Gerenciamento de Consultas
- Agendamento de consultas
- Diferentes tipos de procedimentos
- Status: agendada, realizada, cancelada
- Controle de valores
- Observações detalhadas

### ✅ Relatórios e Estatísticas
- Relatórios completos do sistema
- Gráficos de consultas por mês
- Procedimentos mais comuns
- Estatísticas detalhadas
- Exportação em PDF e Excel

### ✅ Interface Responsiva
- Design moderno com Tailwind CSS
- Layout responsivo
- Navegação intuitiva
- Componentes reutilizáveis

## 🛠️ Tecnologias Utilizadas

- **Next.js 15** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **React Hooks** - Gerenciamento de estado

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd gpteeth.io
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

4. Acesse o sistema em: `http://localhost:3000`

## 📱 Como Usar

### 1. Acesso
- Acesse a página inicial
- Você será redirecionado automaticamente para o dashboard

### 2. Dashboard
- Visualize estatísticas gerais
- Acompanhe consultas recentes
- Navegue entre as seções do sistema

### 3. Pacientes
- Clique em "Pacientes" no menu lateral
- Use o botão "+ Novo Paciente" para cadastrar
- Busque pacientes por nome, CPF ou cartão
- Edite ou exclua pacientes conforme necessário

### 4. Consultas
- Acesse a seção "Consultas"
- Agende novas consultas
- Acompanhe o status das consultas
- Gerencie procedimentos e valores

### 5. Relatórios
- Visualize relatórios completos
- Use filtros por data
- Exporte relatórios em PDF ou Excel
- Analise estatísticas detalhadas

## 🏗️ Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   └── Layout.tsx      # Layout principal
├── pages/              # Páginas da aplicação
│   ├── api/           # API routes
│   ├── dashboard.tsx  # Dashboard principal
│   ├── login.tsx      # Página de login
│   ├── pacientes.tsx  # Gerenciamento de pacientes
│   ├── consultas.tsx  # Gerenciamento de consultas
│   └── relatorios.tsx # Relatórios
├── styles/            # Estilos globais
└── types/             # Definições de tipos
```

## 🔧 Configuração Adicional

### Banco de Dados
O sistema atualmente usa dados mockados. Para implementar um banco de dados real:

1. Configure Prisma ou outro ORM
2. Crie as migrações necessárias
3. Implemente as APIs de CRUD
4. Substitua os dados mockados

### Autenticação
Para configurar autenticação real:

1. Configure provedores OAuth (Google, Facebook, etc.)
2. Implemente registro de usuários
3. Configure roles e permissões
4. Integre com banco de dados

## 📊 Funcionalidades do Sistema

O sistema foi desenvolvido com as seguintes funcionalidades:

- **Cartão:** Integração com números do cartão
- **Procedimentos:** Lista de procedimentos disponíveis
- **Relatórios Oficiais:** Relatórios compatíveis com padrões estabelecidos
- **Gestão de Filas:** Controle de agendamentos e filas
- **Auditoria:** Rastreamento de todas as operações

## 🚀 Deploy

Para fazer deploy em produção:

1. Configure as variáveis de ambiente
2. Configure o banco de dados
3. Execute o build de produção:
```bash
npm run build
npm start
```

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais e de demonstração.

## 🤝 Contribuição

Para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Abra um Pull Request

## 📞 Suporte

Para suporte ou dúvidas, entre em contato através dos canais oficiais do projeto.

---

**Desenvolvido com ❤️ para a odontologia**# gpteeth.io
# gpteeh.io
