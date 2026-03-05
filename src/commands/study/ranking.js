const { SlashCommandBuilder } = require('discord.js');
const User = require('../../database/models/User');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder().setName('ranking').setDescription('Mostra ranking de estudo (top 10).'),
  async execute(interaction) {
    const users = await User.find().sort({ studyTime: -1 }).limit(10);

    const lines = users.length
      ? users.map((u, i) => `**${i + 1}.** ${u.username} — ${u.studyTime} min (Lv.${u.level})`).join('\n')
      : 'Nenhum dado de estudo registrado ainda.';

    const embed = baseEmbed('🏆 Ranking de Estudo', lines);
    await interaction.reply({ embeds: [embed] });
  }
};
