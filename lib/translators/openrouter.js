const fetch = require('node-fetch');

async function translateWithOpenRouter(prompt, apiKey) {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://stremio-arabic-subtitles.vercel.app',
        'X-Title': 'Stremio Arabic Subtitle Translator'
      },
      body: JSON.stringify({
        model: 'google/gemini-flash-1.5', // Stable free model
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 8192
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`OpenRouter API Error: ${error.error?.message || response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.choices || data.choices.length === 0) {
      throw new Error('No translation generated');
    }

    return data.choices[0].message.content.trim();

  } catch (error) {
    console.error('OpenRouter translation error:', error.message);
    throw error;
  }
}

module.exports = {
  translateWithOpenRouter
};
