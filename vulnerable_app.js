// ❌ VULNERABLE SERVER - Educational Purposes Only
const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let posts = [{ user: "Admin", text: "Welcome to the vulnerable demonstration!" }];

// ═══════════════════════════════════════════════════════════════
// VULNERABILITY #1: REFLECTED XSS
// Attack: /search?q=<script>alert('XSS')</script>
// ═══════════════════════════════════════════════════════════════
app.get('/search', (req, res) => {
    const searchQuery = req.query.q || ""; // ❌ UNSAFE: User input not sanitized
    
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Search - Vulnerable Server</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                padding: 40px 20px;
            }
            .container {
                max-width: 800px;
                margin: 0 auto;
                background: white;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                padding: 40px;
            }
            h1 {
                color: #e53e3e;
                font-size: 2rem;
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .badge {
                display: inline-block;
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                color: white;
                padding: 6px 14px;
                border-radius: 20px;
                font-size: 0.75rem;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            .alert {
                background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
                color: #742a2a;
                padding: 20px;
                border-radius: 12px;
                margin: 20px 0;
                border-left: 5px solid #e53e3e;
                font-weight: 500;
            }
            form {
                background: #f7fafc;
                padding: 30px;
                border-radius: 12px;
                margin: 30px 0;
            }
            input[type="text"] {
                width: 100%;
                padding: 14px 18px;
                border: 2px solid #e2e8f0;
                border-radius: 10px;
                font-size: 1rem;
                transition: all 0.3s;
                margin-bottom: 15px;
            }
            input[type="text"]:focus {
                outline: none;
                border-color: #667eea;
                box-shadow: 0 0 0 3px rgba(102,126,234,0.1);
            }
            button {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 14px 32px;
                border: none;
                border-radius: 10px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
            }
            button:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(102,126,234,0.4);
            }
            .results {
                background: #fff5f5;
                padding: 20px;
                border-radius: 12px;
                margin: 20px 0;
                border-left: 4px solid #fc8181;
            }
            .results h3 {
                color: #2d3748;
                margin-bottom: 10px;
            }
            a {
                display: inline-block;
                color: #667eea;
                text-decoration: none;
                font-weight: 600;
                margin-top: 20px;
                transition: color 0.3s;
            }
            a:hover { color: #764ba2; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🔴 Search <span class="badge">Vulnerable</span></h1>
            <div class="alert">
                <strong>⚠️ Reflected XSS:</strong> User input reflected without encoding
            </div>
            
            <form action="/search" method="GET">
                <input type="text" name="q" placeholder="Search for anything..." value="${searchQuery}">
                <button type="submit">🔍 Search</button>
            </form>
            
            <div class="results">
                <h3>Results for: ${searchQuery}</h3>
                <!-- ❌ XSS VULNERABILITY: Direct interpolation without escapeHTML() -->
            </div>
            
            <a href="/">← Back to Home</a>
        </div>
    </body>
    </html>
    `);
});

// ═══════════════════════════════════════════════════════════════
// VULNERABILITY #2: STORED XSS
// Attack: Submit <img src=x onerror=alert('XSS')> in post form
// ═══════════════════════════════════════════════════════════════
app.post('/post', (req, res) => {
    const userText = req.body.text; // ❌ UNSAFE: Stored without sanitization
    posts.push({ user: "Guest", text: userText });
    res.redirect('/posts');
});

app.get('/posts', (req, res) => {
    const postsHTML = posts.map(p => 
        `<div class="post">
            <strong>${p.user}:</strong> ${p.text}
         </div>` // ❌ XSS VULNERABILITY: No escapeHTML() on p.text
    ).join('');
    
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Posts - Vulnerable Server</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                padding: 40px 20px;
            }
            .container {
                max-width: 800px;
                margin: 0 auto;
                background: white;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                padding: 40px;
            }
            h1 {
                color: #e53e3e;
                font-size: 2rem;
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .badge {
                display: inline-block;
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                color: white;
                padding: 6px 14px;
                border-radius: 20px;
                font-size: 0.75rem;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            .alert {
                background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
                color: #742a2a;
                padding: 20px;
                border-radius: 12px;
                margin: 20px 0;
                border-left: 5px solid #e53e3e;
                font-weight: 500;
            }
            form {
                background: #f7fafc;
                padding: 30px;
                border-radius: 12px;
                margin: 30px 0;
            }
            input[type="text"] {
                width: 100%;
                padding: 14px 18px;
                border: 2px solid #e2e8f0;
                border-radius: 10px;
                font-size: 1rem;
                transition: all 0.3s;
                margin-bottom: 15px;
            }
            input[type="text"]:focus {
                outline: none;
                border-color: #667eea;
                box-shadow: 0 0 0 3px rgba(102,126,234,0.1);
            }
            button {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 14px 32px;
                border: none;
                border-radius: 10px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
            }
            button:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(102,126,234,0.4);
            }
            .post {
                background: white;
                border: 2px solid #e2e8f0;
                border-left: 5px solid #667eea;
                padding: 20px;
                margin: 15px 0;
                border-radius: 12px;
                transition: all 0.3s;
            }
            .post:hover {
                box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                transform: translateX(5px);
            }
            .post strong {
                color: #667eea;
                margin-right: 8px;
            }
            h3 {
                color: #2d3748;
                margin: 30px 0 15px 0;
                font-size: 1.3rem;
            }
            a {
                display: inline-block;
                color: #667eea;
                text-decoration: none;
                font-weight: 600;
                margin-top: 20px;
                transition: color 0.3s;
            }
            a:hover { color: #764ba2; }
        </style>
    </head>
    <body>
        <div class="container">
        <div class="container">
            <h1>💬 Posts <span class="badge">Vulnerable</span></h1>
            <div class="alert">
                <strong>⚠️ Stored XSS:</strong> Content stored and rendered without encoding
            </div>
            
            <h3>✍️ Add a Post</h3>
            <form action="/post" method="POST">
                <input type="text" name="text" placeholder="Share your thoughts...">
                <button type="submit">📤 Post</button>
            </form>
            
            <h3>📋 All Posts</h3>
            ${postsHTML}
            <!-- ❌ XSS VULNERABILITY: Renders malicious stored content as-is -->
            
            <a href="/">← Back to Home</a>
        </div>
    </body>
    </html>
    `);
});

// ═══════════════════════════════════════════════════════════════
// VULNERABILITY #3: DOM-BASED XSS
// Attack: /?status=<img src=x onerror=alert('XSS')>
// ═══════════════════════════════════════════════════════════════
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Vulnerable Server Demo</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                padding: 40px 20px;
            }
            .container {
                max-width: 900px;
                margin: 0 auto;
                background: white;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                padding: 50px;
            }
            h1 {
                color: #e53e3e;
                font-size: 2.5rem;
                margin-bottom: 15px;
                display: flex;
                align-items: center;
                gap: 15px;
            }
            .badge {
                display: inline-block;
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                color: white;
                padding: 8px 18px;
                border-radius: 25px;
                font-size: 0.85rem;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            .alert {
                background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
                color: #742a2a;
                padding: 25px;
                border-radius: 15px;
                margin: 25px 0;
                border-left: 6px solid #e53e3e;
                font-weight: 500;
                font-size: 1.05rem;
            }
            .demo-box {
                background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%);
                padding: 30px;
                border-radius: 15px;
                margin: 25px 0;
            }
            .demo-box h3 {
                color: #2d3748;
                margin-bottom: 15px;
                font-size: 1.3rem;
            }
            .demo-box p {
                font-size: 1.1rem;
                color: #4a5568;
            }
            #status {
                font-weight: 700;
                color: #667eea;
                padding: 4px 12px;
                background: white;
                border-radius: 6px;
            }
            h3 {
                color: #2d3748;
                margin: 35px 0 20px 0;
                font-size: 1.5rem;
            }
            .nav-buttons {
                display: flex;
                gap: 15px;
                flex-wrap: wrap;
                margin: 25px 0;
            }
            .nav-buttons a {
                flex: 1;
                min-width: 200px;
                text-align: center;
                padding: 18px 28px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                text-decoration: none;
                border-radius: 12px;
                font-weight: 600;
                font-size: 1.05rem;
                transition: all 0.3s;
            }
            .nav-buttons a:hover {
                transform: translateY(-3px);
                box-shadow: 0 10px 25px rgba(102,126,234,0.4);
            }
            ul {
                list-style: none;
                margin: 20px 0;
            }
            li {
                background: #f7fafc;
                padding: 15px 20px;
                margin: 10px 0;
                border-radius: 10px;
                border-left: 4px solid #cbd5e0;
            }
            code {
                background: #2d3748;
                color: #68d391;
                padding: 4px 10px;
                border-radius: 6px;
                font-family: 'Courier New', monospace;
                font-size: 0.9rem;
            }
            strong { color: #667eea; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🔴 XSS Demo <span class="badge">Vulnerable</span></h1>
            <div class="alert">
                <strong>⚠️ Warning:</strong> This server demonstrates XSS vulnerabilities
            </div>
            
            <div class="demo-box">
                <h3>🎯 DOM-based XSS</h3>
                <p>Status: <span id="status">Active</span></p>
                <script>
                    // ❌ VULNERABILITY 1: Inline script (CSP cannot control without 'unsafe-inline')
                    const params = new URLSearchParams(window.location.search);
                    if(params.has('status')) {
                        // ❌ VULNERABILITY 2: .innerHTML parses user input as HTML
                        document.getElementById('status').innerHTML = params.get('status');
                    }
                </script>
            </div>
            
            <h3>🧪 Test Vulnerabilities</h3>
            <div class="nav-buttons">
                <a href="/search">🔍 Reflected XSS</a>
                <a href="/posts">💬 Stored XSS</a>
            </div>
            
            <h3>💉 Example Payloads</h3>
            <ul>
                <li><strong>Reflected:</strong> <code>/search?q=&lt;script&gt;alert('XSS')&lt;/script&gt;</code></li>
                <li><strong>Stored:</strong> <code>&lt;img src=x onerror=alert('XSS')&gt;</code></li>
                <li><strong>DOM:</strong> <code>/?status=&lt;img src=x onerror=alert('XSS')&gt;</code></li>
            </ul>
        </div>
    </body>
    </html>
    `);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
