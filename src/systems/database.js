const mongoose = require('mongoose');
const config = require('../config/config');
const logger = require('./logger');

async function connectDatabase() {
  if (!config.mongoUri) {
    logger.warning('MONGO_URI não configurado. O bot iniciará sem persistência.');
    return;
  }

  try {
    await mongoose.connect(config.mongoUri);
    logger.success('MongoDB conectado com sucesso.');
  } catch (error) {
    logger.error(`Falha ao conectar no MongoDB: ${error.message}`);
  }
}

module.exports = { connectDatabase };
