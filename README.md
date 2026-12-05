# Midnight Flare

A dark neon VS Code theme with italic keywords, inspired by the "popping and locking" style.

## Palette

Four levels of hierarchy: alerts (Better Comments `!`, `FIXME`) → structure (keywords, functions, classes) → content (neutral variables, strings, numbers) → background (comments, punctuation, guides). Keywords are the only italic.

| Role | Color |
|---|---|
| Editor / sidebar / chrome | `#181822` / `#13131B` / `#101017` |
| Text & variables | `#D9D9E5` |
| Keywords / tags (italic) | `#F2678E` |
| Strings | `#5FD4BC` |
| Functions | `#A9DC62` |
| Classes / types | `#EFC862` |
| Parameters | `#C9BCF5` |
| Properties | `#AEB6E8` |
| Numbers / constants | `#F2A060` |
| Built-ins / decorators | `#C3A0F0` |
| Operators / attributes | `#86B8E0` |
| Comments | `#7C7C96` |
| Accent (cursor, active tab) | `#FF2E63` |

## Better Comments Next

Recommended tags (tinted backgrounds, no clashes with syntax colors) live in
[`better-comments-settings.json`](better-comments-settings.json). Paste them into your user `settings.json`.

## Development

Press `F5` to open an Extension Development Host with the theme loaded.
Use **Developer: Inspect Editor Tokens and Scopes** to see which scope a token has.
Sample files for previewing are in `samples/`.
