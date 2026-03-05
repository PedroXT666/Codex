const { EmbedBuilder } = require('discord.js');
const config = require('../config/config');

function baseEmbed(title, description, color = config.colors.primary) {
  return new EmbedBuilder()
    .setTitle(title)
    .setDescription(description)
    .setColor(color)
    .setTimestamp();
}

function errorEmbed(description) {
  return baseEmbed('❌ Erro', description, config.colors.error);
}

function successEmbed(description) {
  return baseEmbed('✅ Sucesso', description, config.colors.success);
}

function helpEmbed() {
  return baseEmbed(
    'Central Pedrin DEV',
    'Assistente para estudantes de programação e Sistemas de Informação.'
  )
    .addFields(
      { name: '📚 Estudos', value: 'Pomodoro, roadmap, ranking e dicas práticas.' },
      { name: '💻 Programação', value: 'GitHub, stack recomendada e documentação.' },
      { name: '🧠 Recursos', value: 'Plataformas importantes para evoluir.' },
      { name: '⚙️ Utilidades', value: 'Ping, info de usuário e info do servidor.' }
    )
    .setFooter({ text: 'Pedrin DEV • Estude e evolua todos os dias' });
}

module.exports = {
  baseEmbed,
  errorEmbed,
  successEmbed,
  helpEmbed
};
