# Town Armory — Town by DecodeUnicode

An independent community reference website for weapons, attachments, and verified statistics in Roblox Town by DecodeUnicode.

## Project structure

- `index.html` — website entry point
- `assets/` — styles and browser-side scripts
- `database/weapons.json` — weapon catalogue data
- `updates/changelog.json` — current project update history
- `versions/` — archived version notes
- `.github/workflows/` — automatic GitHub Pages deployment

## Local preview

Open `index.html` in a browser. The weapon data is loaded from `database/weapons.json`.

## Publishing

GitHub Pages is deployed automatically by the workflow in `.github/workflows/deploy.yml` after a push to `main`. Enable GitHub Pages in repository Settings and select **GitHub Actions** as the build and deployment source if it is not already enabled.

## Data accuracy

This is an unofficial community project. Do not invent or assume weapon statistics. Each entry should be checked against the current game version and its source recorded before publication.
