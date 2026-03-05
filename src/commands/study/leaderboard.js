const { SlashCommandBuilder } = require('discord.js');
const User = require('../../database/models/User');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder().setName('leaderboard').setDescription('Mostra leaderboard de XP (top 10).'),
  async execute(interaction) {
    const users = await User.find().sort({ xp: -1 }).limit(10);

    const lines = users.length
      ? users.map((u, i) => `**${i + 1}.** ${u.username} — ${u.xp} XP (Lv.${u.level})`).join('\n')
      : 'Nenhum dado de XP registrado ainda.';

    const embed = baseEmbed('📈 Leaderboard de XP', lines);
    await interaction.reply({ embeds: [embed] });
  }
};
