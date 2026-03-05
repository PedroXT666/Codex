# Pedrin DEV 🤖

Bot completo para Discord focado em estudantes de **Sistemas de Informação** e **programação**, com arquitetura modular, MongoDB, comandos slash, embeds modernas, botões, modal e sistemas de estudo.

## ✅ Stack

- Node.js
- Discord.js v14
- dotenv
- mongoose + MongoDB
- chalk
- dayjs
- fs / path
- axios

## 📁 Estrutura

```bash
PedrinDEV/
├── src/
│   ├── commands/
│   │   ├── admin/
│   │   ├── study/
│   │   ├── dev/
│   │   └── util/
│   ├── events/
│   ├── handlers/
│   ├── systems/
│   ├── ui/
│   ├── config/
│   ├── database/models/
│   └── index.js
├── .env
├── package.json
└── README.md
```

## ⚙️ Configuração

Crie e configure o arquivo `.env`:

```env
TOKEN_DISCORD=seu_token_aqui
CLIENT_ID=seu_client_id_aqui
GUILD_ID=opcional_guild_id
MONGO_URI=sua_connection_string_mongodb
WELCOME_CHANNEL_ID=id_do_canal_de_boas_vindas
```

## 🚀 Instalação e execução

```bash
npm install
npm run start
```

Para registrar os comandos slash manualmente:

```bash
npm run deploy
```

## 🎯 Funcionalidades

- Sistema completo de comandos slash
- `/ajuda` com central interativa + botões
- Sistema de estudos com `/pomodoro`, `/estudar`, `/roadmap`, `/ranking`, `/leaderboard`
- Sistema dev com `/github`, `/stack`, `/docs`, `/desafio`, `/links`
- Sistema de recursos com `/recursos`
- Sistema de moderação com `/ban`, `/kick`, `/clear`
- Sistema de utilidades com `/ping`, `/userinfo`, `/serverinfo`
- Modal interativo para envio de desafio
- Cooldown anti-spam por usuário/comando
- Logs coloridos (INFO, ERROR, SUCCESS, WARNING)
- Persistência de estudo em MongoDB
- XP e nível por sessão de estudo
- Evento `guildMemberAdd` com mensagem de boas-vindas

## 🧠 Como funciona o sistema de estudo

1. Usuário executa `/pomodoro`.
2. Bot inicia ciclo de 25 minutos.
3. Ao concluir, salva sessão em `StudySession`.
4. Atualiza o `User` com:
   - `studyTime += 25`
   - `xp += 25`
   - `level = floor(xp / 100) + 1`
5. Ranking e leaderboard são atualizados com base nesses dados.

## 🔐 Segurança e robustez

- Verificação de permissões para moderação.
- Tratamento de exceções globais.
- Tratamento de erro em interações.
- Cooldown para proteção contra spam.

---

Feito com foco em organização, escalabilidade e padrão profissional para comunidades de devs.
