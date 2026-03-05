const { SlashCommandBuilder } = require('discord.js');
const dayjs = require('dayjs');
const StudySession = require('../../database/models/StudySession');
const User = require('../../database/models/User');
const { baseEmbed, successEmbed } = require('../../ui/embeds');

module.exports = {
  cooldown: 20,
  data: new SlashCommandBuilder()
    .setName('pomodoro')
    .setDescription('Inicia sessão de estudo de 25 minutos.'),

  async execute(interaction) {
    const startTime = new Date();
    const endTime = dayjs(startTime).add(25, 'minute').toDate();

    await interaction.reply({
      embeds: [baseEmbed('⏱ Pomodoro iniciado', 'Foco total por 25 minutos! Você será recompensado ao final.')],
      ephemeral: true
    });

    setTimeout(async () => {
      try {
        await StudySession.create({
          userId: interaction.user.id,
          startTime,
          endTime,
          durationMinutes: 25
        });

        const xpGain = 25;
        const user = await User.findOneAndUpdate(
          { userId: interaction.user.id },
          {
            $set: { username: interaction.user.username },
            $inc: { studyTime: 25, xp: xpGain }
          },
          { upsert: true, new: true }
        );

        user.level = Math.floor(user.xp / 100) + 1;
        await user.save();

        await interaction.followUp({
          embeds: [successEmbed(`Pomodoro concluído! +25min e +${xpGain} XP. Nível atual: **${user.level}**.`)],
          ephemeral: true
        });
      } catch {
        // ignore on timeout
      }
    }, 25 * 60 * 1000);
  }
};
