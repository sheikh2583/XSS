// ═══════════════════════════════════════════════════════════════
// ✅ SECURE EXTERNAL SCRIPT (CSP Compliant)
// Two key fixes:
// 1. External file (not inline) - satisfies CSP script-src 'self'
// 2. Uses .textContent (not .innerHTML) - treats input as plain text
// ═══════════════════════════════════════════════════════════════

const params = new URLSearchParams(window.location.search);
if (params.has('status')) {
    const statusElement = document.getElementById('status');
    
    // ✅ FIX: .textContent treats input as text (no HTML parsing)
    // ❌ Vulnerable version used: .innerHTML (parses HTML, executes scripts)
    statusElement.textContent = params.get('status');
    
    // Result with input: <img src=x onerror=alert('XSS')>
    // ❌ .innerHTML: Creates <img> element, alert() executes
    // ✅ .textContent: Displays "<img src=x onerror=alert('XSS')>" as text
}