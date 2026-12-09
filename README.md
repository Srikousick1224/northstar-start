# Northstar Start

An unofficial, Brave-inspired new-tab dashboard concept built after inspecting the Brave desktop installation with REA. This is a responsive website and interaction prototype, not a browser engine or a Brave product.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. No build step or dependencies are required.

## What it does

- Browser-style tabs, navigation controls, favorites bar, and an address/search field.
- Search with Brave Search, DuckDuckGo, or Google. Search and direct HTTP(S) links open in a new tab.
- A live clock and date, plus customizable wallpaper colors, 12/24-hour time, and optional seconds.
- Add and remove top-site shortcuts.
- A quick note stored only in the current browser's local storage.
- Customization panel for visibility of dashboard cards and the favorites bar. Preferences stay in local storage.
- Responsive layout for desktop, tablet, and mobile.

## Limits of the recreation

The address bar opens sites in a separate tab. This website cannot embed Brave's Chromium engine, use browser extensions, synchronize Brave profiles, or report real Shields activity. Protection counts, focus time, and story cards are labeled as illustrative/sample content. Do not enter credentials into this prototype.

## Reference and method

The REA CLI inspected the installed Brave application directory. Its scan found a native executable family and reported metadata/fingerprint coverage, but no UI components; therefore the layout is based on public Brave New Tab customization guidance and original implementation rather than recovered proprietary source code.

## License

MIT. Northstar Start is an independent concept and is not affiliated with Brave Software.

