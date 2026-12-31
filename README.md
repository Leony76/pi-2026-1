# 🏥 Projeto Check-In Med

Sistema de gerenciamento de espaços médicos e agendamento de atendimentos, desenvolvido para facilitar a administração de clínicas, profissionais da saúde, pacientes e salas disponíveis para locação.

O **Check-In Med** permite que profissionais da saúde encontrem e reservem espaços para realizar seus atendimentos, enquanto empresas responsáveis pelos estabelecimentos podem administrar suas salas, acompanhar a movimentação de clientes e visualizar informações financeiras.

O sistema possui interfaces específicas para dois tipos de usuários: **Profissional** e **Enterprise (Administrador)**.

Disponível para navegadores em dispositivos móveis e desktop.

---

## 📋 Funcionalidades

### 🔐 Autenticação e cadastro

- Login utilizando e-mail e senha.
- Cadastro de novos profissionais.
- Validação dos dados informados durante o cadastro.
- Cadastro com as seguintes informações:
  - Nome completo;
  - Especialidade;
  - CRM/CRP;
  - E-mail;
  - Senha;
  - Confirmação de senha.

**Especialidades disponíveis:**
- Medicina geral;
- Psicologia;
- Dermatologia;
- Pediatria;
- Ortopedia.

### 👨‍⚕️ Perfil Profissional

O profissional possui acesso a uma interface própria, permitindo administrar seus atendimentos e reservas.

**Funcionalidades:**

- Visualização das salas disponíveis para locação.
- Consulta das características e valores de cada sala.
- Reserva de salas por dia, semana ou mês.
- Seleção de datas através de calendário.
- Visualização dos horários e reservas realizados.
- Acompanhamento dos pacientes cadastrados.
- Consulta ao histórico de pacientes.
- Visualização de informações pessoais e profissionais.
- Edição dos dados do perfil.
- Alteração de senha.
- Visualização de informações financeiras relacionadas às reservas.

### 🏢 Perfil Enterprise (Administrador)

O perfil Enterprise possui acesso ao painel administrativo da empresa, permitindo gerenciar os espaços disponibilizados para locação.

**Funcionalidades:**

- Visualização do painel geral da empresa.
- Consulta da quantidade total de salas.
- Acompanhamento das salas disponíveis e ocupadas.
- Visualização das entradas e saídas de profissionais.
- Gerenciamento dos profissionais cadastrados.
- Consulta dos clientes ativos e históricos.
- Gerenciamento dos valores e preços de locação.
- Acompanhamento das receitas por sala.
- Consulta da receita total.
- Cadastro de novas salas.
- Edição das informações das salas.
- Remoção de salas.
- Controle de disponibilidade para locação.

### 🏥 Gerenciamento de salas

As salas possuem informações específicas para facilitar a escolha e o gerenciamento dos espaços.

**Informações disponíveis:**
- Nome da sala;
- Andar;
- Área em metros quadrados;
- Disponibilidade de climatização;
- Status de disponibilidade;
- Imagem ilustrativa;
- Valores de locação.

**Modalidades de locação:**
- Por dia;
- Por semana;
- Por mês.

### 👥 Gerenciamento de pacientes

O profissional pode cadastrar pacientes para organizar seus atendimentos.

**Informações necessárias:**
- Nome completo;
- E-mail (opcional);
- Telefone;
- Data do atendimento;
- Observações (opcional).

Também é possível consultar os pacientes ativos e o histórico de atendimentos.

### 💳 Pagamentos e valores

O sistema apresenta uma etapa de pagamento para as reservas de salas.

**Formas de pagamento disponibilizadas na interface:**
- Cartão de crédito;
- PIX;
- Boleto bancário.

O profissional pode consultar os valores referentes às reservas, enquanto o Enterprise possui acesso às informações de receitas e preços das salas.

---

## 🖥️ Telas do sistema

As imagens abaixo representam as principais interfaces do Check-In Med.

> Observação: as imagens devem ser adicionadas ao repositório na pasta `docs/images`, utilizando os nomes indicados abaixo.

### 👨‍⚕️ Interface do Profissional

| Tela | Descrição |
|---|---|
| Início | Visualização das salas disponíveis e seus respectivos valores. |
| Horários | Consulta das reservas e horários ativos. |
| Pacientes | Gerenciamento dos pacientes cadastrados e histórico. |
| Perfil | Informações profissionais, dados da conta e atividades. |
| Reserva de sala | Consulta das características da sala e seleção da modalidade de locação. |
| Pagamento | Resumo da reserva e escolha da forma de pagamento. |

### 🏢 Interface Enterprise

| Tela | Descrição |
|---|---|
| Painel | Visão geral da empresa, salas e movimentações. |
| Clientes | Consulta dos profissionais cadastrados, ativos e históricos. |
| Valores | Gerenciamento de receitas e preços das salas. |
| Gerenciar salas | Cadastro, edição, remoção e controle de disponibilidade dos espaços. |

---

## 🛠️ Tecnologias utilizadas

### Frontend — Mobile

- React Native;
- Expo SDK 54;
- TypeScript;
- Expo Router;
- NativeWind;
- Tailwind CSS;
- React Hook Form;
- Zod;
- React Navigation;
- React Native Calendars;
- Expo Secure Store;
- React Native SVG.

### Backend

- Node.js;
- TypeScript;
- Express 5;
- Prisma ORM;
- PostgreSQL;
- JSON Web Token (JWT);
- Bcrypt;
- Nodemailer;
- Helmet;
- Express Rate Limit;
- CORS.

### Banco de dados e infraestrutura

- PostgreSQL;
- PostgreSQL Replication (Master/Slave);
- Docker;
- Docker Compose;
- Traefik.

### Testes

- Vitest;
- Supertest.

---

## 📁 Estrutura do projeto

```text
projeto-check-in-med/
│
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── seed.js
│   ├── src/
│   ├── Dockerfile
│   ├── package.json
│   └── ...
│
├── mobile/
│   ├── app/
│   ├── assets/
│   ├── components/
│   ├── constants/
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── Dockerfile
│   ├── package.json
│   └── ...
│
├── docker/
│   ├── master/
│   │   └── init.sql
│   ├── docker-compose.yml
│   ├── master_data/
│   └── slave_data/
│
├── docs/
│   └── images/
│
├── .env
└── package.json
```

---

## ⚙️ Como executar o projeto

Existem duas maneiras de executar o Check-In Med: utilizando Docker ou configurando os serviços manualmente.

### 📌 Pré-requisitos

**Para execução com Docker:**
- Docker;
- Docker Compose.

**Para execução manual:**
- Node.js;
- npm;
- PostgreSQL.

---

## 🐳 Executando com Docker

### 1. Clone o repositório

```bash
git clone https://github.com/Leony76/pi-2026-1.git

cd pi-2026-1
```

### 2. Configure as variáveis de ambiente

Na raiz do projeto, crie um arquivo `.env`:

```env
# PostgreSQL
POSTGRES_USER=user
POSTGRES_PASSWORD=troque_por_senha_forte
POSTGRES_DB=app

# Replicação PostgreSQL
REPLICATOR_USER=replicator
REPLICATOR_PASSWORD=troque_por_senha_forte_replicator

# Backend
JWT_SECRET=change-me

# SMTP
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=user@example.com
SMTP_PASS=change-me

# Rede local
LOCAL_NETWORK_IP=SEU_IP_LOCAL
EXPO_PUBLIC_API_URL=http://SEU_IP_LOCAL/api
```

Substitua os valores de exemplo pelas configurações correspondentes ao seu ambiente.

Para descobrir o endereço IPv4 da máquina na rede local, utilize:

```bash
ipconfig
```

No Windows, procure pelo endereço IPv4 da conexão utilizada.

### 3. Inicie os containers

Na raiz do projeto, execute:

```bash
docker compose --env-file .env -f docker/docker-compose.yml up -d --build
```

Esse comando realiza a construção das imagens e inicializa os serviços em segundo plano.

O Docker Compose será responsável por iniciar:

| Serviço | Responsabilidade |
|---|---|
| postgres-master | Banco PostgreSQL principal. |
| postgres-slave | Banco PostgreSQL secundário para replicação. |
| api | Backend Express e Prisma. |
| mobile | Aplicação React Native com Expo. |
| traefik | Proxy reverso e roteamento das requisições. |

O backend executa automaticamente as migrations e a seed antes de iniciar o servidor.

### 4. Acesse o sistema

Após a inicialização dos containers:

**Computador:**

```text
http://localhost
```

**Celular:**

```text
http://IP_DA_SUA_MAQUINA
```

O computador e o celular precisam estar conectados à mesma rede local.

O Traefik realiza o direcionamento das requisições para o frontend e para a API.

### 5. Comandos úteis do Docker

Verificar os containers:

```bash
docker compose --env-file .env -f docker/docker-compose.yml ps
```

Visualizar os logs:

```bash
docker compose --env-file .env -f docker/docker-compose.yml logs -f
```

Reconstruir e reiniciar os serviços:

```bash
docker compose --env-file .env -f docker/docker-compose.yml up -d --build --force-recreate
```

Parar os containers:

```bash
docker compose --env-file .env -f docker/docker-compose.yml down
```

> **Importante:** o comando `down` não remove os dados armazenados nos volumes e diretórios persistentes. Evite utilizar `down -v` se desejar preservar os dados do banco.

---

## 💻 Executando sem Docker

Também é possível executar o projeto manualmente, inicializando o banco de dados, o backend e o frontend separadamente.

### 1. Clone o repositório

```bash
git clone https://github.com/Leony76/pi-2026-1.git

cd pi-2026-1
```

### 2. Configure o PostgreSQL

Instale e inicie uma instância do PostgreSQL.

Crie um banco de dados com as informações que serão utilizadas pelo backend.

### 3. Configure o backend

Acesse a pasta:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Configure o arquivo `.env` do backend:

```env
DATABASE_URL="postgresql://user:sua_senha@localhost:5432/app"
JWT_SECRET="sua_chave_secreta"

SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=user@example.com
SMTP_PASS=sua_senha
```

Gere o Prisma Client:

```bash
npm run prisma:generate
```

Execute as migrations:

```bash
npx prisma migrate deploy
```

Execute a seed:

```bash
npm run prisma:seed
```

Inicie o servidor:

```bash
npm run dev
```

O backend estará disponível na porta `3333`.

### 4. Configure o frontend

Em outro terminal, acesse a pasta:

```bash
cd mobile
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env`:

```env
EXPO_PUBLIC_API_URL=http://localhost:3333
```

Para acessar pelo celular, substitua `localhost` pelo endereço IPv4 da máquina:

```env
EXPO_PUBLIC_API_URL=http://SEU_IP_LOCAL:3333
```

Inicie o Expo:

```bash
npx expo start --web
```

A aplicação estará disponível no endereço informado pelo Expo.

Para iniciar no Android ou utilizar o aplicativo Expo Go, execute:

```bash
npx expo start
```

---

## 🧪 Dados de teste

O projeto disponibiliza usuários de teste para facilitar a exploração das funcionalidades.

Para cadastrar os usuários e popular o banco de dados, execute:

```bash
cd backend
npm run prisma:seed
```

| E-mail | Senha | Tipo de usuário |
| :---: | :---: | :---: |
| lucas.almeida@checkinmed.test | 12345678 | PROFESSIONAL |
| marina.souza@checkinmed.test | 12345678 | PROFESSIONAL |
| joao.empresa@checkinmed.test | 12345678 | ENTERPRISE |

## 🧪 Testes

O backend utiliza Vitest e Supertest para execução de testes.

Executar todos os testes:

```bash
cd backend

npm test
```

Executar testes em modo de observação:

```bash
npm run test:watch
```

---

## 📦 Scripts disponíveis

### Backend

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor em desenvolvimento. |
| `npm run build` | Compila o TypeScript. |
| `npm start` | Inicia a aplicação compilada. |
| `npm run prisma:generate` | Gera o Prisma Client. |
| `npm run prisma:migrate` | Executa migrations em desenvolvimento. |
| `npm run prisma:seed` | Executa a seed do banco de dados. |
| `npm test` | Executa os testes. |
| `npm run test:watch` | Executa os testes em modo de observação. |

### Mobile

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o Expo. |
| `npm run web` | Inicia a aplicação para Web. |
| `npm run android` | Inicia a aplicação no Android. |
| `npm run ios` | Inicia a aplicação no iOS. |
| `npm run lint` | Executa a verificação de código. |
| `npm run reset-project` | Executa a redefinição do projeto Expo. |

---

## 🔒 Segurança

O backend utiliza recursos voltados à proteção da aplicação:

- JWT para autenticação;
- Bcrypt para proteção de senhas;
- Helmet para configuração de cabeçalhos HTTP;
- Express Rate Limit para limitação de requisições;
- CORS para controle de acesso entre origens.

As credenciais e configurações sensíveis devem permanecer em arquivos de ambiente e não devem ser enviadas ao repositório.

---

## 👨‍💻 Desenvolvedores

- **Ingrid Sampaio**
- **João Vitor Mendes Lacerda**
- **João Victor Cintra Cavalcante Mariano**
- **Jose Daniel Macêdo Fechine**
- **Leony Leandro Barros**
- **Michel Gomes Pinheiro**
- **Morya Samyak Arrais Benício**
- **Wesley Furtado Pessoa**


GitHub: [@Leony76](https://github.com/Leony76)

**Repositório:** [pi-2026-1](https://github.com/Leony76/pi-2026-1)

Desenvolvido com dedicação para facilitar o gerenciamento de espaços e atendimentos na área da saúde. 🏥

