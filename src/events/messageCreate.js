const { baseEmbed } = require('../ui/embeds');

module.exports = {
  name: 'messageCreate',
  async execute(message) {
    if (message.author.bot) return;

    if (message.content.toLowerCase() === '!pedrin') {
      const embed = baseEmbed('🤖 Pedrin DEV', 'Estou online! Use **/ajuda** para abrir a central de comandos.');
      await message.reply({ embeds: [embed] });
    }
  }
};
