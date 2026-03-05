const logger = require('../systems/logger');

module.exports = {
  name: 'clientReady',
  once: true,
  execute(client) {
    logger.success('Pedrin DEV está online!');
    client.user.setActivity('ajudando estudantes 🚀');
  }
};
