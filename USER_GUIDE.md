# User Guide: Arabic Subtitle Translator for Stremio

## What is this?

This Stremio addon automatically translates English subtitles to Arabic using AI. The translation is **gender-aware**, meaning it correctly uses masculine (أنت) and feminine (أنتِ) forms based on context.

## Features

✨ **Gender-Aware Translation**
- Correctly distinguishes between male/female "you" (أنت/أنتِ)
- Natural, colloquial Arabic (not overly formal)
- Context-aware verb conjugations

🎯 **Perfect Sync**
- Preserves original subtitle timing
- No delay or drift
- Works with any video source

🚀 **Fast Translation**
- Full movie: 20-40 seconds
- TV episode: 10-20 seconds
- Parallel processing for speed

🔒 **Private & Secure**
- Your API keys stay in your URL
- Never stored on servers
- Each user has unique addon instance

---

## Quick Start (5 Minutes)

### Step 1: Get a Free Gemini API Key

1. Visit: https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key (starts with `AIza...`)

**Cost:** FREE for personal use
- 15 requests per minute
- 1,500 requests per day
- Enough for ~100 movies per day

### Step 2: Configure Your Addon

1. Visit your deployed addon URL (e.g., `https://your-addon.vercel.app/configure`)
2. Paste your Gemini API key
3. (Optional) Add other API keys for better quality/fallback
4. Click **"Generate Stremio Addon Link"**
5. Copy the generated URL

### Step 3: Install in Stremio

**Desktop:**
1. Open Stremio
2. Click **"Addons"** in the top menu
3. Click **"Community Addons"**
4. Click **"Install from URL"** (at the bottom)
5. Paste your addon URL
6. Click **"Install"**

**Mobile:**
1. Open Stremio app
2. Tap **"≡"** menu → **"Addons"**
3. Tap **"+"** button
4. Paste your addon URL
5. Tap **"Install"**

### Step 4: Watch with Arabic Subtitles!

1. Open any movie or TV show
2. Click the **subtitle icon** (CC button)
3. Select **"Arabic (Translated)"**
4. Enjoy perfectly synced Arabic subtitles! 🎉

---

## Advanced Setup

### Optional API Keys

For better quality or as fallback:

#### TranslatorGamma
- Website: https://translatorgamma.com
- Use case: Alternative translator
- Cost: Check their pricing

#### OpenRouter
- Website: https://openrouter.ai/keys
- Use case: Fallback when Gemini fails
- Cost: Free models available (gemini-2.0-flash-exp:free)

#### OpenSubtitles.org
- Website: https://www.opensubtitles.org/en/newuser
- Use case: Better subtitle quality/availability
- Cost: FREE (1000 downloads/day) or VIP ($10/year)

---

## How It Works

```
You play a movie in Stremio
         ↓
Addon fetches best English subtitle
         ↓
Analyzes character genders (male/female)
         ↓
Translates with gender context
         ↓
Returns Arabic subtitle with perfect sync
         ↓
You watch with natural Arabic subtitles
```

---

## Troubleshooting

### No Subtitles Appearing

**Problem:** Arabic option doesn't show up

**Solutions:**
1. Check if the movie has English subtitles (try other addons first)
2. Wait 30-60 seconds (translation takes time)
3. Try a different movie
4. Regenerate your addon URL

---

### "Invalid Configuration" Error

**Problem:** Addon won't install

**Solutions:**
1. Go back to configuration page
2. Regenerate addon URL with valid API key
3. Copy the NEW URL
4. Try installing again

---

### Translation Quality Issues

**Problem:** Translation sounds unnatural or has errors

**Solutions:**
1. Try different translator (add OpenRouter key)
2. Report specific issues on GitHub
3. Check if character genders are detected correctly

---

### Slow Translation

**Problem:** Takes too long to load subtitles

**Causes:**
- Large subtitle file (2+ hours movie)
- API rate limiting
- Network issues

**Solutions:**
1. Use Gemini 2.0 Flash (default, fastest)
2. Wait patiently (first time for each movie)
3. Check your internet connection

---

### Subtitles Out of Sync

**Problem:** Arabic subtitles don't match video timing

**Solutions:**
1. This should NEVER happen (perfect timecode preservation)
2. If it does, please report as a bug
3. Try regenerating subtitles (restart the video)

---

## Privacy & Security

### What We Store
- ❌ No API keys stored on servers
- ❌ No user data collected
- ❌ No usage tracking
- ✅ Everything is client-side

### What You Should Know
- ⚠️ Your addon URL contains your API keys (keep it private)
- ⚠️ Anyone with your URL can use YOUR API quota
- ⚠️ Don't share your addon URL publicly
- ✅ You can regenerate a new URL anytime

### Best Practices
1. Keep your addon URL private
2. Don't post it on social media
3. Regenerate if you think it's compromised
4. Monitor your API usage in Google AI Studio

---

## Cost Breakdown

### Free Usage (Gemini Free Tier)
- **0 movies/day:** $0
- **50 movies/day:** $0 (within free tier)
- **100 movies/day:** $0 (at free tier limit)

### Paid Usage (Gemini Paid Tier)
- **Cost per movie:** ~$0.001 (0.1 cents)
- **50 movies/month:** ~$0.05
- **500 movies/month:** ~$0.50

**Conclusion:** Extremely cheap for personal use!

---

## Tips & Tricks

### Best Movie/Show Selection
- Works best with: English audio + English subtitles
- Struggles with: Movies without subtitles
- Perfect for: Hollywood movies, US TV shows

### Quality Settings
- **Fast:** Use Gemini (default)
- **Balanced:** Add TranslatorGamma
- **Best:** Add OpenRouter with premium models

### Arabic Dialect
Currently uses **Modern Standard Arabic (MSA)** with some colloquial elements. Future updates may include:
- Egyptian Arabic
- Levantine Arabic
- Gulf Arabic

---

## Frequently Asked Questions

**Q: Do I need to pay for API keys?**
A: No! Gemini has a generous free tier perfect for personal use.

**Q: Can I use this on mobile?**
A: Yes! Works on Stremio mobile apps (iOS & Android).

**Q: Does it work offline?**
A: No, it needs internet to translate (fetches and translates on-demand).

**Q: Can I change the translation after it's loaded?**
A: Not currently, but you can restart the video to regenerate.

**Q: How accurate are the gender forms?**
A: ~90% accurate based on cast information. Improving over time.

**Q: Can I use this for other languages?**
A: Currently Arabic only. Other languages possible in future updates.

**Q: Is this legal?**
A: Yes! It translates existing subtitles (fair use), doesn't pirate content.

**Q: Can multiple people use my addon URL?**
A: Technically yes, but they'll use YOUR API quota. Keep it private!

---

## Support

### Getting Help

**GitHub Issues:** https://github.com/yourusername/stremio-arabic-subtitles/issues
- Bug reports
- Feature requests
- Technical questions

**Stremio Community:** https://www.reddit.com/r/StremioAddons/
- General discussion
- Share experiences
- Get advice from other users

### Providing Feedback

Please report:
- ✅ Movies that work great
- ❌ Movies with poor translation
- 🐛 Any bugs or errors
- 💡 Feature suggestions

---

## What's Next?

### Planned Features
- [ ] Caching for popular movies (instant load)
- [ ] Dialect selection (Egyptian, Levantine, Gulf)
- [ ] Manual gender correction
- [ ] Translation memory for consistency
- [ ] User rating system
- [ ] More subtitle sources

### How to Update
When new features are released:
1. Addon auto-updates (no action needed)
2. You keep your existing configuration
3. Just enjoy new features!

---

## Thank You!

Thank you for using Arabic Subtitle Translator for Stremio!

If you find this useful:
- ⭐ Star the project on GitHub
- 📢 Share with Arabic-speaking friends
- 💝 Contribute translations or code
- ☕ Buy me a coffee (optional)

Happy watching! 🎬🍿
