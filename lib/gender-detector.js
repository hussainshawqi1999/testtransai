const fetch = require('node-fetch');

async function getCharacterGenders(imdbId) {
  // This is a simplified version - in production, you'd want to:
  // 1. Use IMDb API or OMDb API to get cast info
  // 2. Cache the results
  // 3. Use ML to detect genders from dialogue if cast info unavailable

  try {
    // For now, return empty context - the translator will use neutral forms
    // You can enhance this by integrating with OMDb API or similar
    
    // Example integration with OMDb (requires API key):
    // const response = await fetch(`http://www.omdbapi.com/?i=${imdbId}&apikey=YOUR_KEY`);
    // const data = await response.json();
    // Parse cast and detect genders...

    return {};
  } catch (error) {
    console.log('Gender detection failed, using neutral forms:', error.message);
    return {};
  }
}

// Helper function to detect gender from name (simple heuristic)
function detectGenderFromName(name) {
  // This is a very basic implementation
  // In production, use a proper name-to-gender database
  
  const maleIndicators = ['Mr.', 'Sir', 'King', 'Prince', 'Duke'];
  const femaleIndicators = ['Ms.', 'Mrs.', 'Miss', 'Lady', 'Queen', 'Princess', 'Duchess'];

  for (const indicator of femaleIndicators) {
    if (name.includes(indicator)) return 'female';
  }

  for (const indicator of maleIndicators) {
    if (name.includes(indicator)) return 'male';
  }

  // Default to neutral/male (common in Arabic when gender is unknown)
  return 'male';
}

module.exports = {
  getCharacterGenders,
  detectGenderFromName
};
