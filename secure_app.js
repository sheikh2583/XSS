// ✅ SECURE SERVER - XSS Protection Implementation
const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/public', express.static(path.join(__dirname, 'public')));

let posts = [{ user: "Admin", text: "Welcome to the secure server!" }];

// ═══════════════════════════════════════════════════════════════
// ✅ FIX: HTML Output Encoding Function
// Converts: < to &lt;  > to &gt;  & to &amp;  " to &quot;  ' to &#x27;
// ═══════════════════════════════════════════════════════════════
function escapeHTML(str) {
    if (typeof str !== 'string') return '';
    return str
        .replace(/&/g, '&amp;')   // Must be first!
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;');
}

// ═══════════════════════════════════════════════════════════════
// ✅ FIX: Content Security Policy (CSP) Header
// Blocks: inline scripts, eval(), external scripts, event handlers
// ═══════════════════════════════════════════════════════════════
app.use((req, res, next) => {
    res.setHeader(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none';"
    );
    next();
});

// ═══════════════════════════════════════════════════════════════
// ✅ FIX #1: Reflected XSS Protection
// ═══════════════════════════════════════════════════════════════
app.get('/search', (req, res) => {
    const searchQuery = req.query.q || "";
    const safeQuery = escapeHTML(searchQuery); // ✅ FIX: Encode before output
    
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Search - Secure</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: #0f172a;
                min-height: 100vh;
                padding: 40px 20px;
                background-image: 
                    radial-gradient(at 0% 0%, rgba(16, 185, 129, 0.2) 0px, transparent 50%),
                    radial-gradient(at 100% 100%, rgba(59, 130, 246, 0.2) 0px, transparent 50%);
            }
            .container {
                max-width: 750px;
                margin: 0 auto;
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                border-radius: 24px;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                padding: 48px;
                border: 1px solid rgba(255, 255, 255, 0.2);
            }
            h1 {
                color: #10b981;
                font-size: 2.25rem;
                font-weight: 700;
                margin-bottom: 32px;
                background: linear-gradient(135deg, #10b981, #059669);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            .status-badge {
                display: inline-block;
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                padding: 6px 16px;
                border-radius: 20px;
                font-size: 0.875rem;
                font-weight: 600;
                margin-left: 12px;
                box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.3);
            }
            form {
                margin: 32px 0;
            }
            input[type="text"] {
                width: 100%;
                padding: 16px 20px;
                border: 2px solid #e5e7eb;
                border-radius: 12px;
                font-size: 1rem;
                transition: all 0.3s ease;
                margin-bottom: 16px;
                background: #f9fafb;
            }
            input[type="text"]:focus {
                outline: none;
                border-color: #10b981;
                background: white;
                box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1);
                transform: scale(1.01);
            }
            input[type="text"]:hover {
                border-color: #a7f3d0;
                background: white;
            }
            button {
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                padding: 16px 40px;
                border: none;
                border-radius: 12px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
                box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.4);
            }
            button:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 15px -3px rgba(16, 185, 129, 0.5);
            }
            button:active {
                transform: translateY(0);
            }
            .results {
                background: linear-gradient(135deg, #d1fae5, #a7f3d0);
                padding: 24px;
                border-radius: 16px;
                margin: 24px 0;
                border-left: 4px solid #10b981;
                transition: all 0.3s ease;
            }
            .results:hover {
                box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.2);
            }
            .results h3 {
                color: #065f46;
                margin-bottom: 12px;
                font-size: 1.125rem;
            }
            a {
                display: inline-block;
                color: #10b981;
                text-decoration: none;
                font-weight: 600;
                margin-top: 24px;
                padding: 12px 24px;
                border: 2px solid #10b981;
                border-radius: 10px;
                transition: all 0.2s;
            }
            a:hover {
                background: #10b981;
                color: white;
                transform: translateX(-4px);
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🔒 Search <span class="status-badge">Secure</span></h1>
            
            <form action="/search" method="GET">
                <input type="text" name="q" placeholder="Search securely..." value="${safeQuery}" autocomplete="off">
                <button type="submit">🔍 Search</button>
            </form>
            
            <div class="results">
                <h3>Results for: ${safeQuery}</h3>
            </div>
            
            <a href="/">← Back to Home</a>
        </div>
    </body>
    </html>
    `);
});

// ═══════════════════════════════════════════════════════════════
// ✅ FIX #2: Stored XSS Protection
// ═══════════════════════════════════════════════════════════════
app.post('/post', (req, res) => {
    const userText = req.body.text; // ✅ Store raw data (encode at output time)
    posts.push({ user: "Guest", text: userText });
    res.redirect('/posts');
});

app.get('/posts', (req, res) => {
    const postsHTML = posts.map(p => 
        `<div class="post">
            <strong>${escapeHTML(p.user)}:</strong> ${escapeHTML(p.text)}
         </div>` // ✅ FIX: escapeHTML() on both user and text
    ).join('');
    
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Posts - Secure</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: #0f172a;
                min-height: 100vh;
                padding: 40px 20px;
                background-image: 
                    radial-gradient(at 0% 0%, rgba(16, 185, 129, 0.2) 0px, transparent 50%),
                    radial-gradient(at 100% 100%, rgba(59, 130, 246, 0.2) 0px, transparent 50%);
            }
            .container {
                max-width: 750px;
                margin: 0 auto;
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                border-radius: 24px;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                padding: 48px;
                border: 1px solid rgba(255, 255, 255, 0.2);
            }
            h1 {
                color: #10b981;
                font-size: 2.25rem;
                font-weight: 700;
                margin-bottom: 32px;
                background: linear-gradient(135deg, #10b981, #059669);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            .status-badge {
                display: inline-block;
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                padding: 6px 16px;
                border-radius: 20px;
                font-size: 0.875rem;
                font-weight: 600;
                margin-left: 12px;
                box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.3);
            }
            h3 {
                color: #1f2937;
                margin: 32px 0 20px 0;
                font-size: 1.5rem;
            }
            form {
                background: #f9fafb;
                padding: 32px;
                border-radius: 16px;
                margin: 24px 0;
                border: 2px solid #e5e7eb;
                transition: all 0.3s ease;
            }
            form:hover {
                background: #f0fdf4;
                border-color: #a7f3d0;
            }
            input[type="text"] {
                width: 100%;
                padding: 16px 20px;
                border: 2px solid #e5e7eb;
                border-radius: 12px;
                font-size: 1rem;
                transition: all 0.3s ease;
                margin-bottom: 16px;
                background: white;
            }
            input[type="text"]:focus {
                outline: none;
                border-color: #10b981;
                box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1);
                transform: scale(1.01);
            }
            input[type="text"]:hover {
                border-color: #a7f3d0;
            }
            button {
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                padding: 16px 40px;
                border: none;
                border-radius: 12px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
                box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.4);
            }
            button:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 15px -3px rgba(16, 185, 129, 0.5);
            }
            .post {
                background: white;
                border: 2px solid #e5e7eb;
                border-left: 5px solid #10b981;
                padding: 20px 24px;
                margin: 16px 0;
                border-radius: 12px;
                transition: all 0.3s ease;
                box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
            }
            .post:hover {
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.15);
                transform: translateX(5px);
                border-left-width: 6px;
                background: #f9fafb;
            }
            .post strong {
                color: #10b981;
                font-weight: 700;
                margin-right: 8px;
            }
            a {
                display: inline-block;
                color: #10b981;
                text-decoration: none;
                font-weight: 600;
                margin-top: 24px;
                padding: 12px 24px;
                border: 2px solid #10b981;
                border-radius: 10px;
                transition: all 0.2s;
            }
            a:hover {
                background: #10b981;
                color: white;
                transform: translateX(-4px);
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>💬 Posts <span class="status-badge">Secure</span></h1>
            
            <h3>✍️ Add a Post</h3>
            <form action="/post" method="POST">
                <input type="text" name="text" placeholder="Share your thoughts..." autocomplete="off">
                <button type="submit">📤 Post</button>
            </form>
            
            <h3>📋 All Posts</h3>
            ${postsHTML}
            
            <a href="/">← Back to Home</a>
        </div>
    </body>
    </html>
    `);
});

// ═══════════════════════════════════════════════════════════════
// ✅ FIX #3: DOM-Based XSS Protection
// ═══════════════════════════════════════════════════════════════
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>XSS Security Demo - Secure</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: #0f172a;
                min-height: 100vh;
                padding: 40px 20px;
                background-image: 
                    radial-gradient(at 0% 0%, rgba(16, 185, 129, 0.2) 0px, transparent 50%),
                    radial-gradient(at 100% 100%, rgba(59, 130, 246, 0.2) 0px, transparent 50%);
            }
            .container {
                max-width: 850px;
                margin: 0 auto;
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                border-radius: 24px;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                padding: 56px;
                border: 1px solid rgba(255, 255, 255, 0.2);
            }
            h1 {
                color: #10b981;
                font-size: 3rem;
                font-weight: 800;
                margin-bottom: 16px;
                background: linear-gradient(135deg, #10b981, #059669);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                text-align: center;
            }
            .status-badge {
                display: inline-block;
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                padding: 8px 20px;
                border-radius: 24px;
                font-size: 0.95rem;
                font-weight: 700;
                margin-left: 16px;
                box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.4);
                text-transform: uppercase;
                letter-spacing: 1px;
            }
            .subtitle {
                text-align: center;
                color: #64748b;
                font-size: 1.125rem;
                margin-bottom: 48px;
            }
            .demo-box {
                background: linear-gradient(135deg, #d1fae5, #a7f3d0);
                padding: 32px;
                border-radius: 16px;
                margin: 32px 0;
                border-left: 5px solid #10b981;
                box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            }
            .demo-box h3 {
                color: #065f46;
                margin-bottom: 16px;
                font-size: 1.5rem;
                font-weight: 700;
            }
            .demo-box p {
                font-size: 1.125rem;
                color: #047857;
            }
            #status {
                font-weight: 800;
                color: #10b981;
                padding: 6px 16px;
                background: white;
                border-radius: 8px;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            }
            h2 {
                color: #1f2937;
                margin: 40px 0 24px 0;
                font-size: 1.75rem;
                font-weight: 700;
                border-bottom: 3px solid #e5e7eb;
                padding-bottom: 12px;
            }
            .feature-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 20px;
                margin: 32px 0;
            }
            .feature-card {
                background: white;
                border: 2px solid #e5e7eb;
                border-radius: 12px;
                padding: 24px;
                transition: all 0.3s ease;
                cursor: default;
            }
            .feature-card:hover {
                border-color: #10b981;
                box-shadow: 0 10px 15px -3px rgba(16, 185, 129, 0.3);
                transform: translateY(-5px);
                background: linear-gradient(135deg, #f0fdf4, #dcfce7);
            }
            .feature-card strong {
                color: #10b981;
                font-size: 1.125rem;
                display: block;
                margin-bottom: 8px;
            }
            .nav-buttons {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
                margin: 32px 0;
            }
            .nav-buttons a {
                text-align: center;
                padding: 24px;
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                text-decoration: none;
                border-radius: 16px;
                font-weight: 700;
                font-size: 1.125rem;
                transition: all 0.3s ease;
                box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.4);
            }
            .nav-buttons a:hover {
                transform: translateY(-4px);
                box-shadow: 0 10px 25px rgba(16, 185, 129, 0.5);
            }
            .nav-buttons a:active {
                transform: translateY(-2px);
            }
            code {
                background: #1f2937;
                color: #10b981;
                padding: 4px 10px;
                border-radius: 6px;
                font-family: 'Courier New', monospace;
                font-size: 0.9rem;
                font-weight: 600;
            }
            .info-tip {
                background: #dbeafe;
                border: 2px solid #3b82f6;
                border-radius: 12px;
                padding: 20px 24px;
                margin: 32px 0;
                color: #1e40af;
                font-weight: 500;
            }
            .info-tip strong {
                color: #1e3a8a;
                font-size: 1.125rem;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🔒 XSS Security Demo</h1>
            <div class="subtitle">
                <span class="status-badge">✓ Secure</span>
            </div>
            
            <div class="demo-box">
                <h3>🎯 DOM-based Protection</h3>
                <p>Current Status: <span id="status">Protected</span></p>
            </div>
            
            <script src="/public/script.js"></script>
            
            <h2>🛡️ Security Features</h2>
            <div class="feature-grid">
                <div class="feature-card">
                    <strong>🔐 Output Encoding</strong>
                    <p>escapeHTML() converts all dangerous characters to safe entities</p>
                </div>
                <div class="feature-card">
                    <strong>🚫 CSP Header</strong>
                    <p><code>script-src 'self'</code> blocks all inline scripts</p>
                </div>
                <div class="feature-card">
                    <strong>📄 External Scripts</strong>
                    <p>JavaScript isolated in /public/script.js for CSP compliance</p>
                </div>
                <div class="feature-card">
                    <strong>✅ Safe Sinks</strong>
                    <p>.textContent instead of .innerHTML prevents HTML injection</p>
                </div>
            </div>
            
            <h2>🧪 Test Protection</h2>
            <div class="nav-buttons">
                <a href="/search">🔍 Reflected XSS Test</a>
                <a href="/posts">💬 Stored XSS Test</a>
            </div>
            
            <div style="margin: 32px 0; text-align: center;">
                <a href="/csp-demo" style="display: inline-block; padding: 20px 40px; background: linear-gradient(135deg, #7c3aed, #5b21b6); color: white; text-decoration: none; border-radius: 16px; font-weight: 700; font-size: 1.2rem; box-shadow: 0 4px 6px rgba(124, 58, 237, 0.4); transition: all 0.3s;">
                    🛡️ CSP Demo
                </a>
                <p style="color: #64748b; margin-top: 12px; font-size: 0.95rem;">Open console (F12) to see CSP violations</p>
            </div>
            
            <div class="info-tip">
                <strong>💡 Test Payloads:</strong><br><br>
                • Reflected: <code>/search?q=&lt;script&gt;alert('XSS')&lt;/script&gt;</code><br>
                • Stored: <code>&lt;img src=x onerror=alert('XSS')&gt;</code><br>
                • DOM: <code>/?status=&lt;img src=x onerror=alert('XSS')&gt;</code>
            </div>
        </div>
    </body>
    </html>
    `);
});

// ═══════════════════════════════════════════════════════════════
// ✅ CSP DEMONSTRATION PAGE
// ═══════════════════════════════════════════════════════════════
app.get('/csp-demo', (req, res) => {
    const userScript = req.query.script || "alert('Hello from inline script!');";
    
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>CSP Demo - Inline Script Blocking</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%);
                min-height: 100vh;
                padding: 40px 20px;
            }
            .container {
                max-width: 700px;
                margin: 0 auto;
                background: white;
                border-radius: 24px;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                padding: 48px;
            }
            h1 {
                color: #7c3aed;
                font-size: 2.5rem;
                margin-bottom: 24px;
                text-align: center;
            }
            .warning {
                background: #fef3c7;
                border: 3px solid #f59e0b;
                border-radius: 16px;
                padding: 24px;
                margin: 24px 0;
                text-align: center;
            }
            .warning h2 {
                color: #92400e;
                margin-bottom: 12px;
                font-size: 1.5rem;
            }
            .warning p {
                color: #78350f;
                font-size: 1.2rem;
            }
            .input-box {
                background: #f3f4f6;
                border: 2px solid #d1d5db;
                border-radius: 16px;
                padding: 24px;
                margin: 24px 0;
            }
            .input-box h3 {
                color: #1f2937;
                margin-bottom: 16px;
                font-size: 1.3rem;
            }
            textarea {
                width: 100%;
                min-height: 120px;
                padding: 16px;
                border: 2px solid #9ca3af;
                border-radius: 12px;
                font-family: 'Courier New', monospace;
                font-size: 1rem;
                margin-bottom: 16px;
                resize: vertical;
            }
            textarea:focus {
                outline: none;
                border-color: #7c3aed;
                box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
            }
            button {
                width: 100%;
                padding: 16px;
                background: linear-gradient(135deg, #7c3aed, #5b21b6);
                color: white;
                border: none;
                border-radius: 12px;
                font-size: 1.1rem;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.3s;
            }
            button:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 6px rgba(124, 58, 237, 0.4);
            }
            code {
                background: #1f2937;
                color: #10b981;
                padding: 4px 10px;
                border-radius: 6px;
                font-family: 'Courier New', monospace;
            }
            .back-link {
                display: inline-block;
                margin-top: 32px;
                padding: 14px 28px;
                background: #7c3aed;
                color: white;
                text-decoration: none;
                border-radius: 12px;
                font-weight: 600;
                font-size: 1.1rem;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🛡️ CSP Demo</h1>
            
            <div class="warning">
                <h2>⚠️ Open Console (F12)</h2>
                <p>Write a script below and see CSP block it</p>
            </div>
            
            <div class="input-box">
                <h3>✍️ Write Your Script</h3>
                <form action="/csp-demo" method="GET">
                    <textarea name="script" placeholder="Try: alert('XSS!'); or document.getElementById('result').style.background='red';">${escapeHTML(userScript)}</textarea>
                    <button type="submit">Test CSP</button>
                </form>
            </div>
            
            <script>
                // ❌ Your injected script - CSP should block this
                ${userScript}
            </script>
            
            <div style="text-align: center; margin-top: 32px;">
                <a href="/" class="back-link">← Back to Home</a>
            </div>
        </div>
    </body>
    </html>
    `);
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
