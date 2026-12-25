# XSS lab: vulnerable and secure, side by side

Two Express.js servers with the same features. One is open to the three main kinds of cross-site scripting, and the other blocks each of them. Run both, send the same payload to each, and compare.

![Home page of the secure server](docs/secure-app.png)

## Quick start

```sh
npm install
npm run vulnerable     # http://localhost:3000
npm run secure         # http://localhost:3001, in a second terminal
```

## The three attacks

| Type | Try this | Vulnerable server | Secure server |
|---|---|---|---|
| Reflected | `/search?q=<script>alert('XSS')</script>` | Script runs | Shown as text |
| Stored | Post `<img src=x onerror=alert('XSS')>` on `/posts` | Runs for every visitor | Shown as text |
| DOM-based | `/?status=<img src=x onerror=alert('XSS')>` | Runs through `innerHTML` | Shown as text through `textContent` |

## How the secure server defends itself

- **Output encoding.** `escapeHTML()` converts special characters whenever user input is written into a page. Posts are stored raw and encoded on output.
- **Content Security Policy.** The policy header stops injected inline scripts. The `/csp-demo` page lets you test it.
- **Safe DOM updates.** Client code lives in `public/script.js` and writes user input with `textContent`.

## Layout

```text
vulnerable_app.js     insecure server (port 3000)
secure_app.js         hardened server (port 3001)
public/script.js      client code for the secure DOM demo
```

Built for teaching. Keep the vulnerable server on your own machine.

## Licence

[MIT](LICENSE)
