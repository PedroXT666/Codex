const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../../ui/embeds');

module.exports = {
  data: new SlashCommandBuilder().setName('recursos').setDescription('Lista plataformas importantes para devs.'),
  async execute(interaction) {
    const embed = baseEmbed('🧠 Recursos para Devs', 'Plataformas essenciais para estudo e prática.')
      .addFields(
        { name: 'VS Code', value: 'Editor moderno com extensões poderosas para produtividade.' },
        { name: 'GitHub', value: 'Versionamento, portfólio e colaboração em projetos reais.' },
        { name: 'Stack Overflow', value: 'Comunidade para dúvidas técnicas e soluções.' },
        { name: 'MDN Web Docs', value: 'Referência oficial para HTML, CSS e JavaScript.' },
        { name: 'W3Schools', value: 'Tutoriais introdutórios e exemplos rápidos.' }
      );

    await interaction.reply({ embeds: [embed] });
  }
};
