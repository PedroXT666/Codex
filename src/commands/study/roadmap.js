const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder().setName('roadmap').setDescription('Mostra roadmap de programação recomendado.'),
  async execute(interaction) {
    const embed = baseEmbed('🗺 Roadmap de Programação', 'Trilha sugerida para estudantes.')
      .addFields(
        { name: '1', value: 'Lógica de programação' },
        { name: '2', value: 'Git e GitHub' },
        { name: '3', value: 'JavaScript' },
        { name: '4', value: 'Backend (Node.js + APIs)' },
        { name: '5', value: 'Banco de dados (MongoDB + SQL)' },
        { name: '6', value: 'APIs REST e autenticação' },
        { name: '7', value: 'Projetos reais e deploy' }
      );

    await interaction.reply({ embeds: [embed] });
  }
};
