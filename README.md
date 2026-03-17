# XSS Demo: Vulnerable vs Secure

>This project demonstrates **Cross-Site Scripting (XSS)** vulnerabilities and their secure mitigations using two Express.js servers:

- **vulnerable_app.js** — intentionally insecure, for educational purposes
- **secure_app.js** — implements best practices to prevent XSS

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run the vulnerable server

```bash
npm run vulnerable
```
- Visit: [http://localhost:3000](http://localhost:3000)

### 3. Run the secure server

```bash
npm run secure
```
- Visit: [http://localhost:3000](http://localhost:3000)

---

## 🧪 XSS Demo Guide

### 1. Reflected XSS
- **Vulnerable:**
  - Go to `/search?q=<script>alert('XSS')</script>`
  - The alert will pop up (user input is reflected unsanitized)
- **Secure:**
  - Same payload is rendered as plain text, no alert

### 2. Stored XSS
- **Vulnerable:**
  - Go to `/posts`, submit `<img src=x onerror=alert('XSS')>` as a post
  - The alert will trigger for all viewers
- **Secure:**
  - The payload is displayed as harmless text

### 3. DOM-based XSS
- **Vulnerable:**
  - Go to `/?status=<img src=x onerror=alert('XSS')>`
  - The alert will trigger (input is inserted with `.innerHTML`)
- **Secure:**
  - The payload is shown as text (uses `.textContent`)

---

## 📂 Project Structure

```
├── vulnerable_app.js   # Insecure demo server
├── secure_app.js       # Secure demo server
├── public/
│   └── script.js       # Secure external JS for DOM XSS demo
├── package.json
└── README.md
```

---

## 🛡️ How XSS Works in This Project

### Vulnerable Server
- **No output encoding**: User input is directly inserted into HTML
- **No CSP**: Allows inline scripts and event handlers
- **DOM XSS**: Uses `.innerHTML` with user input

### Secure Server
- **Output encoding**: All user input is encoded before rendering
- **Content Security Policy (CSP)**: Blocks inline scripts and external scripts
- **DOM XSS protection**: Uses `.textContent` and external JS only

---

## ⚠️ Disclaimer
This project is for educational purposes only. Do **not** deploy the vulnerable server in production.
