# API Documentation

## Endpoints

### 1. Configuration Page
**GET** `/configure` or `/`

Returns HTML configuration page where users enter their API keys.

**Response:** HTML page

---

### 2. Test Configuration
**POST** `/api/test-config`

Validates user's API keys before generating addon URL.

**Request Body:**
```json
{
  "gemini": "AIzaSy...",
  "gamma": "tg_...",
  "openrouter": "sk-or-...",
  "opensubs_user": "username",
  "opensubs_pass": "password"
}
```

**Response:**
```json
{
  "success": true,
  "results": {
    "gemini": true,
    "gamma": false,
    "openrouter": true,
    "opensubtitles": false
  },
  "message": "Configuration validated successfully"
}
```

---

### 3. Stremio Manifest
**GET** `/api/manifest/[config].json`

Returns Stremio addon manifest with user's encoded configuration.

**Parameters:**
- `config`: Base64-encoded JSON configuration

**Response:**
```json
{
  "id": "com.arabic-subtitles.abc12345",
  "version": "1.0.0",
  "name": "Arabic Subtitle Translator",
  "description": "Auto-translates subtitles to gender-aware Arabic using AI",
  "resources": ["subtitles"],
  "types": ["movie", "series"],
  "catalogs": [],
  "idPrefixes": ["tt"]
}
```

---

### 4. Subtitle Stream
**GET** `/api/subtitles/[config]/[type]/[id].json`

Fetches, translates, and returns Arabic subtitles.

**Parameters:**
- `config`: Base64-encoded JSON configuration
- `type`: "movie" or "series"
- `id`: IMDb ID (e.g., "tt1234567" or "tt1234567:1:5" for series S1E5)

**Response:**
```json
{
  "subtitles": [
    {
      "id": "ar-translated",
      "url": "data:text/vtt;base64,V0VCVlRUCgoxCjAwOjAwOjAxLjAwMC...",
      "lang": "ara"
    }
  ]
}
```

**Empty Response (no subtitles found):**
```json
{
  "subtitles": []
}
```

---

## Configuration Format

The `config` parameter is a Base64-encoded JSON object:

### Structure
```json
{
  "gemini": "AIzaSy...",           // Required
  "gamma": "tg_...",                // Optional
  "openrouter": "sk-or-...",        // Optional
  "opensubs_user": "username",      // Optional
  "opensubs_pass": "password"       // Optional
}
```

### Encoding Example
```javascript
const config = {
  gemini: "AIzaSy...",
  gamma: "",
  openrouter: "",
  opensubs_user: "",
  opensubs_pass: ""
};

const encoded = btoa(JSON.stringify(config));
// Result: eyJnZW1pbmkiOiJBSXphU3kuLi4iLC...
```

---

## Error Handling

### Common Errors

**400 Bad Request**
```json
{
  "error": "Invalid configuration",
  "message": "Please regenerate your addon URL"
}
```

**404 Not Found**
```json
{
  "error": "Route not found"
}
```

**500 Internal Server Error**
```json
{
  "subtitles": []
}
```
Note: Subtitle endpoint returns empty array instead of error for better UX.

---

## Rate Limits

### Vercel (Server-side)
- **Free Tier:** 100,000 requests/month
- **Hobby:** Unlimited requests
- **Function Timeout:** 60 seconds

### Gemini API (User-side)
- **Free Tier:** 15 requests/min, 1,500 requests/day
- **Paid Tier:** Higher limits based on plan

### OpenRouter (User-side)
- Varies by model
- Free models available with lower limits

---

## Security

### API Key Storage
- ✅ User API keys encoded in URL
- ✅ Never stored on server
- ✅ Decoded per-request only
- ✅ Not logged or cached

### CORS
```javascript
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

### HTTPS
- All traffic encrypted by Vercel
- No plain HTTP access

---

## Performance

### Typical Response Times
- Configuration page: < 100ms
- Manifest: < 50ms
- Subtitle fetch + translate: 20-40 seconds (full movie)
- Subtitle fetch + translate: 10-20 seconds (TV episode)

### Optimization Tips
1. **Parallel processing:** Translates 15 lines per chunk
2. **Batch API calls:** Max 5 concurrent translation requests
3. **Caching:** Implement Redis/KV for popular movies (optional)

---

## Integration Examples

### JavaScript
```javascript
// Generate addon URL
const config = { gemini: "AIzaSy..." };
const encoded = btoa(JSON.stringify(config));
const addonUrl = `https://your-addon.vercel.app/api/manifest/${encoded}.json`;

// Install in Stremio (user action)
// User pastes addonUrl in Stremio addon installation
```

### Python
```python
import base64
import json

# Generate addon URL
config = {"gemini": "AIzaSy..."}
encoded = base64.b64encode(json.dumps(config).encode()).decode()
addon_url = f"https://your-addon.vercel.app/api/manifest/{encoded}.json"
print(addon_url)
```

### cURL
```bash
# Test configuration
curl -X POST https://your-addon.vercel.app/api/test-config \
  -H "Content-Type: application/json" \
  -d '{"gemini":"AIzaSy..."}'

# Get manifest
curl https://your-addon.vercel.app/api/manifest/eyJnZW1pbmk...json

# Get subtitles
curl https://your-addon.vercel.app/api/subtitles/eyJnZW1pbmk.../movie/tt1234567.json
```

---

## Monitoring

### Vercel Logs
```bash
vercel logs --follow
```

### Custom Logging
All endpoints log to console:
```javascript
console.log('Fetching subtitle for', imdbId);
console.log('Translation completed successfully');
console.error('Subtitle handler error:', error);
```

---

## Support

- GitHub: [your-repo-url]/issues
- Email: your@email.com
- Stremio Community: https://www.reddit.com/r/StremioAddons/
