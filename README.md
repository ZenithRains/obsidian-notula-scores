# Notula Music Scores for Obsidian

Notula Music Scores renders fenced `notula` blocks and inline `notula:...` snippets as standalone SVG paths and plays them with Web Audio. The plugin works in Reading view and Live Preview on Obsidian 1.4 and later across desktop and mobile (`isDesktopOnly: false`). Scores follow your vault theme and need no local music font.

Engine repository: [ZenithRains/notula](https://github.com/ZenithRains/notula) · [Online Playground](https://zenithrains.github.io/notula/)

## Build and install

1. From the repository root, run `npm ci` and `npm run build` (generates `main.js` in the repository root).
2. Copy `main.js`, `manifest.json`, and `styles.css` from the repository root into your vault’s `.obsidian/plugins/notula-scores/` directory.
3. Reload Obsidian. In **Settings → Community plugins**, enable **Notula Music Scores**.

## Score blocks

````markdown
```notula
% notula: zoom=1.25 view=panorama speed=0.75 audio=on sound=builtin theme=inherit
\clef treble \key g \major \time 3/4
\relative c'' { d4 g,8( a b c) | d4 g,4 g4 | g2. |. }
```
````

The optional `% notula:` comment must be the first non-empty line. Set `zoom` and `speed` to values from `0.5` to `2`, `view` to `wrap` or `panorama`, and `audio` to `on` or `off`. Use `sound=builtin` for the offline synth or `sound=smplr` for the sampled grand piano. `theme=inherit` uses the surrounding text color. Unknown or invalid directives are ignored.

In the **Notula Music Scores** settings tab, configure **Default zoom**, **Default view**, **Default playback speed**, **Sound source**, and **Export theme** for the vault. A block header overrides the corresponding global defaults. Toolbar changes take precedence for the current rendered block. Select the zoom percentage to reset that block to 100%. Changing speed during playback starts the score again at the selected rate.

**Wrap** reflows the systems to fit the available width. **Pano** displays one horizontal score and follows the active notes during playback. Drag the score, use the horizontal scrollbar, or scroll horizontally with a trackpad or touch gesture to pause following. Select **Resume follow** to return to the current note. Use Tab to reach the controls with the keyboard.

## Export image

Hover over a score to reveal the toolbar, or use Tab to reach its controls. On touch screens, the toolbar is visible. Open the export button menu and choose **Copy PNG** to copy to a supported clipboard, **Save PNG (2×)** to save a raster image, or **Save SVG** to save a standalone vector image.

The **Export theme** setting offers **Print light (white)** by default, **Follow current theme**, and **Transparent (SVG only, white for PNG)**. Wide scores in **Pano** automatically export PNG at a lower scale when 2× exceeds the device’s canvas limits. Use **Save SVG** for ultra-wide scores that exceed those limits even at 1×.

On desktop, saves normally go to your downloads. On mobile, saves go to the vault’s attachment location. When the attachment path API is unavailable, the plugin saves next to the source note, or in the vault root when the note path is unavailable. Image export works 100% offline with zero network requests.

## Playback and offline privacy

This plugin works **100% offline with zero external network requests** — rendering, image export, and Steinway grand piano playback all run locally inside Obsidian.

**Grand piano (offline)** is selected by default under **Sound source**. It bundles a compact single-file 19-anchor public-domain Steinway Audio Sprite (MP3, cross-platform across desktop and mobile) that is lazily decoded on your first **Play** click and cached in memory for instant playback across all notes. Startup and note browsing incur zero audio decoding overhead.

If Web Audio decoding is unavailable on a device, playback automatically falls back to the built-in offline **Felt piano (synth)**. You can also choose **Felt piano (synth)** in **Settings → Notula Music Scores**, or override an individual block with `% notula: sound=builtin` or `% notula: audio=off` on the first non-empty line.

AKAI released the SplendidGrandPiano Steinway samples into the public domain; the upstream collection credits kinwie for sample fixes and SFZ mapping. [SplendidGrandPiano](https://github.com/sfzinstruments/SplendidGrandPiano) · [Third-party notices](THIRD_PARTY_NOTICES.md) · [Bravura OFL 1.1](OFL.txt)
