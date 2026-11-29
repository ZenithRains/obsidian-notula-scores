# Third-Party Notices

This repository is licensed under the **MIT License** (see `LICENSE`).
The following third-party standards, assets, and software are used in accordance with their respective licenses.

---

## 1. Bravura Font & Metadata (Steinberg Media Technologies GmbH)
- **Source**: https://github.com/steinbergmedia/bravura
- **License**: SIL Open Font License (OFL) 1.1
- **Local License Text**: `OFL.txt`
- **Usage**:
  - Metric constants (`engravingDefaults`, `glyphBBoxes`, `glyphAdvanceWidths`, `glyphsWithAnchors`) extracted from official `redist/Bravura.json`.
  - Pre-extracted standalone SVG glyph outlines for the 130 Bravura SMuFL glyphs generated from official `redist/otf/Bravura.otf` under SIL OFL 1.1 terms.

## 2. SMuFL Specification & Glyph Names (W3C Music Notation Community Group)
- **Source**: https://github.com/w3c/smufl
- **Specification**: Standard Music Font Layout (SMuFL)
- **Usage**: Canonical glyph names and Unicode Private Use Area (PUA) codepoint mappings extracted from `metadata/glyphnames.json`.

## 3. SplendidGrandPiano Steinway Samples (Public Domain)
- **Source**: https://github.com/sfzinstruments/SplendidGrandPiano
- **Mirror**: https://github.com/smpldsnds/sfzinstruments-splendid-grand-piano
- **License**: Public Domain (released by AKAI into the public domain in early 2000; upstream credits kinwie with sample fixes, FLAC conversion, and SFZ mapping)
- **Usage**:
  - This plugin bundles a single-file 19-anchor Steinway Audio Sprite (`assets/piano-sprite.mp3`, 48 kbps joint-stereo MP3) inlined into `main.js` and decoded lazily on first Play.
  - All rendering, image export, and audio playback run **100% offline with zero external network requests**.
