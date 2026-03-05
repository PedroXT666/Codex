const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { helpEmbed } = require('../../ui/embeds');
const { helpButtons } = require('../../ui/buttons');

module.exports = {
  data: new SlashCommandBuilder().setName('ajuda').setDescription('Abre a central interativa do Pedrin DEV.'),
  async execute(interaction) {
    const challengeRow = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('open_challenge_modal')
        .setStyle(ButtonStyle.Success)
        .setLabel('🚀 Enviar desafio')
    );

    await interaction.reply({ embeds: [helpEmbed()], components: [...helpButtons(), challengeRow] });
  }
};
