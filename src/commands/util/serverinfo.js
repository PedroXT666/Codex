const { SlashCommandBuilder } = require('discord.js');
const dayjs = require('dayjs');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder().setName('serverinfo').setDescription('Mostra informações do servidor.'),
  async execute(interaction) {
    const { guild } = interaction;
    const embed = baseEmbed('🏠 Server Info', `Dados do servidor **${guild.name}**`)
      .addFields(
        { name: 'Membros', value: `${guild.memberCount}`, inline: true },
        { name: 'Canais', value: `${guild.channels.cache.size}`, inline: true },
        { name: 'Criado em', value: dayjs(guild.createdAt).format('DD/MM/YYYY'), inline: true }
      )
      .setThumbnail(guild.iconURL());

    await interaction.reply({ embeds: [embed] });
  }
};
