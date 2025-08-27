# Universal AdBlock & Brave Shields Detector

This project provides a simple **JavaScript-based ad blocker detector** that works across all major browsers, including:

- Chrome, Firefox, Opera, Edge → detects when popular ad-blocking extensions (uBlock, AdBlock, etc.) block AdSense scripts.
- Brave Browser → specifically detects when **Brave Shields** neuter Google AdSense requests (the infamous “red 200” where the script loads but the payload is swapped with a stub).

When ad blocking is detected, the script displays a **custom overlay modal** that you can style however you like, asking users to disable their ad blocker or Shields in order to access your site.

---

## ✨ Features
- Detects **classic hard blocks** (ERR_BLOCKED_BY_CLIENT, timeouts).
- Detects **Brave Shields payload swap** by checking the script contents for Brave’s stub.
- Works for any AdSense publisher ID (replace `ca-pub-XXXX` with your own).
- Fully customizable **overlay modal** (HTML + CSS included).
- Lightweight, no external dependencies.

---

## 🚀 How It Works
1. The script tries to load the Google AdSense bootstrap script:
2. If the request is **blocked** outright → ad blocker detected.
3. If the request **loads but is neutered** (Brave Shields “red 200”) → the response text contains Brave’s stub → ad blocker detected.
4. If the request loads normally → ads are not blocked.

---

## 📦 Installation

1. Clone the repository or copy the files:
```bash
git clone https://github.com/yourusername/adblock-detector.git
cd adblock-detector


var adPub = 'xxxx'; // replace with your ca-pub-XXXXXXXX
<link rel="stylesheet" href="style.css" />
<script src="detector.js"></script>
