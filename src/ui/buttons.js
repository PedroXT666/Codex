const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

function helpButtons() {
  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('help_study').setLabel('📚 Estudar').setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId('help_programming').setLabel('💻 Programação').setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId('help_github').setLabel('🌐 GitHub').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId('help_resources').setLabel('🧠 Recursos').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId('help_utils').setLabel('⚙ Utilidades').setStyle(ButtonStyle.Secondary)
  );

  return [row];
}

module.exports = { helpButtons };
