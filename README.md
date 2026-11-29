# Kilau

**Kilau** is a free, open-source, mobile-first photo editor for the web. It is designed around privacy: image editing runs locally in your browser, and your photos are not uploaded to a Kilau server.

## What works now

- Import JPG, PNG, WebP and browser-supported image files.
- Live preview with brightness, contrast, saturation and warmth adjustments.
- Rotate left/right.
- Center crop ratios: original, 1:1, 4:5 and 16:9.
- Before/after comparison.
- Undo/redo and reset.
- Export the edited image as PNG at the processed image's pixel dimensions.
- Installable PWA shell with offline app-shell caching after the first successful visit.
- Responsive interface for desktop and mobile.

## Project principles

- **Free for everyone:** no account, subscription or paywall for core editing.
- **Open source:** MIT license; contributions are welcome.
- **Privacy first:** images are processed in the browser and are not sent to a Kilau backend.
- **Accessible and mobile-first:** keep the editor usable on phones and desktops.
- **Transparent dependencies:** third-party code, assets, fonts and models must be documented.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, Zustand, pnpm workspaces.

## Run locally

```bash
corepack enable
pnpm install
pnpm dev
```

## Workspace

- `apps/web` — browser application
- `packages/engine` — framework-independent edit document and operations
- `packages/ui` — shared UI package (scaffold)
- `packages/face` — future face-processing package (scaffold)
- `presets/` — community presets and assets
- `docs/` — architecture and privacy notes

## Roadmap

1. MVP: import, adjustments, rotate, crop ratios, comparison, history and export.
2. More editing tools: exposure, highlights, shadows, curves, HSL and filters.
3. Creative tools: layers, text, stickers, collage and background removal.
4. Local projects, batch editing, accessibility, localization and expanded offline support.
5. Optional AI tools and community preset ecosystem.

## Free hosting

The project includes a GitHub Pages deployment workflow. GitHub Pages is subject to GitHub's current account and usage limits; the source code remains freely available under the MIT License.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Do not submit assets, fonts or models without clear redistribution rights.
