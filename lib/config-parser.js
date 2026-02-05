function parseConfig(encodedConfig) {
  try {
    const decoded = Buffer.from(encodedConfig, 'base64').toString('utf8');
    const config = JSON.parse(decoded);

    // Validate required fields
    if (!config.gemini) {
      throw new Error('Gemini API key is required');
    }

    return {
      gemini: config.gemini,
      gemini_model: config.gemini_model || 'gemini-2.5-flash', // Default to Gemini 2.5 Flash
      gamma: config.gamma || null,
      openrouter: config.openrouter || null,
      subdl_key: config.subdl_key || null,
      opensubs_key: config.opensubs_key || null,
      opensubs_user: config.opensubs_user || null,
      opensubs_pass: config.opensubs_pass || null
    };
  } catch (err) {
    throw new Error('Invalid configuration format');
  }
}

function encodeConfig(config) {
  const configStr = JSON.stringify(config);
  return Buffer.from(configStr).toString('base64');
}

module.exports = {
  parseConfig,
  encodeConfig
};
