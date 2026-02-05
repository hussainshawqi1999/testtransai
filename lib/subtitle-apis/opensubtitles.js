const fetch = require('node-fetch');

async function fetchFromOpenSubtitles({ imdbId, season, episode, type, config }) {
  try {
    // OpenSubtitles.org REST API v1
    const baseUrl = 'https://api.opensubtitles.com/api/v1';

    // Require API key (either from config or default)
    const apiKey = config.apiKey || 'YOUR_DEFAULT_API_KEY'; // Users should provide their own

    // Login to get token (if username/password provided)
    let token = null;
    if (config.username && config.password) {
      const loginResponse = await fetch(`${baseUrl}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Api-Key': apiKey,
          'User-Agent': 'Stremio-Arabic-Subtitles v1.0'
        },
        body: JSON.stringify({
          username: config.username,
          password: config.password
        })
      });

      if (loginResponse.ok) {
        const loginData = await loginResponse.json();
        token = loginData.token;
      }
    }

    // Search for subtitles
    let searchUrl = `${baseUrl}/subtitles?imdb_id=${imdbId.replace('tt', '')}&languages=en`;
    
    if (type === 'series' && season && episode) {
      searchUrl += `&season_number=${season}&episode_number=${episode}`;
    }

    const headers = {
      'Api-Key': apiKey,
      'User-Agent': 'Stremio-Arabic-Subtitles v1.0'
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const searchResponse = await fetch(searchUrl, { headers });

    if (!searchResponse.ok) {
      throw new Error(`OpenSubtitles API error: ${searchResponse.status}`);
    }

    const searchData = await searchResponse.json();

    if (!searchData.data || searchData.data.length === 0) {
      return null;
    }

    // Get the best subtitle (highest rated, most downloaded)
    const subtitle = searchData.data.sort((a, b) => {
      const scoreA = (a.download_count || 0) + (a.ratings || 0) * 100;
      const scoreB = (b.download_count || 0) + (b.ratings || 0) * 100;
      return scoreB - scoreA;
    })[0];

    // Download subtitle
    const downloadResponse = await fetch(`${baseUrl}/download`, {
      method: 'POST',
      headers: {
        ...headers,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        file_id: subtitle.attributes.files[0].file_id
      })
    });

    if (!downloadResponse.ok) {
      throw new Error('Failed to download subtitle');
    }

    const downloadData = await downloadResponse.json();
    
    // Fetch the actual subtitle file
    const subResponse = await fetch(downloadData.link);
    const content = await subResponse.text();

    return {
      source: 'opensubtitles',
      content: content,
      downloads: subtitle.attributes.download_count || 0,
      rating: subtitle.attributes.ratings || 0,
      hearingImpaired: subtitle.attributes.hearing_impaired || false
    };

  } catch (error) {
    console.error('OpenSubtitles fetch error:', error.message);
    throw error;
  }
}

module.exports = {
  fetchFromOpenSubtitles
};
