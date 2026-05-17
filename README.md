# Claude Code Theme Customizer

**[한국어](README.ko.md) · [日本語](README.ja.md)**

A static web tool that builds a [Claude Code](https://docs.anthropic.com/en/docs/claude-code) custom theme from color pickers and downloads it as a JSON file — no sign-up required.

**Live:** https://gminji.github.io/claude-theme-customizer/

---

## Features

Open the token groups you care about and set colors — only the tokens you touch end up in the JSON:

| Group | What it controls |
|---|---|
| **Text & Accent** | Brand accent, primary / secondary text, suggestion highlight, dialog borders, memory indicator |
| **Status** | Success / error / warning / merged-PR colors |
| **Input & Mode** | Prompt border, plan mode, accept-edits mode, `!` shell entry, IDE indicator, fast mode |
| **Diff** | Added / removed line backgrounds + word-level highlights |
| **Fullscreen Backgrounds** | Message, transcript, hover, and selection backgrounds |
| **Usage Meter & Labels** | Rate-limit fill / empty, "You" / "Claude" labels |
| **Shimmer Pairs** | Animated lighter variants paired with accent tokens |
| **Subagent Colors** | Eight named colors for subagent attribution |
| **Rainbow** | Seven-color gradient + matching shimmer for ultrathink / ultraplan |

**Color formats:** `#rrggbb` · `#rgb` · `rgb(r,g,b)` · `ansi:<name>` · `ansi256(n)`

**Bases:** `dark` · `light`

**UI languages:** English · 한국어 · 日本語

---

## How to use

1. Open the live site
2. **Name:** Type your theme name
3. **Base:** Pick `dark` or `light`
4. **Tokens:** Click a swatch or paste any supported color value
5. **Download:** Click the download button to save the JSON

### After downloading

```bash
# 1. Move the downloaded file into Claude Code's themes directory
mv ~/Downloads/my-theme.json ~/.claude/themes/

# 2. In Claude Code, pick your theme
/theme
```

> Requires Claude Code v2.1.118 or later.

---

## Tech stack

- Vanilla HTML, CSS, and ES Modules — no framework
- No build step, no dependencies
- 100% client-side — your data never leaves the browser
- Deployed via [GitHub Pages](https://pages.github.com/)

---

## Local development

ES modules need an HTTP origin — `file://` will not work.

```bash
python -m http.server 8080
# or
npx serve .
```

Then open <http://localhost:8080>.

```text
index.html   page shell
styles.css   layout, dark theme, responsive grid
app.js       state, JSON build, validation, download / copy
tokens.js    token definitions (single source of truth)
i18n.js      translations + language switcher
```

---

## License

MIT
