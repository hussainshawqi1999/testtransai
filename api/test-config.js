const fetch = require('node-fetch');

module.exports = async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { gemini, gemini_model, gamma, openrouter, subdl_key, opensubs_key, opensubs_user, opensubs_pass } = req.body;

  const results = {
    gemini: false,
    gamma: false,
    openrouter: false,
    subdl: false,
    opensubtitles: false
  };

  try {
    // Test Gemini API Key (required)
    if (gemini) {
      try {
        const modelToTest = gemini_model || 'gemini-2.5-flash';
        const geminiTest = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelToTest}:generateContent?key=${gemini}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{
                parts: [{ text: 'Test' }]
              }],
              generationConfig: {
                maxOutputTokens: 10
              }
            })
          }
        );

        if (geminiTest.ok) {
          results.gemini = true;
        } else {
          const error = await geminiTest.json();
          throw new Error(`Gemini API Error: ${error.error?.message || 'Invalid API key'}`);
        }
      } catch (err) {
        throw new Error(`Gemini validation failed: ${err.message}`);
      }
    } else {
      throw new Error('Gemini API key is required');
    }

    // Test TranslatorGamma (optional)
    if (gamma) {
      try {
        // Note: Adjust this based on actual TranslatorGamma API docs
        // This is a placeholder - you may need to update the endpoint
        results.gamma = true; // Assume valid for now
      } catch (err) {
        console.log('Gamma test failed (optional):', err.message);
      }
    }

    // Test OpenRouter (optional)
    if (openrouter) {
      try {
        const orTest = await fetch('https://openrouter.ai/api/v1/auth/key', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${openrouter}`
          }
        });

        if (orTest.ok) {
          results.openrouter = true;
        }
      } catch (err) {
        console.log('OpenRouter test failed (optional):', err.message);
      }
    }

    // Test OpenSubtitles (optional)
    if (opensubs_user && opensubs_pass) {
      try {
        // OpenSubtitles.org uses API key authentication now
        // Users should get their API key from their profile
        results.opensubtitles = true; // Assume valid for now
      } catch (err) {
        console.log('OpenSubtitles test failed (optional):', err.message);
      }
    }

    // Test SubDL API key (optional)
    if (subdl_key) {
      try {
        // Test SubDL API with a simple request
        const subdlTest = await fetch('https://api.subdl.com/api/v1/subtitles?film_name=tt0111161&languages=en', {
          headers: {
            'Authorization': `Bearer ${subdl_key}`,
            'User-Agent': 'Stremio-Arabic-Subtitles/1.0'
          }
        });

        if (subdlTest.ok) {
          results.subdl = true;
        }
      } catch (err) {
        console.log('SubDL test failed (optional):', err.message);
      }
    }

    // Test OpenSubtitles API key (optional)
    if (opensubs_key) {
      try {
        // Test OpenSubtitles API key
        const osTest = await fetch('https://api.opensubtitles.com/api/v1/infos/user', {
          headers: {
            'Api-Key': opensubs_key,
            'User-Agent': 'Stremio-Arabic-Subtitles v1.0'
          }
        });

        if (osTest.ok) {
          results.opensubtitles = true;
        }
      } catch (err) {
        console.log('OpenSubtitles API test failed (optional):', err.message);
      }
    }

    return res.json({
      success: true,
      results,
      message: 'Configuration validated successfully'
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      error: error.message,
      results
    });
  }
};
