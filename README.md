# Smart Search & Note Extension

A lightweight, privacy-focused browser extension that supercharges your reading experience. Highlight any text on the web to quickly search, copy, or save it as a note for later.

## Features

-   **Smart Tooltip**: Appears automatically when you select text.
    -   🔍 **Search**: Instantly open a Google search in a new tab.
    -   📋 **Copy**: Quick copy to clipboard.
    -   💾 **Save**: Save the text and the current URL to your personal stash.
-   **Notes Manager**: A clean popup interface to manage your saved highlights.
    -   View saved snippets.
    -   One-click return to the source URL.
    -   Delete old notes.
-   **Privacy First**: All data is stored locally in your browser (`chrome.storage.local`). No external servers, no tracking.

## Installation Guide

Since this extension is in development and not yet on the Chrome Web Store, you need to install it in **Developer Mode**.

### for Google Chrome

1.  Open Chrome and type `chrome://extensions` in the address bar.
2.  Enable the **Developer mode** toggle in the top-right corner.
3.  Click the **Load unpacked** button in the top-left.
4.  Navigate to and select the folder where you saved this project:
    `d:\proj\aatest\extension`
5.  The extension should now appear in your list and be active!

### for Microsoft Edge

1.  Open Edge and go to `edge://extensions`.
2.  Enable **Developer mode** in the sidebar or via the toggle.
3.  Click **Load unpacked**.
4.  Select the project folder:
    `d:\proj\aatest\extension`

## Usage

1.  **Browse**: Go to any article or webpage (e.g., [Wikipedia](https://en.wikipedia.org/wiki/Main_Page)).
2.  **Highlight**: Select some text. The Smart Tooltip will appear.
3.  **Interact**: Click an icon in the tooltip to perform an action.
4.  **Review**: Click the extension icon (puzzle piece or pinned icon) in your browser toolbar to see and manage your saved notes.

## Troubleshooting

-   **Tooltip not showing?**
    -   If you just installed the extension, try **refreshing the page**. Content scripts only run on pages loaded *after* the extension is installed.
    -   Note that some system pages (like `chrome://` URLs) do not allow extensions to run.
-   **"Error loading" message?**
    -   Go to the extensions page and click the **Errors** button or **Retry**.
