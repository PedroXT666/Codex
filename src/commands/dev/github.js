const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder().setName('github').setDescription('Mostra dicas de GitHub e boas práticas.'),
  async execute(interaction) {
    const embed = baseEmbed('🌐 Dicas de GitHub', 'Práticas para se destacar em projetos.')
      .addFields(
        { name: 'Commits', value: 'Faça commits pequenos e descritivos.' },
        { name: 'Branches', value: 'Use feature branches para cada tarefa.' },
        { name: 'README', value: 'Explique objetivo, instalação e uso do projeto.' }
      );

    await interaction.reply({ embeds: [embed] });
  }
};
