const fs = require('fs');
const path = require('path');
const { Client, Collection, GatewayIntentBits, Partials } = require('discord.js');
const config = require('./config/config');
const logger = require('./systems/logger');
const { connectDatabase } = require('./systems/database');
const CooldownManager = require('./systems/cooldown');
const eventHandler = require('./handlers/eventHandler');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildMembers],
  partials: [Partials.Channel]
});

client.commands = new Collection();
client.cooldowns = new CooldownManager(config.cooldownSeconds);

function loadCommands() {
  const commandsPath = path.join(__dirname, 'commands');
  const folders = fs.readdirSync(commandsPath);

  for (const folder of folders) {
    const files = fs.readdirSync(path.join(commandsPath, folder)).filter((file) => file.endsWith('.js'));
    for (const file of files) {
      const command = require(path.join(commandsPath, folder, file));
      client.commands.set(command.data.name, command);
    }
  }

  logger.info(`${client.commands.size} comandos carregados.`);
}

process.on('unhandledRejection', (error) => logger.error(`Unhandled Rejection: ${error.message}`));
process.on('uncaughtException', (error) => logger.error(`Uncaught Exception: ${error.message}`));

(async () => {
  await connectDatabase();
  loadCommands();
  eventHandler(client);

  if (!config.token) {
    logger.error('TOKEN_DISCORD não configurado no .env');
    return;
  }

  client.login(config.token);
})();
