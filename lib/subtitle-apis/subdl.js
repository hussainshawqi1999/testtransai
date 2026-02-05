const fetch = require('node-fetch');

async function fetchFromSubDL({ imdbId, season, episode, type, apiKey }) {
  try {
    // SubDL API endpoint
    const baseUrl = 'https://api.subdl.com/api/v1/subtitles';
    
    // Build query parameters
    let url = `${baseUrl}?film_name=${imdbId}&languages=en`;
    
    if (type === 'series' && season && episode) {
      url += `&season_number=${season}&episode_number=${episode}`;
    }

    const headers = {
      'User-Agent': 'Stremio-Arabic-Subtitles/1.0'
    };

    // Add API key if provided
    if (apiKey) {
      headers['Authorization'] = `Bearer ${apiKey}`;
    }

    const response = await fetch(url, { headers });

    if (!response.ok) {
      throw new Error(`SubDL API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.subtitles || data.subtitles.length === 0) {
      return null;
    }

    // Get the best subtitle
    const subtitle = data.subtitles[0];

    // Download subtitle file
    const downloadUrl = subtitle.url;
    const subResponse = await fetch(downloadUrl);
    const content = await subResponse.text();

    return {
      source: 'subdl',
      content: content,
      downloads: subtitle.download_count || 0,
      rating: subtitle.rating || 0,
      hearingImpaired: subtitle.hi || false
    };

  } catch (error) {
    console.error('SubDL fetch error:', error.message);
    throw error;
  }
}

module.exports = {
  fetchFromSubDL
};
