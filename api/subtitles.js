const { parseConfig } = require('../../lib/config-parser');
const { fetchBestSubtitle } = require('../../lib/subtitle-fetcher');
const { translateSubtitle } = require('../../lib/translator');
const { getCharacterGenders } = require('../../lib/gender-detector');

module.exports = async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  // Parse the URL path manually
  // Expected format: /api/subtitles/{config}/{type}/{id}.json
  const pathParts = req.url.split('/').filter(p => p);
  
  // pathParts should be: ['api', 'subtitles', config, type, 'id.json']
  if (pathParts.length < 5) {
    return res.json({ subtitles: [] });
  }

  const config = pathParts[2];
  const type = pathParts[3];
  const idWithJson = pathParts[4];
  const id = idWithJson.replace('.json', '');

  // Decode user configuration
  let userConfig;
  try {
    userConfig = parseConfig(config);
  } catch (err) {
    console.error('Config parse error:', err);
    return res.json({ subtitles: [] });
  }

  try {
    // Parse IMDb ID and episode info
    const idParts = id.split(':');
    const imdbId = idParts[0];
    const season = idParts[1] || null;
    const episode = idParts[2] || null;

    console.log(`Fetching subtitle for ${type} ${imdbId}${season ? ` S${season}E${episode}` : ''}`);

    // 1. Fetch best subtitle from available sources
    const originalSubtitle = await fetchBestSubtitle({
      imdbId,
      season,
      episode,
      type,
      subdlKey: userConfig.subdl_key,
      opensubsConfig: {
        apiKey: userConfig.opensubs_key,
        username: userConfig.opensubs_user,
        password: userConfig.opensubs_pass
      }
    });

    if (!originalSubtitle) {
      console.log('No subtitle found');
      return res.json({ subtitles: [] });
    }

    console.log('Subtitle fetched successfully, starting translation...');

    // 2. Get character gender context
    const genderContext = await getCharacterGenders(imdbId);

    // 3. Translate with user's API keys
    const translatedSubtitle = await translateSubtitle({
      subtitle: originalSubtitle,
      genderContext,
      apiKeys: {
        gemini: userConfig.gemini,
        gemini_model: userConfig.gemini_model,
        gamma: userConfig.gamma,
        openrouter: userConfig.openrouter
      }
    });

    console.log('Translation completed successfully');

    // 4. Return as base64-encoded data URL (VTT format)
    const subtitleData = Buffer.from(translatedSubtitle).toString('base64');
    
    res.json({
      subtitles: [{
        id: 'ar-translated',
        url: `data:text/vtt;base64,${subtitleData}`,
        lang: 'ara'
      }]
    });

  } catch (error) {
    console.error('Subtitle handler error:', error);
    
    // Return empty array on error
    res.json({ subtitles: [] });
  }
};
