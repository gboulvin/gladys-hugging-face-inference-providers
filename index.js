// -----------------------------------------------------------------------------
// Entry point: Hugging Face Inference Providers as the AI provider of Gladys
// (manifest `type: "ai"`). Gladys relays OpenAI-compatible chat completion
// requests; src/huggingface.js forwards them to the Hugging Face router.
// -----------------------------------------------------------------------------

import { GladysIntegration, logger } from '@gladysassistant/integration-sdk';
import { normalizeConfig } from './src/config.js';
import { chatCompletion } from './src/huggingface.js';

const gladys = new GladysIntegration();

let config = normalizeConfig();

gladys.onAiChat(async (request) => {
  logger.info(`onAiChat <- purpose=${request.purpose ?? 'chat'}`);
  // A throw is reported to the user by Gladys (no silent fallback).
  return chatCompletion(request, config);
});

async function reportStatus() {
  if (config.api_key) {
    await gladys.setConnectionStatus(true);
  } else {
    await gladys.setConnectionStatus(false, {
      en: 'Enter your Hugging Face access token in the configuration.',
      fr: "Saisissez votre jeton d'accès Hugging Face dans la configuration.",
      de: 'Geben Sie Ihr Hugging-Face-Zugriffstoken in der Konfiguration ein.',
      es: 'Introduzca su token de acceso de Hugging Face en la configuración.',
    });
  }
}

gladys.onConfigUpdated(async (newConfig) => {
  logger.info('onConfigUpdated -> new configuration received');
  config = normalizeConfig(newConfig);
  await reportStatus();
});

gladys.on('connected', async () => {
  try {
    config = normalizeConfig(await gladys.getConfig());
    await reportStatus();
  } catch (err) {
    logger.error('Post-connection initialization failed', err);
  }
});

gladys.handleShutdown((signal) => {
  logger.info(`Received ${signal} -> graceful shutdown`);
});

logger.info('Starting the Hugging Face Inference integration...');
gladys.connect().catch((err) => {
  logger.error('Initial connection failed', err);
  process.exit(1);
});
