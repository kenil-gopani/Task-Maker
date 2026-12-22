<div align="center">

# Task Formatter `v5`

**Turn rough daily notes into a clean, copy-ready update in seconds.**

A single-file, zero-dependency web app for formatting daily task lists—with live preview, smart bullet cleanup, dark/light themes, local & optional cloud sync, and optional AI polishing.

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2569ce?style=flat-square&logo=githubpages&logoColor=white)](https://kenil-gopani.github.io/Task-Maker/)
[![License: MIT](https://img.shields.io/badge/License-MIT-087458?style=flat-square)](LICENSE)
[![Single File](https://img.shields.io/badge/Architecture-Single_HTML_File-465b74?style=flat-square)](#project-structure)
[![No Build Step](https://img.shields.io/badge/Build-None_Required-465b74?style=flat-square)](#getting-started)

[Live Demo](https://kenil-gopani.github.io/Task-Maker/) · [Features](#features) · [Getting Started](#getting-started) · [AI Polishing](#ai-polishing--privacy) · [Contributing](#contributing)

</div>

---

## Preview

Paste raw lines on the left—get a clean, consistently formatted message ready to copy on the right:

<table>
<tr>
<th width="50%">Input</th>
<th width="50%">Formatted Output</th>
</tr>
<tr>
<td>

```text
- Reviewed the sign-in flow
2) Fixed the mobile navigation menu
[x] Added tests for form validation
```

</td>
<td>

```text
Date : 21-12-2026

- Reviewed the sign-in flow
- Fixed the mobile navigation menu
- Added tests for form validation

I am leaving for the day. 👋
```

</td>
</tr>
</table>

---

## Features

| Feature | Details |
| --- | --- |
| **Live formatting** | Updates the message preview as you type—one nonempty line becomes one bullet, with a subtle duplicate-task warning if lines repeat. |
| **Smart marker cleanup** | Automatically strips `-`, `*`, `•`, `‣`, `–`, `—`, numbered lists (`1.`, `2)`), and checkboxes (`[ ]`, `[x]`), including nested and empty marker-only lines. |
| **Output format options** | Switch between bullet styles (`-`, `•`, `1.`) and date formats (`DD-MM-YYYY`, `YYYY-MM-DD`, `DD MMM YYYY`), saved automatically in `localStorage`. |
| **Closing note & presets** | Persists your custom closing note across reloads, with quick preset chips (**Leaving**, **Wrapping up**, **WFH tomorrow**, **None**). |
| **Recent updates history** | Saves your latest 30 formatted updates locally by date inside the **History** dialog—review, re-copy, restore, or delete past entries. |
| **Copy, download & share** | One-click copy (with clipboard fallback), download as `.txt`, or native **Share** on supported devices. |
| **Dark & light themes** | Glassmorphic responsive UI that adapts from mobile (`≤349px`) to desktop, updates `theme-color`, and remembers your theme choice. |
| **Self-contained** | Embedded **DM Sans** fonts, favicon, Apple touch icon, link-preview metadata, and Google Tasks logo—no build step or bundler. |
| **Auto-save & cloud sync** | Debounced local draft auto-save in `localStorage` (`Ctrl+S` to save immediately), plus optional Firebase anonymous sync when available. |
| **Optional AI polish** | Refines grammar and clarity using Gemini or on-device browser AI, with **Cancel**, an **Original / Polished** toggle, and strict number/structure checks. |

---

## Getting Started

### Use Online

Open the hosted app directly—no installation needed:

> **[https://kenil-gopani.github.io/Task-Maker/](https://kenil-gopani.github.io/Task-Maker/)**

### Run Locally

```bash
git clone https://github.com/kenil-gopani/Task-Maker.git
cd Task-Maker
```

Then either:

- **Serve locally (recommended)** so IndexedDB and ES modules work as expected:
  ```bash
  python -m http.server 8000
  ```
  and visit `http://localhost:8000`.
- **Or open directly** by double-clicking `index.html` in your browser.

---

## Usage & Shortcuts

| Action | How |
| --- | --- |
| Format & save update | Click **Format update** or press `Ctrl + Enter` (`⌘ + Enter` on macOS) |
| Save tasks immediately | Click **Save tasks** or press `Ctrl + S` (`⌘ + S` on macOS) |
| Load sample tasks | Click **Try an example** in the empty preview state |
| Polish wording / cancel | Click **Polish with AI**; click **Cancel** while in flight, or toggle **Polished / Original** after |
| Change output format | Pick `-` / `•` / `1.` and `DD-MM-YYYY` / `YYYY-MM-DD` / `DD MMM YYYY` above the preview |
| Export update | Click **Copy message**, the **Download `.txt`** button, or **Share** (when supported) |
| Browse past updates | Click **History** in the top navigation bar to restore, copy, or delete entries |
| Clear with Undo | Click **Clear**, then use the toast **Undo** button to restore |
| Reset date | Click **Today** next to the date picker |
| Switch theme | Click the sun/moon icon in the top-right navigation bar |
| Manage API key | Click **Gemini API key** in the top navigation bar |

---

## AI Polishing & Privacy

**Format update** always works locally with zero network requests. Clicking **Polish with AI** follows a three-step fallback:

1. **Gemini API** — Used when you enter a Gemini API key in the settings modal (calls `gemini-3.5-flash-lite` directly from your browser).
2. **On-device browser AI** — Used automatically when no key is set and the browser exposes `window.Rewriter`.
3. **Basic formatting fallback** — Keeps your cleaned bullets untouched if neither AI option is available.

### Safeguards

- **Strict validation:** AI responses are checked to preserve quantities, decimals, percentages, and IDs, and to reject unexpected headings or extra bullets. Any point that fails validation falls back to your original line with a clear status message.
- **No accidental overwrites:** Your original tasks stay untouched in the editor, and standard formatting remains available even while an AI request is in flight (with a 22-second timeout).

### Where Data Is Stored

| Data | Storage | Notes |
| --- | --- | --- |
| **Tasks & drafts** | `localStorage` + optional Firebase | Auto-saved locally after typing pauses; synced to Firebase Firestore under an anonymous session when saved/formatted. |
| **Update history** | `localStorage` | Stores up to 30 recent updates locally by date (never uploaded to Firebase). |
| **Note, format & theme** | `localStorage` | Persists closing note, bullet style, date format, and dark/light mode per origin. |
| **Gemini API key** | Session memory or IndexedDB | Never stored in task data or sent to Firebase. Saved keys are AES-GCM encrypted in IndexedDB; anyone with access to the same browser profile can reveal them. |

---

## Project Structure

```text
Task-Maker/
├── index.html   # Complete self-contained application (HTML, CSS, JS, fonts, icon & logo)
├── LICENSE      # MIT License
└── README.md    # Project documentation
```

---

## Contributing

Contributions and bug reports are welcome:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes in `index.html` and test them locally.
4. Commit your changes: `git commit -m "Describe your change"`
5. Push the branch and open a Pull Request.

---

## License

Licensed under the [MIT License](LICENSE).
