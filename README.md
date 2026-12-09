<div align="center">
  <img src="./northstar-banner.svg" alt="Northstar Start — a calmer place to begin" width="100%" />
  <h1>Northstar Start</h1>
  <p><strong>A thoughtful new tab for your everyday web.</strong></p>
  <p>
    <a href="https://northstar-start.vercel.app/"><img src="https://img.shields.io/badge/OPEN_LIVE_DEMO-0071E3?style=for-the-badge&logo=vercel&logoColor=white" alt="Open live demo" /></a>
    <a href="#install-in-brave"><img src="https://img.shields.io/badge/INSTALL-IN_BRAVE-252525?style=for-the-badge&logo=brave&logoColor=white" alt="Install in Brave" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-4C9A75?style=for-the-badge" alt="MIT License" /></a>
  </p>
  <p>Search · shortcuts · notes · focus sessions</p>
</div>

---

Northstar Start is a responsive new-tab dashboard and a small Manifest V3 extension for Brave and Chromium. It brings your search, favorite sites, and a focus timer together in a clean, calm space.

**[Open the live demo ↗](https://northstar-start.vercel.app/)**

## ✨ What you can do

| Area | What’s inside |
| --- | --- |
| **Start page** | Live clock and date, with 12/24-hour display, optional seconds, and a choice of soft color scenes. |
| **Search** | Choose Brave Search, DuckDuckGo, or Google. Search opens with the provider you selected. |
| **Shortcuts** | Add, edit, and remove the sites you want close at hand. |
| **Focus** | Run a 25-minute focus session, pause or resume it, reset it, and get a completion notice. A running session resumes after a reload. |
| **Quick note** | Keep a small note on the page. It stays in this browser profile. |
| **Personalize** | Show or hide dashboard cards and tune the page to your routine. |

The page also includes an illustrative browser-style frame. Its tabs, address field, privacy indicators, and story cards are UI demonstrations; they do not control Brave itself or report live browser protection data.

## 🚀 Install in Brave

1. Get the project with **Code → Download ZIP** on GitHub, or clone it:

   ```sh
   git clone https://github.com/Srikousick1224/northstar-start.git
   ```

2. Open `brave://extensions`.
3. Turn on **Developer mode**.
4. Choose **Load unpacked** and select the extracted `northstar-start` folder.
5. Open a new tab to use Northstar Start. To uninstall it, return to the extensions page and choose **Remove**.

There is no build step, package installation, or external service account required. The live demo works directly in a browser without installing the extension.

### Optional Windows preview

The repository includes `Launch Northstar in Brave.ps1`, which starts Brave with Northstar in a separate preview profile. That profile is created in `.northstar-brave-profile` inside the project folder. Delete that folder after closing the preview if you no longer need it.

## ⌨️ Keyboard shortcuts

- `Ctrl+K` — focus web search
- `Ctrl+Shift+F` — start or pause the focus timer

The surrounding browser may reserve other key combinations for its own controls.

## 🔐 Storage and privacy

- Notes, preferences, shortcuts, and timer state are saved in the current browser profile using local storage.
- There is no account, cloud sync, or Northstar server database.
- When you submit a search, the query goes to the search provider you chose.
- The privacy and news cards are sample UI content, not a live Brave feed.

## 🧭 What this project is

Northstar Start is a website and new-tab extension. It is **not a standalone browser**: it does not include Chromium, manage real browser tabs, access browsing history, synchronize a browser profile, or implement Brave Shields.

The design takes inspiration from Apple's generous spacing, clear typography, and rounded blue calls to action while keeping Northstar's name, compass mark, and interface original. Northstar Start is independent and is not affiliated with Apple or Brave Software.

## 🛠️ Built with

Plain HTML, CSS, and JavaScript, plus a Manifest V3 extension manifest. The project is static and has no runtime dependencies.

## 🔎 Reverse-engineering notes

REA was used to inspect the installed Brave application. The scan reported native executable metadata but no recoverable UI components, so this project is an original implementation informed by public browser behavior rather than recovered proprietary source.

## 📄 License

Released under the [MIT License](./LICENSE).
