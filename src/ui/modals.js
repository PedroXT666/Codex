const { ActionRowBuilder, ModalBuilder, TextInputBuilder, TextInputStyle } = require('discord.js');

function challengeModal() {
  const modal = new ModalBuilder()
    .setCustomId('challenge_submit')
    .setTitle('Desafio de Programação');

  const answerInput = new TextInputBuilder()
    .setCustomId('challenge_answer')
    .setLabel('Explique sua solução em poucas linhas')
    .setStyle(TextInputStyle.Paragraph)
    .setRequired(true)
    .setMaxLength(500);

  modal.addComponents(new ActionRowBuilder().addComponents(answerInput));

  return modal;
}

module.exports = { challengeModal };
