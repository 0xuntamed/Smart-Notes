# Smart Search & Note

A lightweight browser extension that helps you act on highlighted text instantly.

Select text on a webpage and use the floating tooltip to:

- Search it on Google
- Copy it to your clipboard
- Save it as a quick note with the source page

Saved notes are stored locally in your browser and can be reviewed from the extension popup.

## Why This Exists

While reading online, there is often a small gap between "this is useful" and "I want to do something with it."

This extension is designed to close that gap with a simple workflow:

1. Highlight text
2. Choose an action
3. Keep reading

No accounts, no backend, and no extra steps.

## Features

- Floating tooltip on text selection
- One-click Google search for highlighted text
- One-click copy to clipboard
- Save highlighted text as a note
- Store the source page title and URL
- View saved notes from the popup
- Open the original source page from a saved note
- Delete notes you no longer need
- Local-first storage using `chrome.storage.local`

## Screenshots

Add your screenshots in this section before publishing.

Recommended image folder:

```text
assets/screenshots/
```

Suggested filenames:

```text
assets/screenshots/highlight-tooltip.png
assets/screenshots/popup-notes.png
assets/screenshots/empty-state.png
```

Use this exact block and replace the placeholder paths once you add real images:

```md
## Screenshots

### Highlight Tooltip
![Highlight tooltip](assets/screenshots/highlight-tooltip.png)

### Saved Notes Popup
![Saved notes popup](assets/screenshots/popup-notes.png)

### Empty State
![Empty state](assets/screenshots/empty-state.png)
```

If you want a banner image at the top of the README, add it right below the title:

```md
![Smart Search & Note Banner](assets/screenshots/banner.png)
```

## Demo Flow

1. Open any normal webpage.
2. Highlight a piece of text.
3. Use the tooltip to search, copy, or save.
4. Click the extension icon to open the popup.
5. Review saved notes and revisit the source page when needed.

## Tech Stack

- JavaScript
- HTML
- CSS
- Chrome Extension Manifest V3 APIs

## Project Structure

```text
.
├── manifest.json
├── src
│   ├── background
│   │   └── background.js
│   ├── content
│   │   ├── content.css
│   │   └── content.js
│   └── popup
│       ├── popup.css
│       ├── popup.html
│       └── popup.js
└── icons
```

## How It Works

### Content Script

The content script runs on webpages and:

- watches for text selection
- shows the floating tooltip
- handles copy and save actions
- sends search requests to the background worker

### Background Service Worker

The background script receives search requests and opens a new browser tab with the Google results page.

### Popup

The popup reads saved notes from local storage and lets the user:

- review saved text
- open the original page
- delete notes

## Installation

This project is currently intended for local development / manual installation.

### Chrome

1. Open `chrome://extensions`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select this project folder
5. Pin the extension if you want quick access

### Edge

1. Open `edge://extensions`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select this project folder

## Usage

1. Visit a webpage
2. Highlight text
3. Choose:
   - Search
   - Copy
   - Save
4. Open the extension popup to view saved notes

## Privacy

This extension is designed to be local-first.

- Notes are stored in `chrome.storage.local`
- No external database is used
- No user account is required
- No analytics or tracking is built in

Current external interaction:

- Google search opens a new tab with the selected text as a query

## Current Limitations

- The extension does not run on restricted browser pages such as `chrome://` pages
- Some websites with unusual selection behavior may not show the tooltip consistently
- Notes are stored locally on the current browser profile only
- There is no sync, export, tagging, or editing yet

## Roadmap Ideas

- Search inside saved notes
- Edit saved notes
- Export and import notes
- Support more search engines
- Better deduplication
- Keyboard shortcuts
- Improved accessibility
- Better mobile/tablet browser support where applicable

## Open Source Notes

If you publish this repo, a good first release can stay small and focused. For this project, the strongest positioning is:

> A minimal, local-first text highlight companion for quick search, copy, and note capture.

That is clear, honest, and easy for contributors to understand.

## Contributing

Contributions, bug reports, and suggestions are welcome.

If you want to contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test manually in Chrome or Edge
5. Open a pull request with a clear description

When reporting bugs, include:

- browser name and version
- steps to reproduce
- expected behavior
- actual behavior
- screenshots or screen recording if helpful

## Local Development

There is no build step right now.

To work on the extension:

1. Edit the source files
2. Open the browser extensions page
3. Reload the unpacked extension
4. Refresh the page you are testing on

## Release Checklist

Before sharing publicly, you should ideally have:

- a proper open source license
- a few screenshots in the README
- cleaned up icons and branding
- a short issue template
- a short contributing guide
- a quick manual QA pass in Chrome and Edge

See the checklist below for a fuller pre-open-source review.

## Pre-Open-Source Checklist

### Project basics

- [ ] Choose and add a license file such as `MIT`
- [ ] Confirm the repository name you want publicly
- [ ] Make sure the extension name is the one you want long term
- [ ] Set a clear version in `manifest.json`
- [ ] Add a proper `LICENSE` file
- [ ] Add a `CONTRIBUTING.md` file if you want outside contributions
- [ ] Add a `.gitignore` if needed

### Repository polish

- [ ] Add real screenshots to this README
- [ ] Make sure the icons folder contains final assets
- [ ] Clean up naming consistency across repo, popup title, and README
- [ ] Remove dead comments, test snippets, and unused files
- [ ] Check spelling and grammar in public-facing text

### Code and safety

- [ ] Test the highlight tooltip on multiple websites
- [ ] Test copy, search, save, open-source-link, and delete flows
- [ ] Test extension reload behavior
- [ ] Check for console errors in the extension and page context
- [ ] Review permissions and keep them minimal
- [ ] Review all places where user/page data is rendered
- [ ] Verify links are safely handled

### Product clarity

- [ ] Be clear about what the extension does and does not do
- [ ] Document current limitations honestly
- [ ] Decide whether this is Chrome-only or Chrome-and-Edge officially
- [ ] Decide whether you want to support other Chromium browsers

### Open source readiness

- [ ] Decide how you want contributions handled
- [ ] Add issue templates if you want structured bug reports
- [ ] Add a pull request template if you want contributors
- [ ] Decide whether you want a roadmap in the README or in GitHub Issues
- [ ] Decide whether you want to accept feature requests broadly or keep scope tight

### Store / distribution readiness

- [ ] Decide whether this is GitHub-only or later Chrome Web Store ready
- [ ] Prepare store icons and promotional images if publishing to a browser store
- [ ] Review browser-store privacy disclosure requirements
- [ ] Double-check the extension description and screenshots for store use

## Good Files To Add Next

If you want this to feel more complete as an open source repo, these are the best next files to add:

- `LICENSE`
- `CONTRIBUTING.md`
- `.github/ISSUE_TEMPLATE/bug_report.md`
- `.github/pull_request_template.md`

## Suggested GitHub Topics

When you create the GitHub repo, these topics would fit well:

- `chrome-extension`
- `browser-extension`
- `manifest-v3`
- `javascript`
- `productivity`
- `notes`
- `highlight`
- `local-first`

## License

Add your license here after you choose one.

Example:

```md
## License

MIT
```
