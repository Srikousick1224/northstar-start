# Northstar Start

An unofficial, Brave-inspired new-tab dashboard concept built after inspecting the Brave desktop installation with REA. This is a responsive website and interaction prototype, not a browser engine or a Brave product.

## Use it in Brave

The repository root is also a small Chromium-compatible new-tab extension, which Brave supports.

1. In Brave, open `brave://extensions`.
2. Turn on **Developer mode**.
3. Choose **Load unpacked** and select this project folder.
4. Open a new tab to see Northstar Start. To remove it later, use **Remove** on the extension card.

No build step or dependencies are required. To preview the website without installing the extension, open `index.html` or serve this folder with any static file server.

On Windows, `Launch Northstar in Brave.ps1` opens Brave with the extension in a separate profile stored in `.northstar-brave-profile`. It leaves your regular Brave profile and its settings untouched.

## What it does

- Browser-style tabs, navigation controls, favorites bar, and an address/search field.
- Search with Brave Search, DuckDuckGo, or Google. Search and direct HTTP(S) links open in a new tab.
- A live clock and date, plus customizable wallpaper colors, 12/24-hour time, and optional seconds.
- A 25-minute focus timer with start, pause, resume, reset, and completion notice. It survives a page reload and has a keyboard shortcut.
- Add and remove top-site shortcuts.
- A quick note stored only in the current browser's local storage.
- Customization panel for visibility of dashboard cards and the favorites bar. Preferences stay in local storage.
- Responsive layout for desktop, tablet, and mobile.

The updated visual system uses Apple's restrained spacing, large editorial type, subtle surfaces, and rounded blue calls to action as inspiration while keeping the Northstar name and graphics original.

## Limits of the recreation

The page's address bar opens sites in a separate tab. It cannot embed Brave's Chromium engine, synchronize Brave profiles, or report real Shields activity. Protection counts, focus time, and story cards are illustrative sample content. Do not enter credentials into this prototype.

## Reference and method

The REA CLI inspected the installed Brave application directory. Its scan found a native executable family and reported metadata/fingerprint coverage, but no UI components; therefore the layout is based on public Brave New Tab customization guidance and original implementation rather than recovered proprietary source code.

## License

MIT. Northstar Start is an independent concept and is not affiliated with Brave Software.

