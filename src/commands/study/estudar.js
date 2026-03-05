const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder().setName('estudar').setDescription('Mostra dicas de estudo e recomendações.'),
  async execute(interaction) {
    const embed = baseEmbed('📘 Study System', 'Estratégias para estudar melhor e manter consistência.')
      .addFields(
        { name: '1) Técnica', value: 'Use ciclos Pomodoro (25/5) e revise ao final do dia.' },
        { name: '2) Recomendação', value: 'Pratique um projeto real por semana com GitHub.' },
        { name: '3) Desafio', value: 'Resolva 1 problema lógico por dia e documente a solução.' }
      );

    await interaction.reply({ embeds: [embed] });
  }
};
