# Case Ten Test - Aplicação de Gerenciamento de Tarefas

<div align="center">
  <img src="https://ten.com.br/hs-fs/hubfs/Logo-horizontal-sem-espa%C3%A7o.png?width=330&height=120&name=Logo-horizontal-sem-espa%C3%A7o.png" alt="Ten Company Logo" width="330" height="120" />
</div>

<div align="center">
  
  ![MIT License](https://img.shields.io/badge/License-MIT-green.svg)
  ![React](https://img.shields.io/badge/React-19-blue)
  ![NestJS](https://img.shields.io/badge/NestJS-11-red)
  ![Docker](https://img.shields.io/badge/Docker-Ready-blue)
  
</div>

## 📋 Sobre o Projeto

Este é um projeto fullstack para gerenciamento de tarefas (Todo List) desenvolvido com **NestJS** no backend e **React** no frontend, utilizando **Docker** para containerização e facilitar o deployment.

### 🚀 Tecnologias Utilizadas

**Backend:**
- **NestJS** - Framework Node.js para APIs robustas
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Class Validator & Class Transformer** - Validação e transformação de dados
- **Jest** - Framework de testes
- **PNPM** - Gerenciador de pacotes eficiente

**Frontend:**
- **React 19** - Biblioteca para construção de interfaces
- **TypeScript** - Tipagem estática
- **Vite** - Build tool moderna e rápida
- **TailwindCSS** - Framework CSS utilitário
- **React Query (@tanstack/react-query)** - Gerenciamento de estado servidor
- **React Hook Form** - Gerenciamento de formulários
- **Hello Pangea DnD** - Drag and drop para reordenação de tarefas
- **Jest & Testing Library** - Framework de testes

**DevOps:**
- **Docker & Docker Compose** - Containerização
- **Nginx** - Servidor web e proxy reverso
- **Multi-stage builds** - Otimização de imagens Docker

## 🏗️ Arquitetura do Projeto

```
case-ten-test/
├── compose.yml                   # Orquestração dos containers
├── docker/                       # Configurações Docker
│   ├── nestjs/Dockerfile         # Dockerfile do backend
│   ├── reactjs/Dockerfile        # Dockerfile do frontend
│   └── nginx/nginx.conf          # Configuração do Nginx
└── applications/
    ├── backend/                  # API NestJS
    │   ├── src/
    │   │   ├── core/             # Lógica de negócio
    │   │   │   ├── entities/     # Entidades base
    │   │   │   ├── task/         # Módulo de tarefas
    │   │   │   └── erros/        # Tratamento de erros
    │   │   ├── infrastructure/   # Camada de infraestrutura
    │   │   │   └── repositories/ # Repositórios (in-memory)
    │   │   └── presentation/     # Camada de apresentação
    │   │       ├── http/         # Controllers HTTP
    │   │       └── modules/      # Módulos NestJS
    │   └── __tests__/           # Testes unitários
    └── front/                    # Aplicação React
        ├── src/
        │   ├── components/       # Componentes reutilizáveis
        │   │   ├── badge/
        │   │   ├── button/
        │   │   ├── dialog/
        │   │   ├── icons/
        │   │   ├── input/
        │   │   ├── task-modal/
        │   │   └── todo-card/
        │   ├── hooks/           # Custom hooks
        │   ├── pages/           # Páginas da aplicação
        │   ├── services/        # Serviços de API
        │   └── types/           # Definições de tipos TypeScript
        └── __tests__/           # Testes unitários
```

### 🎯 Funcionalidades

- ✅ Criar novas tarefas
- ✅ Editar tarefas existentes
- ✅ Excluir tarefas
- ✅ Alterar status das tarefas (Todo, In Progress, Done)
- ✅ Reordenar tarefas por drag and drop
- ✅ Interface responsiva
- ✅ Busca e filtragem de tarefas
- ✅ Testes unitários no frontend e backend

## 🐳 Executando com Docker

### Pré-requisitos

- **Docker** (versão 20.10+)
- **Docker Compose** (versão 2.0+)

### 🚀 Iniciando a aplicação

1. **Clone o repositório:**
```bash
git clone <repository-url>
cd case-ten-test
```

2. **Execute a aplicação com Docker Compose:**
```bash
docker-compose up --build
```

3. **Acesse a aplicação:**
   - **Frontend:** http://localhost:3001
   - **Backend API:** http://localhost:3001/api/tasks

### 🔧 Comandos Docker Úteis

**Iniciar em modo detached (background):**
```bash
docker-compose up -d --build
```

**Parar todos os containers:**
```bash
docker-compose down
```

**Rebuild apenas um serviço:**
```bash
docker-compose up --build tasks-app-api    # Backend
docker-compose up --build tasks-nginx      # Frontend
```

**Ver logs dos containers:**
```bash
docker-compose logs -f                     # Todos os serviços
docker-compose logs -f tasks-app-api       # Apenas backend
docker-compose logs -f tasks-nginx         # Apenas frontend
```

**Executar comandos dentro dos containers:**
```bash
# Backend
docker exec -it tasks-app-api /bin/sh

# Executar testes no backend
docker exec tasks-app-api pnpm run test

# Executar testes no frontend
docker exec tasks-nginx pnpm run test
```

## 🏗️ Detalhes da Arquitetura Docker

### Rede Docker
- **tasks-app-network:** Rede personalizada que conecta todos os containers
- Permite comunicação interna entre backend e frontend
- Isolamento da aplicação do host

### Containers

#### 1. **tasks-app-api** (Backend)
- **Imagem:** Node.js 22 Alpine
- **Porta interna:** 3000
- **Build:** Multi-stage (builder + runner)
- **Gerenciador:** PNPM
- **Processo:** Build TypeScript → Executar com Node.js

#### 2. **tasks-nginx** (Frontend + Proxy)
- **Imagem:** Nginx Alpine
- **Porta externa:** 3001
- **Build:** Multi-stage (React build + Nginx)
- **Funcionalidades:**
  - Serve arquivos estáticos do React
  - Proxy reverso para API (`/api/tasks` → backend:8000)
  - Configuração SPA (Single Page Application)

### 🔄 Proxy Reverso

O Nginx está configurado para:
- Servir o frontend React na raiz (`/`)
- Fazer proxy das chamadas API (`/api/tasks` → `http://tasks-app-api:8000/tasks`)
- Suportar roteamento SPA (fallback para `index.html`)

## 🧪 Executando Testes

### Testes do Backend
```bash
# Dentro do container
docker exec tasks-app-api pnpm run test

# Com cobertura
docker exec tasks-app-api pnpm run test:cov

# Em modo watch
docker exec tasks-app-api pnpm run test:watch
```

### Testes do Frontend
```bash
# Dentro do container (se aplicável)
docker exec tasks-nginx pnpm run test

# Ou localmente (após instalar dependências)
cd applications/front
pnpm install
pnpm run test
```

## 🛠️ Desenvolvimento Local (Sem Docker)

Se preferir executar localmente para desenvolvimento:

### Backend
```bash
cd applications/backend
pnpm install
pnpm run start:dev  # Modo watch
```

### Frontend
```bash
cd applications/front
pnpm install
pnpm run dev        # Servidor de desenvolvimento Vite
```

## 📝 API Endpoints

### Tarefas
- `GET /tasks` - Listar todas as tarefas
- `POST /tasks` - Criar nova tarefa
- `PUT /tasks/:id` - Atualizar tarefa
- `DELETE /tasks/:id` - Excluir tarefa

### Exemplo de Payload
```json
{
  "title": "Minha tarefa",
  "description": "Descrição da tarefa",
  "status": "todo",
  "index": 0
}
```

## 🚀 Deploy em Produção

Para deploy em produção, considere:

1. **Variáveis de ambiente** para configurações sensíveis
2. **Volume persistence** se adicionar banco de dados
3. **SSL/HTTPS** com certificados
4. **Health checks** nos containers
5. **Logging** centralizado
6. **Monitoramento** de recursos

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.