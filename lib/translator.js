const { translateWithGemini } = require('./translators/gemini');
const { translateWithGamma } = require('./translators/gamma');
const { translateWithOpenRouter } = require('./translators/openrouter');
const { parseSRT, stringifySRT } = require('./parsers/srt-parser');

async function translateSubtitle({ subtitle, genderContext, apiKeys }) {
  // Parse original subtitle
  const entries = parseSRT(subtitle);

  if (entries.length === 0) {
    throw new Error('No subtitle entries found');
  }

  // Split into chunks for parallel processing (15 entries per chunk)
  const chunkSize = 15;
  const chunks = [];
  for (let i = 0; i < entries.length; i += chunkSize) {
    chunks.push(entries.slice(i, i + chunkSize));
  }

  console.log(`Translating ${entries.length} subtitle entries in ${chunks.length} chunks`);

  // Translate chunks in parallel (max 5 at a time to avoid rate limits)
  const translatedChunks = [];
  for (let i = 0; i < chunks.length; i += 5) {
    const batchChunks = chunks.slice(i, i + 5);
    const batchResults = await Promise.all(
      batchChunks.map(chunk => translateChunk(chunk, genderContext, apiKeys))
    );
    translatedChunks.push(...batchResults);
  }

  // Flatten and reassemble
  const translatedEntries = translatedChunks.flat();

  // Convert back to SRT format with original timecodes
  return stringifySRT(translatedEntries);
}

async function translateChunk(entries, genderContext, apiKeys) {
  // Build translation prompt with line numbers for easy parsing
  const textToTranslate = entries.map((e, i) => `[${i}] ${e.text}`).join('\n');

  const prompt = buildGenderAwarePrompt(textToTranslate, genderContext);

  let translatedText;

  // Try primary: Gemini
  try {
    translatedText = await translateWithGemini(prompt, apiKeys.gemini, apiKeys.gemini_model);
  } catch (geminiError) {
    console.log('Gemini failed, trying alternatives:', geminiError.message);

    // Try alternative: Gamma (if provided)
    if (apiKeys.gamma) {
      try {
        translatedText = await translateWithGamma(textToTranslate, apiKeys.gamma, genderContext);
      } catch (gammaError) {
        console.log('Gamma failed, trying OpenRouter:', gammaError.message);

        // Try fallback: OpenRouter (if provided)
        if (apiKeys.openrouter) {
          translatedText = await translateWithOpenRouter(prompt, apiKeys.openrouter);
        } else {
          throw new Error('All translation services failed');
        }
      }
    } else if (apiKeys.openrouter) {
      translatedText = await translateWithOpenRouter(prompt, apiKeys.openrouter);
    } else {
      throw geminiError;
    }
  }

  // Parse translated lines (extract text after [N] markers)
  const translatedLines = translatedText
    .split('\n')
    .map(line => {
      const match = line.match(/^\[(\d+)\]\s*(.+)$/);
      return match ? match[2] : line;
    })
    .filter(line => line.trim());

  // Preserve original timecodes
  return entries.map((entry, i) => ({
    id: entry.id,
    startTime: entry.startTime, // PRESERVE
    endTime: entry.endTime,     // PRESERVE
    text: translatedLines[i] || entry.text // Fallback to original if missing
  }));
}

function buildGenderAwarePrompt(text, genderContext) {
  const contextInfo = Object.keys(genderContext).length > 0
    ? `Character Genders:\n${JSON.stringify(genderContext, null, 2)}\n\n`
    : '';

  return `You are an expert Arabic translator specializing in natural, gender-aware translations for subtitles.

CRITICAL RULES:
1. Use أنت (anta) for males, أنتِ (anti) for females when saying "you"
2. Match ALL verb conjugations to the addressee's gender
3. Use natural, colloquial Arabic (avoid overly formal MSA)
4. Preserve emotion, tone, and intensity of dialogue
5. Keep translation length similar to original (for subtitle timing)

${contextInfo}SUBTITLE TEXT (with line numbers):
${text}

INSTRUCTIONS:
- Translate each line to Arabic
- Keep the [N] line number prefix for each line
- Return ONLY the translated text with line numbers
- No explanations, no preamble, no additional text
- Each line should start with [N] followed by the Arabic translation

TRANSLATED TEXT:`;
}

module.exports = {
  translateSubtitle
};
