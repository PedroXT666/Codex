const { baseEmbed } = require('../ui/embeds');
const config = require('../config/config');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member) {
    const channel = member.guild.channels.cache.get(config.welcomeChannelId);
    if (!channel) return;

    const embed = baseEmbed(
      '👋 Bem-vindo ao servidor!',
      `Fala ${member}, seja muito bem-vindo(a)! Use **/ajuda** para conhecer o Pedrin DEV.`
    );

    await channel.send({ embeds: [embed] });
  }
};
