const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { errorEmbed, successEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Expulsa um usuário do servidor.')
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
    .addUserOption((option) => option.setName('usuario').setDescription('Usuário a ser expulso').setRequired(true))
    .addStringOption((option) => option.setName('motivo').setDescription('Motivo do kick').setRequired(false)),

  async execute(interaction) {
    if (!interaction.member.permissions.has(PermissionFlagsBits.KickMembers)) {
      return interaction.reply({ embeds: [errorEmbed('Você não tem permissão para expulsar membros.')], ephemeral: true });
    }

    const target = interaction.options.getUser('usuario');
    const reason = interaction.options.getString('motivo') || 'Não informado';
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);
    if (!member) return interaction.reply({ embeds: [errorEmbed('Usuário não encontrado no servidor.')], ephemeral: true });

    await member.kick(reason);
    await interaction.reply({ embeds: [successEmbed(`${target.tag} foi expulso. Motivo: ${reason}`)] });
  }
};
