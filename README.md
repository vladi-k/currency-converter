# Currency

A small currency converter that runs in the browser and installs on the iPhone home screen. No App Store or Apple developer account needed.

## Features

- CZK, EUR and USD by default, with a searchable list of other major currencies
- Tap any amount to type it on the built-in calculator keypad
- Swipe a row left, or tap Edit, to remove a currency
- Accepts a decimal comma or point
- Pull down to refresh the app and rates
- Works offline using the last saved rates

## Deploy on GitHub Pages

1. Upload all files to the top level of a public repository.
2. Open **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
3. Visit `https://YOUR-USERNAME.github.io/REPOSITORY/`.

## Install on iPhone

Open the address in Safari, tap **Share → Add to Home Screen**, then open the app once while online.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Layout, styles and app logic |
| `manifest.json` | App name, icons and display mode |
| `sw.js` | Service worker that caches the app for offline use |
| `icon-180.png`, `icon-512.png` | Home screen icons |

## Updating

Upload the changed files, wait for GitHub Pages to deploy, then pull down in the app. For each release, raise `VERSION` in `index.html` and add an entry to `CHANGELOG.md`.

## Exchange rates

Rates come from the [Frankfurter API](https://frankfurter.dev) (no API key). They are reference rates, so banks and exchange offices will charge different ones.
