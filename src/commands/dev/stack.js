const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder().setName('stack').setDescription('Mostra uma stack recomendada para backend dev.'),
  async execute(interaction) {
    const embed = baseEmbed('💻 Stack Recomendada', 'Uma stack sólida para evolução profissional.')
      .addFields(
        { name: 'Backend', value: 'Node.js + Express/Fastify' },
        { name: 'Banco de dados', value: 'MongoDB + PostgreSQL' },
        { name: 'Infra', value: 'Docker + GitHub Actions + Render/Vercel' }
      );

    await interaction.reply({ embeds: [embed] });
  }
};
