const crypto = require('crypto');

module.exports = function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  const { config } = req.query;

  // Decode and validate user configuration
  let userConfig;
  try {
    const decoded = Buffer.from(config, 'base64').toString('utf8');
    userConfig = JSON.parse(decoded);
    
    if (!userConfig.gemini) {
      throw new Error('Invalid configuration: Gemini API key required');
    }
  } catch (err) {
    return res.status(400).json({ 
      error: 'Invalid configuration',
      message: 'Please regenerate your addon URL from the configuration page'
    });
  }

  // Generate unique addon ID based on config hash
  const configHash = crypto
    .createHash('md5')
    .update(config)
    .digest('hex')
    .substring(0, 8);

  const manifest = {
    id: `com.arabic-subtitles.${configHash}`,
    version: '1.0.0',
    name: 'Arabic Subtitle Translator',
    description: 'Auto-translates subtitles to gender-aware Arabic using AI',
    
    logo: 'https://via.placeholder.com/256x256/667eea/ffffff?text=AR',
    background: 'https://via.placeholder.com/1920x1080/667eea/ffffff?text=Arabic+Subtitles',
    
    resources: ['subtitles'],
    types: ['movie', 'series'],
    
    catalogs: [],
    
    idPrefixes: ['tt'],
    
    behaviorHints: {
      configurable: false,
      configurationRequired: false
    }
  };

  res.json(manifest);
};
