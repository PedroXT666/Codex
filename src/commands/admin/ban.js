const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { errorEmbed, successEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Bane um usuário do servidor.')
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .addUserOption((option) => option.setName('usuario').setDescription('Usuário a ser banido').setRequired(true))
    .addStringOption((option) => option.setName('motivo').setDescription('Motivo do ban').setRequired(false)),

  async execute(interaction) {
    if (!interaction.member.permissions.has(PermissionFlagsBits.BanMembers)) {
      return interaction.reply({ embeds: [errorEmbed('Você não tem permissão para banir membros.')], ephemeral: true });
    }

    const target = interaction.options.getUser('usuario');
    const reason = interaction.options.getString('motivo') || 'Não informado';
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);
    if (!member) return interaction.reply({ embeds: [errorEmbed('Usuário não encontrado no servidor.')], ephemeral: true });

    await member.ban({ reason });
    await interaction.reply({ embeds: [successEmbed(`${target.tag} foi banido. Motivo: ${reason}`)] });
  }
};
