const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder().setName('ping').setDescription('Mostra latência do bot.'),
  async execute(interaction, client) {
    const latency = client.ws.ping;
    const embed = baseEmbed('🏓 Pong!', `Latência atual: **${latency}ms**`);
    await interaction.reply({ embeds: [embed] });
  }
};
