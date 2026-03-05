const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder().setName('links').setDescription('Mostra links úteis para backend e estudos.'),
  async execute(interaction) {
    const embed = baseEmbed('🔗 Links Úteis', 'Coleção rápida para estudos contínuos.')
      .addFields(
        { name: 'Roadmap.sh', value: 'https://roadmap.sh/backend' },
        { name: 'Exercism', value: 'https://exercism.org/tracks/javascript' },
        { name: 'freeCodeCamp', value: 'https://www.freecodecamp.org/' }
      );

    await interaction.reply({ embeds: [embed] });
  }
};
