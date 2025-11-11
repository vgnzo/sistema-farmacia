# 🏥 Sistema de Gestão para Farmácia

Sistema fullstack completo para gestão farmacêutica com módulos integrados para funcionários, produtos, clientes e pedidos.

## 🚀 Funcionalidades

### 📋 Módulos Principais
- **👨‍⚕️ Gestão de Funcionários** - Cadastro completo com CPF, salário e dados pessoais
- **💊 Controle de Produtos** - Gestão de estoque com controle de validade
- **👥 Cadastro de Clientes** - Registro de clientes com dados completos
- **📦 Sistema de Pedidos** - Processo completo de vendas integrado

### ✨ Características Técnicas
- ✅ Interface moderna e responsiva
- ✅ Validações de dados robustas (CPF, campos obrigatórios)
- ✅ Integridade referencial no banco de dados
- ✅ Tratamento de erros personalizado
- ✅ Design system próprio com CSS variables
- ✅ Operações CRUD completas

## 🛠️ Stack Tecnológica

### **Backend**
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MySQL** - Banco de dados relacional
- **CORS** - Middleware para requisições cross-origin

### **Frontend**
- **JavaScript Vanilla** - Lógica de aplicação
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização avançada com Grid/Flexbox
- **Design System** - Cores e componentes consistentes

### **Arquitetura**
- **REST API** - Arquitetura de APIs
- **MVC Pattern** - Organização de código
- **Single Page Application** - Navegação fluida

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js (v14 ou superior)
- MySQL (v5.7 ou superior)
- NPM ou Yarn

### Passos para execução

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/sistema-farmacia.git
cd sistema-farmacia
Instale as dependências

bash
npm install
Configure o banco de dados

sql
-- Execute o script SQL para criar o banco e tabelas
CREATE DATABASE farmacia;
USE farmacia;
-- (Tabelas serão criadas automaticamente pela aplicação)
Configure as variáveis de ambiente

bash
# Crie um arquivo .env com:
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=farmacia
PORT=5000
Execute a aplicação

bash
node server.js
Acesse o sistema

text
http://localhost:5000
🗂️ Estrutura do Projeto
text
sistema-farmacia/
├── server.js              # Servidor principal
├── db.js                  # Configuração do banco
├── index.html             # Dashboard principal
├── funcionario/           # Módulo de funcionários
│   └── index.html
├── produtos/              # Módulo de produtos
│   └── index.html
├── clientes/              # Módulo de clientes
│   └── index.html
├── pedidos/               # Módulo de pedidos
│   └── index.html
└── package.json
🔌 API Endpoints
Funcionários
GET /api/funcionario - Listar todos

POST /api/funcionario - Criar novo

PUT /api/funcionario/:id - Atualizar

DELETE /api/funcionario/:id - Excluir (com verificação de pedidos)

Produtos
GET /api/produtos - Listar produtos

POST /api/produtos - Cadastrar produto

PUT /api/produtos/:id - Atualizar produto

DELETE /api/produtos/:id - Excluir produto

Clientes
GET /api/clientes - Listar clientes

POST /api/clientes - Cadastrar cliente

PUT /api/clientes/:id - Atualizar cliente

DELETE /api/clientes/:id - Excluir cliente

Pedidos
GET /api/pedidos - Listar pedidos

POST /api/pedidos - Criar pedido

PUT /api/pedidos/:id - Atualizar pedido

DELETE /api/pedidos/:id - Excluir pedido

🎨 Interface
Design System
Cores Primárias: Azul (#0066cc), Verde (#00a859), Laranja (#ff6b35)

Tipografia: Segoe UI, sistema

Layout: Grid CSS responsivo

Componentes: Cards, tabelas, formulários consistentes

Responsividade
📱 Mobile First

💻 Tablets e Desktops

🖥️ Telas grandes

🚧 Desafios e Soluções
🔍 Problemas Resolvidos
Integridade Referencial - Implementação de verificações antes de exclusões

Validação de CPF - Algoritmo completo de validação

Tratamento de Erros - Mensagens amigáveis para usuários

Consistência de Dados - Validações no frontend e backend

⚡ Otimizações
Queries SQL eficientes

Interface com feedback imediato

Formatação automática de campos (CPF, valores)

📈 Próximas Implementações
Autenticação e autorização de usuários

Relatórios e dashboard analítico

Sistema de notificações

Backup automático

Deploy em nuvem

👨‍💻 Desenvolvido por
[Seu Nome] - [Seu LinkedIn/GitHub]

