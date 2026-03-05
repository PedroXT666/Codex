const fs = require('fs');
const path = require('path');
const { REST, Routes } = require('discord.js');
const config = require('../config/config');
const logger = require('../systems/logger');

function collectCommands() {
  const commands = [];
  const commandsDir = path.join(__dirname, '..', 'commands');

  for (const folder of fs.readdirSync(commandsDir)) {
    const folderPath = path.join(commandsDir, folder);
    const files = fs.readdirSync(folderPath).filter((file) => file.endsWith('.js'));
    for (const file of files) {
      const command = require(path.join(folderPath, file));
      commands.push(command.data.toJSON());
    }
  }

  return commands;
}

async function registerCommands() {
  if (!config.token || !config.clientId) {
    logger.warning('TOKEN_DISCORD ou CLIENT_ID ausentes. Deploy de comandos ignorado.');
    return;
  }

  const rest = new REST({ version: '10' }).setToken(config.token);
  const commands = collectCommands();

  const route = config.guildId
    ? Routes.applicationGuildCommands(config.clientId, config.guildId)
    : Routes.applicationCommands(config.clientId);

  await rest.put(route, { body: commands });
  logger.success(`${commands.length} comandos registrados com sucesso.`);
}

module.exports = { collectCommands, registerCommands };

if (require.main === module) {
  registerCommands().catch((error) => logger.error(error.message));
}
