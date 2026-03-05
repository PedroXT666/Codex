const chalk = require('chalk');

const now = () => new Date().toISOString();

const logger = {
  info: (message) => console.log(chalk.blue(`[INFO ${now()}] ${message}`)),
  success: (message) => console.log(chalk.green(`[SUCCESS ${now()}] ${message}`)),
  warning: (message) => console.log(chalk.yellow(`[WARNING ${now()}] ${message}`)),
  error: (message) => console.error(chalk.red(`[ERROR ${now()}] ${message}`))
};

module.exports = logger;
