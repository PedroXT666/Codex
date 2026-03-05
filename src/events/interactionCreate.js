const { baseEmbed, errorEmbed } = require('../ui/embeds');
const { challengeModal } = require('../ui/modals');
const config = require('../config/config');

module.exports = {
  name: 'interactionCreate',
  async execute(interaction, client) {
    try {
      if (interaction.isChatInputCommand()) {
        const command = client.commands.get(interaction.commandName);
        if (!command) return;

        const cooldown = client.cooldowns.check(
          interaction.user.id,
          interaction.commandName,
          command.cooldown || config.cooldownSeconds
        );

        if (cooldown.onCooldown) {
          return interaction.reply({
            embeds: [errorEmbed(`Aguarde ${cooldown.remainingSeconds}s para usar este comando novamente.`)],
            ephemeral: true
          });
        }

        await command.execute(interaction, client);
      }

      if (interaction.isButton()) {
        const map = {
          help_study: baseEmbed('📚 Estudos', 'Use **/pomodoro**, **/estudar** e **/roadmap** para evolução contínua.'),
          help_programming: baseEmbed('💻 Programação', 'Use **/stack**, **/docs** e desafios para praticar todos os dias.'),
          help_github: baseEmbed('🌐 GitHub', 'Crie commits pequenos, README claro e pull requests bem descritos.'),
          help_resources: baseEmbed('🧠 Recursos', 'Use **/recursos** para ver plataformas essenciais de estudo.'),
          help_utils: baseEmbed('⚙ Utilidades', 'Use **/ping**, **/userinfo** e **/serverinfo** para dados rápidos.')
        };

        if (interaction.customId === 'open_challenge_modal') {
          return interaction.showModal(challengeModal());
        }

        if (map[interaction.customId]) {
          return interaction.reply({ embeds: [map[interaction.customId]], ephemeral: true });
        }
      }

      if (interaction.isModalSubmit() && interaction.customId === 'challenge_submit') {
        const answer = interaction.fields.getTextInputValue('challenge_answer');
        const embed = baseEmbed('🏁 Resposta recebida', 'Seu desafio foi enviado com sucesso!')
          .addFields({ name: 'Sua resposta', value: answer.slice(0, 1024) });

        await interaction.reply({ embeds: [embed], ephemeral: true });
      }
    } catch (error) {
      const payload = { embeds: [errorEmbed('Ocorreu um erro inesperado ao processar sua interação.')], ephemeral: true };
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(payload);
      } else {
        await interaction.reply(payload);
      }
    }
  }
};
