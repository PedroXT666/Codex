const { SlashCommandBuilder } = require('discord.js');
const dayjs = require('dayjs');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('Mostra informações de um usuário.')
    .addUserOption((option) => option.setName('usuario').setDescription('Usuário alvo').setRequired(false)),
  async execute(interaction) {
    const user = interaction.options.getUser('usuario') || interaction.user;
    const member = await interaction.guild.members.fetch(user.id);

    const embed = baseEmbed('👤 User Info', `Informações de ${user.tag}`)
      .addFields(
        { name: 'ID', value: user.id },
        { name: 'Conta criada em', value: dayjs(user.createdAt).format('DD/MM/YYYY HH:mm') },
        { name: 'Entrou no servidor em', value: dayjs(member.joinedAt).format('DD/MM/YYYY HH:mm') }
      )
      .setThumbnail(user.displayAvatarURL());

    await interaction.reply({ embeds: [embed] });
  }
};
