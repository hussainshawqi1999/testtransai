# Deployment Guide

## Prerequisites

1. **Node.js** 18 or higher
2. **Vercel Account** (free tier is sufficient)
3. **Git** installed

## Step-by-Step Deployment

### 1. Prepare Your Repository

```bash
# Clone or download this project
git clone <your-repo-url>
cd stremio-arabic-subtitles

# Install dependencies
npm install
```

### 2. Deploy to Vercel

#### Option A: Using Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

The CLI will:
- Ask you to link to an existing project or create a new one
- Deploy your project
- Give you a production URL (e.g., `https://your-addon.vercel.app`)

#### Option B: Using Vercel Dashboard

1. Go to https://vercel.com/new
2. Import your Git repository
3. Configure project:
   - Framework Preset: **Other**
   - Build Command: (leave empty)
   - Output Directory: (leave empty)
4. Click **Deploy**

### 3. Verify Deployment

Visit your deployed URL:
```
https://your-addon.vercel.app/configure
```

You should see the configuration page.

### 4. Test the Configuration

1. Get a Gemini API key: https://aistudio.google.com/app/apikey
2. Enter it in the configuration page
3. Click "Generate Stremio Addon Link"
4. Copy the generated URL

### 5. Install in Stremio

1. Open Stremio
2. Go to **Addons** → **Community Addons**
3. Click **"Install from URL"**
4. Paste your addon URL
5. Click **Install**

### 6. Test with a Movie

1. Open any movie in Stremio
2. Click the subtitle button
3. Look for "Arabic (Translated)"
4. Select it and watch!

## Troubleshooting

### Deployment Issues

**Problem:** Vercel deployment fails
- **Solution:** Check `vercel.json` is valid JSON
- **Solution:** Ensure Node.js version is 18+ in `package.json`

**Problem:** API routes not working
- **Solution:** Verify file paths match Vercel's file-based routing
- **Solution:** Check all `require()` statements use correct paths

### Configuration Issues

**Problem:** "Invalid configuration" error
- **Solution:** Regenerate addon URL with valid Gemini API key

**Problem:** API key validation fails
- **Solution:** Verify your Gemini API key at https://aistudio.google.com
- **Solution:** Check for typos in the API key

### Runtime Issues

**Problem:** Subtitles not appearing
- **Solution:** Check browser console for errors
- **Solution:** Verify the movie has English subtitles available

**Problem:** Translation is slow
- **Solution:** Use Gemini 2.0 Flash (default, fastest)
- **Solution:** Check your API rate limits

**Problem:** "All translation services failed"
- **Solution:** Verify Gemini API key is valid and has quota
- **Solution:** Add OpenRouter as fallback

## Updating the Addon

```bash
# Make your changes
git add .
git commit -m "Update subtitle sources"
git push

# Redeploy
vercel --prod
```

Users will need to regenerate their addon URLs if you change the configuration structure.

## Custom Domain (Optional)

1. In Vercel Dashboard, go to your project
2. Click **Settings** → **Domains**
3. Add your custom domain
4. Follow DNS configuration instructions
5. Users can now use your custom domain for addon URLs

## Monitoring

### Check Logs

```bash
# View real-time logs
vercel logs

# View specific deployment logs
vercel logs [deployment-url]
```

### Analytics

- View request analytics in Vercel Dashboard
- Monitor API usage in Google AI Studio (for Gemini)
- Check error rates and performance

## Cost Optimization

### Free Tier Limits (Vercel)
- 100 GB bandwidth/month
- 100,000 requests/month
- 100 GB-hours compute time

### Staying Within Limits
- Implement caching for popular movies
- Use serverless function efficiently
- Monitor usage in Vercel Dashboard

### Scaling Beyond Free Tier
- **Hobby Plan ($20/month):** Unlimited bandwidth, more functions
- **Pro Plan ($48/month):** Team features, priority support

## Security Notes

1. **User API Keys:** Never log or store user API keys on server
2. **HTTPS Only:** All traffic encrypted automatically by Vercel
3. **CORS:** Configured to allow Stremio access
4. **Rate Limiting:** Implement if needed for abuse prevention

## Support

- GitHub Issues: [your-repo-url]/issues
- Vercel Support: https://vercel.com/support
- Stremio Community: https://www.reddit.com/r/StremioAddons/

## Backup and Recovery

### Backup Your Code
```bash
git push origin main
```

### Restore Previous Deployment
In Vercel Dashboard:
1. Go to Deployments
2. Find previous successful deployment
3. Click **Promote to Production**

## Next Steps

1. ✅ Deploy to production
2. ✅ Test with multiple movies
3. 🔄 Implement caching (optional)
4. 🔄 Add more subtitle sources (optional)
5. 🔄 Improve gender detection (optional)
6. 🔄 Add custom domain (optional)

Happy deploying! 🚀
