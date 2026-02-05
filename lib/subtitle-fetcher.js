const { fetchFromSubDL } = require('./subtitle-apis/subdl');
const { fetchFromSubSource } = require('./subtitle-apis/subsource');
const { fetchFromOpenSubtitles } = require('./subtitle-apis/opensubtitles');

async function fetchBestSubtitle({ imdbId, season, episode, type, opensubsConfig, subdlKey }) {
  const sources = [];

  // Try all sources in parallel
  const promises = [
    fetchFromSubDL({ imdbId, season, episode, type, apiKey: subdlKey }).catch(err => {
      console.log('SubDL failed:', err.message);
      return null;
    }),
    fetchFromSubSource({ imdbId, season, episode, type }).catch(err => {
      console.log('SubSource failed:', err.message);
      return null;
    })
  ];

  // Add OpenSubtitles if credentials provided
  if (opensubsConfig.apiKey || (opensubsConfig.username && opensubsConfig.password)) {
    promises.push(
      fetchFromOpenSubtitles({ imdbId, season, episode, type, config: opensubsConfig }).catch(err => {
        console.log('OpenSubtitles failed:', err.message);
        return null;
      })
    );
  }

  const results = await Promise.all(promises);
  
  // Filter out null results
  const validSubtitles = results.filter(sub => sub !== null);

  if (validSubtitles.length === 0) {
    return null;
  }

  // Rank subtitles by quality
  const rankedSubtitles = validSubtitles.map(sub => ({
    ...sub,
    score: calculateSubtitleScore(sub)
  }));

  // Sort by score (highest first)
  rankedSubtitles.sort((a, b) => b.score - a.score);

  // Return the best subtitle content
  return rankedSubtitles[0].content;
}

function calculateSubtitleScore(subtitle) {
  let score = 0;

  // Source reliability (OpenSubtitles is most reliable)
  if (subtitle.source === 'opensubtitles') score += 50;
  else if (subtitle.source === 'subdl') score += 30;
  else if (subtitle.source === 'subsource') score += 20;

  // Download count (if available)
  if (subtitle.downloads) {
    score += Math.min(subtitle.downloads / 100, 30);
  }

  // Rating (if available)
  if (subtitle.rating) {
    score += subtitle.rating * 10;
  }

  // Prefer non-hearing-impaired subtitles
  if (!subtitle.hearingImpaired) {
    score += 10;
  }

  return score;
}

module.exports = {
  fetchBestSubtitle
};
