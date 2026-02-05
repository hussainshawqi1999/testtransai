const fetch = require('node-fetch');

async function translateWithGamma(text, apiKey, genderContext) {
  try {
    // Note: This is a placeholder implementation
    // You need to adjust this based on TranslatorGamma's actual API documentation
    
    // Example API call structure (adjust as needed):
    const response = await fetch('https://api.translatorgamma.com/v1/translate', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: text,
        source_language: 'en',
        target_language: 'ar',
        context: genderContext ? JSON.stringify(genderContext) : undefined,
        preserve_formatting: true
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`TranslatorGamma API Error: ${error.message || response.statusText}`);
    }

    const data = await response.json();
    return data.translated_text || data.translation || data.result;

  } catch (error) {
    console.error('TranslatorGamma error:', error.message);
    throw error;
  }
}

module.exports = {
  translateWithGamma
};
