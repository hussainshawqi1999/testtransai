export default function handler(req, res) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Arabic Subtitle Translator - Configuration</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        .container {
            max-width: 650px;
            margin: 50px auto;
        }
        .card {
            background: white;
            border-radius: 20px;
            padding: 40px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }
        h1 {
            color: #667eea;
            text-align: center;
            margin-bottom: 10px;
            font-size: 32px;
        }
        .subtitle {
            text-align: center;
            color: #666;
            margin-bottom: 40px;
            font-size: 16px;
        }
        .form-group {
            margin-bottom: 25px;
        }
        label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: #333;
            font-size: 14px;
        }
        .required {
            color: #e74c3c;
            margin-left: 3px;
        }
        .optional {
            color: #95a5a6;
            font-weight: normal;
            font-size: 12px;
            margin-left: 5px;
        }
        input {
            width: 100%;
            padding: 14px;
            border: 2px solid #e0e0e0;
            border-radius: 10px;
            font-size: 14px;
            transition: border-color 0.3s;
            font-family: monospace;
        }
        input:focus {
            outline: none;
            border-color: #667eea;
        }
        .help-text {
            font-size: 12px;
            color: #7f8c8d;
            margin-top: 6px;
            line-height: 1.5;
        }
        .help-text a {
            color: #667eea;
            text-decoration: none;
            font-weight: 600;
        }
        .help-text a:hover {
            text-decoration: underline;
        }
        button {
            width: 100%;
            padding: 16px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 10px;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
            margin-top: 10px;
        }
        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }
        button:active {
            transform: translateY(0);
        }
        button:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none;
        }
        .message {
            padding: 15px;
            border-radius: 10px;
            margin-top: 15px;
            display: none;
            font-size: 14px;
        }
        .error {
            background: #fee;
            color: #c00;
            border: 1px solid #fcc;
        }
        .success {
            background: #efe;
            color: #060;
            border: 1px solid #cfc;
        }
        .message.active {
            display: block;
        }
        .install-section {
            margin-top: 30px;
            padding: 30px;
            background: #f8f9fa;
            border-radius: 15px;
            display: none;
        }
        .install-section.active {
            display: block;
        }
        .install-section h3 {
            color: #27ae60;
            margin-bottom: 15px;
            font-size: 22px;
        }
        .install-url {
            background: white;
            padding: 15px;
            border-radius: 8px;
            word-break: break-all;
            font-family: monospace;
            font-size: 12px;
            margin: 15px 0;
            border: 2px solid #27ae60;
            color: #333;
        }
        .copy-btn {
            background: #27ae60;
            width: auto;
            padding: 12px 24px;
            display: inline-block;
        }
        .copy-btn:hover {
            background: #229954;
        }
        .steps {
            margin-top: 25px;
            padding-top: 25px;
            border-top: 2px solid #ddd;
        }
        .steps h4 {
            color: #333;
            margin-bottom: 15px;
            font-size: 18px;
        }
        .steps ol {
            padding-left: 20px;
        }
        .steps li {
            color: #555;
            margin-bottom: 12px;
            line-height: 1.7;
        }
        .steps strong {
            color: #667eea;
        }
        .info-box {
            background: #e8f4fd;
            border-left: 4px solid #3498db;
            padding: 15px;
            margin: 20px 0;
            border-radius: 5px;
        }
        .info-box p {
            color: #2c3e50;
            font-size: 14px;
            line-height: 1.6;
        }
        .loading {
            display: inline-block;
            width: 20px;
            height: 20px;
            border: 3px solid #f3f3f3;
            border-top: 3px solid #667eea;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-right: 10px;
            vertical-align: middle;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="card">
            <h1>🎬 Arabic Subtitle Translator</h1>
            <p class="subtitle">Configure your API keys to start translating subtitles</p>

            <form id="configForm">
                <div class="form-group">
                    <label>
                        Gemini API Key
                        <span class="required">*</span>
                    </label>
                    <input 
                        type="password" 
                        id="geminiKey" 
                        placeholder="AIzaSy..." 
                        required
                        autocomplete="off"
                    />
                    <div class="help-text">
                        Get your free API key: 
                        <a href="https://aistudio.google.com/app/apikey" target="_blank">
                            Google AI Studio
                        </a>
                        (Free: 15 requests/min, 1500/day)
                    </div>
                </div>

                <div class="form-group">
                    <label>
                        Gemini Model
                        <span class="required">*</span>
                    </label>
                    <select 
                        id="geminiModel" 
                        style="width: 100%; padding: 14px; border: 2px solid #e0e0e0; border-radius: 10px; font-size: 14px; background: #1a1a1a; color: #fff;"
                    >
                        <optgroup label="🚀 Latest Models (Recommended)">
                            <option value="gemini-2.5-flash" selected>Gemini 2.5 Flash (Stable - Best for subtitles)</option>
                            <option value="gemini-2.5-flash-lite">Gemini 2.5 Flash-Lite (Ultra fast & cheap)</option>
                            <option value="gemini-2.5-pro">Gemini 2.5 Pro (Advanced thinking)</option>
                        </optgroup>
                        <optgroup label="🔬 Preview Models">
                            <option value="gemini-3-flash-preview">Gemini 3 Flash Preview (Newest)</option>
                            <option value="gemini-3-pro-preview">Gemini 3 Pro Preview (Most intelligent)</option>
                            <option value="gemini-2.5-flash-preview-09-2025">Gemini 2.5 Flash Preview</option>
                            <option value="gemini-2.5-flash-lite-preview-09-2025">Gemini 2.5 Flash-Lite Preview</option>
                        </optgroup>
                        <optgroup label="⚠️ Deprecated (Use with caution)">
                            <option value="gemini-2.0-flash-exp">Gemini 2.0 Flash Experimental</option>
                            <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                            <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                            <option value="gemini-1.5-flash-8b">Gemini 1.5 Flash 8B</option>
                        </optgroup>
                    </select>
                    <div class="help-text">
                        <strong>Recommended:</strong> Gemini 2.5 Flash - Best balance of speed, quality, and cost for subtitle translation.
                    </div>
                </div>

                <div class="form-group">
                    <label>
                        TranslatorGamma API Key
                        <span class="optional">(Optional - Alternative translator)</span>
                    </label>
                    <input 
                        type="password" 
                        id="gammaKey" 
                        placeholder="tg_..." 
                        autocomplete="off"
                    />
                    <div class="help-text">
                        Get API key: 
                        <a href="https://translatorgamma.com" target="_blank">
                            TranslatorGamma
                        </a>
                    </div>
                </div>

                <div class="form-group">
                    <label>
                        OpenRouter API Key
                        <span class="optional">(Optional - Fallback translator)</span>
                    </label>
                    <input 
                        type="password" 
                        id="openrouterKey" 
                        placeholder="sk-or-v1-..." 
                        autocomplete="off"
                    />
                    <div class="help-text">
                        Get API key: 
                        <a href="https://openrouter.ai/keys" target="_blank">
                            OpenRouter
                        </a>
                        (Free models available)
                    </div>
                </div>

                <div style="margin-top: 30px; padding-top: 30px; border-top: 2px solid #e0e0e0;">
                    <h3 style="color: #667eea; margin-bottom: 20px;">Subtitle Sources (Optional)</h3>
                    <p style="color: #666; margin-bottom: 20px; font-size: 14px;">
                        Add API keys to improve subtitle availability and quality
                    </p>
                </div>

                <div class="form-group">
                    <label>
                        SubDL API Key
                        <span class="optional">(Optional - Improves subtitle availability)</span>
                    </label>
                    <input 
                        type="password" 
                        id="subdlKey" 
                        placeholder="subdl_api_key..." 
                        autocomplete="off"
                    />
                    <div class="help-text">
                        Get API key: 
                        <a href="https://subdl.com/api" target="_blank">
                            SubDL API
                        </a>
                    </div>
                </div>

                <div class="form-group">
                    <label>
                        OpenSubtitles API Key
                        <span class="optional">(Optional - Recommended for better quality)</span>
                    </label>
                    <input 
                        type="password" 
                        id="opensubsKey" 
                        placeholder="your_api_key..." 
                        autocomplete="off"
                    />
                    <div class="help-text">
                        Get API key: 
                        <a href="https://www.opensubtitles.com/en/consumers" target="_blank">
                            OpenSubtitles API
                        </a>
                        (Register and get API key from your profile)
                    </div>
                </div>

                <div class="form-group">
                    <label>
                        OpenSubtitles Username
                        <span class="optional">(Optional - Use with API key)</span>
                    </label>
                    <input 
                        type="text" 
                        id="opensubsUser" 
                        placeholder="your_username" 
                        autocomplete="off"
                    />
                    <div class="help-text">
                        Your OpenSubtitles.org account username
                    </div>
                </div>

                <div class="form-group">
                    <label>
                        OpenSubtitles Password
                        <span class="optional">(Optional - Use with API key)</span>
                    </label>
                    <input 
                        type="password" 
                        id="opensubsPass" 
                        placeholder="your_password" 
                        autocomplete="off"
                    />
                    <div class="help-text">
                        Your OpenSubtitles.org account password
                    </div>
                </div>

                <div class="info-box">
                    <p><strong>🔒 Privacy:</strong> Your API keys are encoded in your personal addon URL and never stored on our servers. Keep your addon URL private.</p>
                </div>

                <div class="message error" id="errorMsg"></div>
                <div class="message success" id="successMsg"></div>

                <button type="submit" id="generateBtn">
                    🚀 Generate Stremio Addon Link
                </button>
            </form>

            <div class="install-section" id="installSection">
                <h3>✅ Configuration Complete!</h3>
                <p style="margin-bottom: 15px; color: #555;">Copy this URL and install it in Stremio:</p>
                <div class="install-url" id="installUrl"></div>
                <button class="copy-btn" onclick="copyToClipboard()">
                    📋 Copy URL
                </button>

                <div class="steps">
                    <h4>📱 Installation Steps:</h4>
                    <ol>
                        <li>Copy the URL above</li>
                        <li>Open <strong>Stremio</strong> app (desktop or mobile)</li>
                        <li>Go to <strong>Addons</strong> → <strong>Community Addons</strong></li>
                        <li>Click <strong>"Install from URL"</strong></li>
                        <li>Paste your URL and click <strong>Install</strong></li>
                        <li>Watch any movie/series and select <strong>"Arabic (Translated)"</strong> 🎉</li>
                    </ol>
                </div>
            </div>
        </div>
    </div>

    <script>
        const form = document.getElementById('configForm');
        const installSection = document.getElementById('installSection');
        const installUrl = document.getElementById('installUrl');
        const errorMsg = document.getElementById('errorMsg');
        const successMsg = document.getElementById('successMsg');
        const generateBtn = document.getElementById('generateBtn');

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            errorMsg.classList.remove('active');
            successMsg.classList.remove('active');

            const config = {
                gemini: document.getElementById('geminiKey').value.trim(),
                gemini_model: document.getElementById('geminiModel').value.trim(),
                gamma: document.getElementById('gammaKey').value.trim(),
                openrouter: document.getElementById('openrouterKey').value.trim(),
                subdl_key: document.getElementById('subdlKey').value.trim(),
                opensubs_key: document.getElementById('opensubsKey').value.trim(),
                opensubs_user: document.getElementById('opensubsUser').value.trim(),
                opensubs_pass: document.getElementById('opensubsPass').value.trim()
            };

            if (!config.gemini) {
                errorMsg.textContent = '❌ Gemini API Key is required';
                errorMsg.classList.add('active');
                return;
            }

            generateBtn.innerHTML = '<span class="loading"></span> Validating API Keys...';
            generateBtn.disabled = true;

            try {
                const testResponse = await fetch('/api/test-config', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(config)
                });

                const result = await testResponse.json();

                if (!result.success) {
                    throw new Error(result.error || 'Configuration validation failed');
                }

                const encodedConfig = btoa(JSON.stringify(config));
                const httpsUrl = window.location.origin + '/api/manifest/' + encodedConfig + '.json';
                const stremioUrl = 'stremio://' + window.location.host + '/api/manifest/' + encodedConfig + '.json';

                installUrl.innerHTML = `
                    <div style="margin-bottom: 20px; padding: 15px; background: #1a3a1a; border-radius: 8px; border: 2px solid #27ae60;">
                        <strong style="color: #27ae60; font-size: 16px;">📱 Click to Install in Stremio:</strong>
                        <div style="margin-top: 10px;">
                            <a href="${stremioUrl}" 
                               style="display: inline-block; padding: 12px 24px; background: #27ae60; color: white; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">
                                🚀 Open in Stremio
                            </a>
                        </div>
                        <div style="margin-top: 10px; font-size: 12px; color: #888;">
                            This will automatically open Stremio and install the addon
                        </div>
                    </div>
                    <div style="padding: 15px; background: #2a2a2a; border-radius: 8px;">
                        <strong style="color: #aaa;">📋 Manual Installation URL:</strong>
                        <div style="background: #0a0a0a; padding: 12px; border-radius: 5px; margin-top: 8px; word-break: break-all; font-family: monospace; font-size: 12px; color: #fff; border: 1px solid #444;">
                            ${httpsUrl}
                        </div>
                        <div style="margin-top: 8px; font-size: 12px; color: #888;">
                            Copy this URL if the button doesn't work
                        </div>
                    </div>
                `;
                
                installSection.classList.add('active');
                successMsg.textContent = '✓ API keys validated successfully!';
                successMsg.classList.add('active');

                setTimeout(() => {
                    installSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 100);

            } catch (error) {
                errorMsg.textContent = '❌ ' + error.message;
                errorMsg.classList.add('active');
            } finally {
                generateBtn.innerHTML = '🚀 Generate Stremio Addon Link';
                generateBtn.disabled = false;
            }
        });

        function copyToClipboard() {
            const url = installUrl.textContent;
            navigator.clipboard.writeText(url).then(() => {
                const btn = event.target;
                const originalText = btn.innerHTML;
                btn.innerHTML = '✓ Copied!';
                btn.style.background = '#229954';
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '#27ae60';
                }, 2000);
            });
        }
    </script>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html');
  res.send(html);
}
