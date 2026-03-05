const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder().setName('docs').setDescription('Mostra links úteis de documentações oficiais.'),
  async execute(interaction) {
    const embed = baseEmbed('📚 Documentações', 'Links indispensáveis para backend e JavaScript.')
      .addFields(
        { name: 'Node.js', value: 'https://nodejs.org/docs/latest/api/' },
        { name: 'Discord.js', value: 'https://discordjs.guide/' },
        { name: 'Mongoose', value: 'https://mongoosejs.com/docs/' },
        { name: 'MDN', value: 'https://developer.mozilla.org/' }
      );

    await interaction.reply({ embeds: [embed] });
  }
};
