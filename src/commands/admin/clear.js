const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { errorEmbed, successEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Apaga mensagens do canal.')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addIntegerOption((option) =>
      option.setName('quantidade').setDescription('Quantidade de mensagens (1-100)').setRequired(true).setMinValue(1).setMaxValue(100)
    ),

  async execute(interaction) {
    if (!interaction.member.permissions.has(PermissionFlagsBits.ManageMessages)) {
      return interaction.reply({ embeds: [errorEmbed('Você não tem permissão para limpar mensagens.')], ephemeral: true });
    }

    const quantity = interaction.options.getInteger('quantidade');
    await interaction.channel.bulkDelete(quantity, true);
    await interaction.reply({ embeds: [successEmbed(`${quantity} mensagens removidas com sucesso.`)], ephemeral: true });
  }
};
