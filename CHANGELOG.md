# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2024-02-04

### Added
- Initial release
- User-configurable API keys (Gemini, TranslatorGamma, OpenRouter)
- Gender-aware Arabic translation
- Support for movies and TV series
- Subtitle fetching from SubDL, SubSource, OpenSubtitles.org
- Perfect subtitle sync (timecode preservation)
- Parallel translation processing for speed
- Beautiful configuration page
- API key validation
- Comprehensive documentation

### Features
- ✨ Gender-aware translation (أنت/أنتِ)
- 🎯 Perfect subtitle synchronization
- 🚀 Fast translation (20-40 seconds per movie)
- 🔒 Private and secure (no server-side storage)
- 🌐 Multiple translation API support
- 📱 Works on desktop and mobile Stremio

### Technical
- Serverless architecture (Vercel)
- Node.js 18+
- File-based routing for API endpoints
- SRT/VTT subtitle format support
- Fallback chain for translation APIs
- Subtitle quality ranking algorithm

---

## [Planned] - Future Updates

### Next Version (1.1.0)
- [ ] Caching layer for popular movies
- [ ] Arabic dialect selection
- [ ] Better gender detection with ML
- [ ] Translation memory for consistency
- [ ] User rating and feedback system

### Future Ideas (2.0.0)
- [ ] Support for more languages
- [ ] Manual subtitle editing
- [ ] Community-contributed translations
- [ ] Offline mode with pre-cached subtitles
- [ ] Advanced customization options
