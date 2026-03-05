const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../../ui/embeds');

const challenges = [
  'Crie uma API REST com rota de autenticação JWT.',
  'Implemente um cache em memória para reduzir chamadas externas.',
  'Construa um sistema de fila para envio de e-mails assíncronos.'
];

module.exports = {
  data: new SlashCommandBuilder().setName('desafio').setDescription('Receba um desafio de programação aleatório.'),
  async execute(interaction) {
    const challenge = challenges[Math.floor(Math.random() * challenges.length)];
    const embed = baseEmbed('🧩 Desafio do Dia', challenge)
      .addFields({ name: 'Dica', value: 'Publique sua solução no GitHub e compartilhe no servidor.' });
    await interaction.reply({ embeds: [embed] });
  }
};
