# Stremio Arabic Subtitle Translator

Auto-translate subtitles to gender-aware Arabic using AI translation APIs.

## Features

✨ **Gender-Aware Translation**: Correctly uses أنت (male) and أنتِ (female)  
🎯 **Perfect Sync**: Preserves original subtitle timecodes  
🚀 **Multiple Sources**: Fetches from SubDL, SubSource, OpenSubtitles.org  
🤖 **AI-Powered**: Uses Gemini 2.5 Flash (default), 3.0 Preview, or other models  
⚡ **Fast**: Parallel translation processing (15-30 seconds per movie)  
🔒 **Secure**: Your API keys stay private in the URL  

## Quick Start

### 1. Get API Keys (5 minutes)

**Required:**
- **Gemini API Key** (FREE): https://aistudio.google.com/app/apikey
  - Free tier: 15 requests/min, 1500/day
  - Perfect for personal use

**Optional (for better quality/fallback):**

*Translation APIs:*
- **TranslatorGamma**: https://translatorgamma.com/api
- **OpenRouter**: https://openrouter.ai/keys

*Subtitle Sources (improves availability & quality):*
- **SubDL API Key**: https://subdl.com/api - Better rate limits
- **OpenSubtitles API Key**: https://www.opensubtitles.com/en/consumers - Best quality
- **OpenSubtitles Username/Password**: Optional authentication

### 2. Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/stremio-arabic-subtitles)

Or manually:

```bash
# Clone the repository
git clone https://github.com/yourusername/stremio-arabic-subtitles.git
cd stremio-arabic-subtitles

# Install dependencies
npm install

# Deploy to Vercel
npm install -g vercel
vercel login
vercel --prod
```

### 3. Configure Your Addon

1. Visit your deployed URL: `https://your-addon.vercel.app/configure`
2. Enter your API key(s)
3. Click "Generate Stremio Addon Link"
4. Copy the generated URL

### 4. Install in Stremio

1. Open Stremio app
2. Go to **Addons** → **Community Addons**
3. Click **"Install from URL"**
4. Paste your unique addon URL
5. Click **Install**

### 5. Watch with Arabic Subtitles!

1. Play any movie or series
2. Click the subtitle button
3. Select **"Arabic (Auto-Translated)"**
4. Enjoy perfectly synced, gender-aware Arabic subtitles!

## How It Works

```
User plays movie in Stremio
         ↓
Addon fetches best subtitle (SubDL/SubSource/OpenSubtitles)
         ↓
Detects character genders from cast info
         ↓
Translates with gender context (using YOUR Gemini API key)
         ↓
Returns perfectly synced Arabic subtitle
         ↓
User sees gender-aware Arabic subtitles
```

## Privacy & Security

- ✅ **API keys never stored on server** - Only encoded in your addon URL
- ✅ **User-specific instances** - Each user has their own addon
- ✅ **HTTPS encryption** - All communication is secure
- ⚠️ **Keep your URL private** - It contains your API keys

## Cost Estimate

### Using Gemini (Recommended for Personal Use)
- **Free tier**: 1,500 requests/day = ~100 movies/day
- **Paid tier**: $0.075 per 1M input tokens
- **Typical movie**: ~$0.001 per subtitle translation
- **Monthly (50 movies)**: FREE or ~$0.05

### Using OpenRouter (For Heavy Usage)
- Free models available: `gemini-2.0-flash-exp:free`
- Paid models: $0.50-$5 per 1M tokens

## Troubleshooting

### "Invalid configuration" error
→ Regenerate addon URL from configure page

### Subtitles not appearing
→ Check if the movie/show has English subtitles available  
→ Try different subtitle sources

### Translation quality issues
→ Try different translator (Gamma or OpenRouter)  
→ Check character gender detection

### Slow translation
→ Use Gemini 2.0 Flash (faster model)  
→ Most movies translate in 20-40 seconds

## Advanced Configuration

Edit the configuration page to customize:
- Translation quality vs speed
- Arabic dialect (MSA, Egyptian, Levantine, Gulf)
- Gender detection mode
- Subtitle source priority

## Development

```bash
# Run locally
npm install
vercel dev

# Visit http://localhost:3000/configure
```

## Project Structure

```
stremio-arabic-subtitles/
├── api/
│   ├── configure.js              # Configuration page
│   ├── test-config.js            # API key validator
│   ├── manifest/
│   │   └── [config].js           # Dynamic Stremio manifest
│   └── subtitles/
│       └── [config]/
│           └── [type]/
│               └── [id].js       # Subtitle handler
├── lib/
│   ├── config-parser.js          # URL config decoder
│   ├── subtitle-fetcher.js       # Fetch from sources
│   ├── translator.js             # Main translation logic
│   ├── gender-detector.js        # Character gender detection
│   ├── subtitle-apis/
│   │   ├── subdl.js
│   │   ├── subsource.js
│   │   └── opensubtitles.js
│   ├── translators/
│   │   ├── gemini.js
│   │   ├── gamma.js
│   │   └── openrouter.js
│   └── parsers/
│       └── srt-parser.js
├── package.json
├── vercel.json
└── README.md
```

## Contributing

Pull requests are welcome! For major changes, please open an issue first.

## License

MIT

## Support

- Report issues: https://github.com/yourusername/stremio-arabic-subtitles/issues
- Stremio Community: https://www.reddit.com/r/StremioAddons/

## Credits

Built with:
- [Stremio](https://www.stremio.com/)
- [Google Gemini](https://ai.google.dev/)
- [Vercel](https://vercel.com/)
- [OpenSubtitles.org](https://www.opensubtitles.org/)
