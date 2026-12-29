# Skybar

A smart notch for Windows 10 and 11: music, calendar, Wi-Fi, files and messages at the top of your screen.

**[Open the website and download Skybar](https://haris445.github.io/Skybar/)**

This repository holds the website and the installer it offers.

## Work on the website

React + Vite. Double-click **Open website.cmd** to see it on this laptop.

- Words and sections: `src/App.jsx`
- Download link, version and email: `src/site.config.js`
- Colours and layout: `src/styles.css`
- Drawings: `art/scene.html`. `node art/draw.mjs <folder>` makes pictures of them, `python art/pack.py <folder>` puts those in the site
- Privacy page: `src/privacy.jsx`

## New version of the app

In Git Bash: `bash /d/NotchApp/toolchain/check.sh 0.9.1 && bash /d/NotchApp/setup/make.sh 0.9.1 "What is new, in one line"` (with the new number, also in `app/Cargo.toml`). It makes `SkybarSetup.exe` and the signed `update.txt` in `public`. Then commit and push. Everyone's Skybar finds it within a day.

The website's address is inside the app (`D:/NotchApp/app/site.txt`), so the website has to stay reachable there. The key in `D:/Skybar update key` must never be put online.

## Put it online

Push to `main`. GitHub builds the site and publishes it by itself (`.github/workflows/publish.yml`).
