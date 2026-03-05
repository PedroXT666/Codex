require('dotenv').config();

module.exports = {
  token: process.env.TOKEN_DISCORD,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,
  mongoUri: process.env.MONGO_URI,
  welcomeChannelId: process.env.WELCOME_CHANNEL_ID,
  colors: {
    primary: '#5865F2',
    secondary: '#2B2D31',
    success: '#57F287',
    error: '#ED4245',
    warning: '#FEE75C'
  },
  cooldownSeconds: 8
};
