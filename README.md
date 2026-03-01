# Landing Page Full-Stack (React + Express)

Projeto completo de uma Landing Page profissional para **captação de leads para um curso de programação**, com front-end em React (Vite + Tailwind) e back-end em Node.js/Express.

## Estrutura do projeto

- `frontend/`: aplicação React com layout responsivo e formulário de conversão.
- `backend/`: API Express com rota para recebimento de leads.

## Pré-requisitos

- Node.js 18+
- npm 9+

## Instalação

Na raiz do projeto:

```bash
npm install
```

## Como rodar front-end e back-end simultaneamente

Na raiz do projeto:

```bash
npm run dev
```

Serviços iniciados:

- Front-end: `http://localhost:5173`
- Back-end: `http://localhost:3333`

## Scripts úteis

```bash
npm run dev:frontend
npm run dev:backend
npm run build
```

## Funcionalidades implementadas

### Front-end

- Hero section com CTA e scroll suave para o formulário.
- Seção de benefícios com 3 cards e ícones (Lucide React).
- Prova social com grade de depoimentos.
- Formulário com validação em tempo real para Nome, E-mail e WhatsApp.
- Integração com a API `POST /api/leads`.

### Back-end

- Rota `POST /api/leads` para receber os dados do formulário.
- Validação de campos obrigatórios e formato de e-mail.
- Simulação de persistência com array em memória.
- Resposta JSON de sucesso com os dados do lead.
- CORS configurado para o front-end em `http://localhost:5173`.
