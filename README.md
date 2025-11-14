# 📅 Agenda Frontend

Uma aplicação para gerenciar seus compromissos e eventos. Com uma interface responsiva, você pode criar, visualizar, editar e excluir compromissos de forma simples e eficiente.

## 🎯 Sobre o Projeto

A **Agenda Frontend** é uma aplicação web desenvolvida para facilitar o gerenciamento de compromissos pessoais e profissionais. A aplicação oferece:

- 🔐 **Autenticação** com criação de conta e login seguro
- ✅ **Criação de compromissos** com título, descrição e data/hora
- 📆 **Visualização em calendário** interativo com destaque para datas com compromissos
- 🔍 **Busca e filtros** por título e intervalo de datas
- ✏️ **Edição e exclusão** de compromissos existentes

## 🚀 Tecnologias Utilizadas

- **React + Vite**
- **TypeScript**
- **Tailwind CSS**
- **Shadcn/ui**
- **Formik**
- **Yup**
- **Axios**

## 🛠️ Como Foi Desenvolvido

### Arquitetura do Projeto

O projeto segue uma estrutura organizada e escalável:

```
src/
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Componentes UI do shadcn
│   ├── header.tsx      # Cabeçalho da aplicação
│   ├── footer.tsx      # Rodapé da aplicação
│   ├── pagination.tsx  # Componente de paginação
│   ├── edit-commitment-drawer.tsx  # Componente de drawer para edição
│   └── delete-commitment-modal.tsx # Componente de modal para exclusão
├── pages/              # Páginas principais
│   ├── agenda.tsx      # Página de visualização da agenda
│   ├── commitment.tsx  # Página de criação de compromissos
│   ├── login.tsx       # Página de login
│   └── register-account.tsx  # Página de criação de conta
├── router/             # Configuração de rotas
│   ├── routes.tsx
│   └── private-route.tsx  # Rota protegida para autenticação
├── context/            # Contextos React
│   └── auth-context.tsx    # Contexto de autenticação
├── schema/             # Schemas de validação (Yup)
│   ├── commitment.schema.ts
│   ├── login.schema.ts
│   └── register-account.schema.ts
├── services/           # Serviços de API
│   └── api.ts
├── types/              # Tipos TypeScript
│   ├── login-types.ts
│   └── register-account-types.ts
└── utils/              # Funções utilitárias
    └── masks.ts        # Formatação de datas
```

### Principais Funcionalidades Implementadas

#### 1. **Página de Agenda** (`/`)
- Calendário interativo com seleção de intervalo de datas
- Listagem de compromissos com paginação
- Busca por título em tempo real
- Destaque visual para datas que possuem compromissos
- Ações de edição e exclusão com confirmação

## Tela de agenda no desktop e filtrando por range de datas e paginação
<img width="1440" height="859" alt="Screenshot 2025-11-13 at 16 15 00" src="https://github.com/user-attachments/assets/cc944756-7a6a-4b39-8a49-b0ec6f5e5bb3" />
<img width="1440" height="853" alt="Screenshot 2025-11-13 at 16 23 28" src="https://github.com/user-attachments/assets/5b8524a7-dc6d-4544-8545-0209c339f1e3" />
<img width="1440" height="857" alt="Screenshot 2025-11-13 at 16 27 50" src="https://github.com/user-attachments/assets/3649eb13-a60f-4ccb-a5f4-1c6bc15cb0bd" />

## Tela de agenda no mobile e filtrando por range de datas
<img width="407" height="794" alt="Screenshot 2025-11-13 at 16 22 10" src="https://github.com/user-attachments/assets/8751bf74-a8a4-4fdb-ac80-47f80f7a202a" />
<img width="411" height="798" alt="Screenshot 2025-11-13 at 16 15 24" src="https://github.com/user-attachments/assets/90267ed3-4201-4895-83f7-e9f4f15f789b" />
<img width="396" height="787" alt="Screenshot 2025-11-13 at 16 15 38" src="https://github.com/user-attachments/assets/a233ca6c-8230-400b-be42-21a9ac9a7d1d" />

## Editar compromisso
<img width="1440" height="860" alt="Screenshot 2025-11-13 at 16 28 25" src="https://github.com/user-attachments/assets/3514c694-f93c-46b9-9f8b-67a11ea586d0" />
<img width="1440" height="862" alt="Screenshot 2025-11-13 at 16 35 30" src="https://github.com/user-attachments/assets/039e0ad0-9a45-4914-b9eb-cef050ffc0fa" />
<img width="408" height="791" alt="Screenshot 2025-11-13 at 16 17 07" src="https://github.com/user-attachments/assets/787c1575-84ef-4a39-9455-46265c2c1312" />

## Excluir compromisso
<img width="1440" height="860" alt="Screenshot 2025-11-13 at 16 28 45" src="https://github.com/user-attachments/assets/5661fbfd-cacd-41fd-ad25-3d50f0c85346" />
<img width="1440" height="863" alt="Screenshot 2025-11-13 at 16 29 26" src="https://github.com/user-attachments/assets/09bc0f1a-dc7e-4ed1-a6b8-b54c2339647b" />
<img width="415" height="795" alt="Screenshot 2025-11-13 at 16 18 33" src="https://github.com/user-attachments/assets/f7cbfe97-156c-47a2-9e66-e2e349c873cd" />

## Filtro por título
<img width="419" height="807" alt="Screenshot 2025-11-13 at 16 22 43" src="https://github.com/user-attachments/assets/f4c46ab8-2ae2-4904-8e19-624c879495e6" />
<img width="1440" height="861" alt="Screenshot 2025-11-13 at 17 11 12" src="https://github.com/user-attachments/assets/4205758e-3ad0-440e-9149-0f09b935e202" />


#### 2. **Página de Compromissos** (`/compromisso`)
- Formulário completo com validação em tempo real
- Campos: Título, Descrição e Data/Hora
- Feedback visual de erros de validação
- Notificações de sucesso/erro ao criar compromissos

#### 3. **Criação de Conta** (`/criar-conta`)
- Formulário de registro com validação em tempo real
- Campos: Nome, E-mail, Senha e Confirmação de Senha
- Visualização/ocultação de senha com ícones
- Feedback visual de erros de validação
- Notificações de sucesso/erro ao criar conta
- Redirecionamento automático para login após criação bem-sucedida

**Validações da Criação de Conta:**
- **Nome**: Campo obrigatório
- **E-mail**: Campo obrigatório e deve ser um e-mail válido
- **Senha**: Campo obrigatório com mínimo de 6 caracteres
- **Confirmação de Senha**: Campo obrigatório e deve ser igual à senha informada

## Tela de criar conta desktop
<img width="1440" height="859" alt="Screenshot 2025-11-13 at 22 35 23" src="https://github.com/user-attachments/assets/dc75f242-bb4c-4b6d-a193-0047d001caab" />

## Tela de criar conta mobile
<img width="418" height="792" alt="Screenshot 2025-11-13 at 22 35 06" src="https://github.com/user-attachments/assets/322a9b65-f11c-41ad-b308-e8a0040c2b9e" />

#### 4. **Login** (`/`)
- Formulário de autenticação com validação em tempo real
- Campos: E-mail e Senha
- Visualização/ocultação de senha com ícones
- Feedback visual de erros de validação
- Notificações de sucesso/erro ao fazer login
- Armazenamento de token e ID do usuário no localStorage
- Redirecionamento automático para agenda após login bem-sucedido
- Link para criação de conta caso o usuário não tenha uma

**Validações do Login:**
- **E-mail**: Campo obrigatório e deve ser um e-mail válido
- **Senha**: Campo obrigatório com mínimo de 6 caracteres

## Tela de login desktop
<img width="1440" height="863" alt="Screenshot 2025-11-13 at 22 35 16" src="https://github.com/user-attachments/assets/a45b5a6c-9924-402a-9b34-c2f06d1f03a4" />

## Tela de login mobile
<img width="390" height="790" alt="Screenshot 2025-11-13 at 22 34 56" src="https://github.com/user-attachments/assets/0ad73e12-03ae-4ab3-b5a1-ac3187ab1d5f" />

## Funcionalidade de logout no header desktop e visualização da tela quando não tem nenhum compromisso encontrado.
<img width="1440" height="861" alt="Screenshot 2025-11-13 at 22 33 40" src="https://github.com/user-attachments/assets/e6053d7c-ff6b-49e9-a476-941a8fe024b0" />

## Funcionalidade de logout no header mobile visualização da tela quando não tem nenhum compromisso encontrado.
<img width="427" height="803" alt="Screenshot 2025-11-13 at 22 34 14" src="https://github.com/user-attachments/assets/f956add4-6c5b-45ff-b434-ecaab5ea4592" />

### Validação de Formulários

O projeto utiliza **Formik** para gerenciar o estado dos formulários e **Yup** para validação:

- Validação em tempo real conforme o usuário digita
- Mensagens de erro claras e específicas
- Prevenção de submissão com dados inválidos
- Feedback visual imediato

## Validação de campos obrigatórios
<img width="1440" height="865" alt="Screenshot 2025-11-13 at 16 05 47" src="https://github.com/user-attachments/assets/18047a47-be49-4eb9-bff2-03ed6177924e" />

## Cadastrando um compromisso
<img width="1438" height="862" alt="Screenshot 2025-11-13 at 16 08 23" src="https://github.com/user-attachments/assets/890151ef-fb5a-4853-9196-798cb0e58e9d" />
<img width="444" height="811" alt="Screenshot 2025-11-13 at 16 10 07" src="https://github.com/user-attachments/assets/e728315b-4b13-4c70-bad4-ca0401dcc7d2" />

## 📦 Instalação e Uso

### Pré-requisitos

- Node.js (versão 20.19+ or 22.12+)
- npm

### Passos para Instalação

1. Clone o repositório:
```bash
git clone https://github.com/danilobarros3/agenda-frontend
cd agenda-frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Crie um arquivo .env e coloque a rota da API

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

5. Acesse a aplicação no navegador:
```
http://localhost:5173
```

## 🔄 Fluxo de Dados

1. O usuário preenche o formulário na página de compromissos
2. Formik gerencia o estado do formulário
3. Yup valida os dados antes do envio
4. Axios envia os dados para a API
5. Notificações toast informam o resultado da operação
6. A lista de compromissos é atualizada automaticamente

## 📝 Licença

Este projeto está sob a licença especificada no arquivo `LICENSE`.

## 👨‍💻 Autor

Danilo Barros

