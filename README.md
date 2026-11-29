# Kilau

**Kilau** is an open-source, mobile-first photo editor for the web. The first release focuses on a fast, private editing workflow: photos stay on the user's device and editing operations are stored non-destructively.

## Principles
- Client-side processing; no photo upload or tracking by default.
- Mobile-first, accessible, minimal interface.
- PWA-ready architecture and offline support planned.
- MIT licensed; third-party assets and models must be documented.

## Stack
React, TypeScript, Vite, Tailwind CSS, Zustand, Vitest, pnpm workspaces.

## Development
```bash
corepack enable
pnpm install
pnpm dev
```

## Workspace
- `apps/web` — browser application
- `packages/engine` — framework-independent editing document and operations
- `packages/ui` — shared UI package (scaffold)
- `packages/face` — future face-processing package (scaffold)
- `presets/` — community presets and assets
- `docs/` — architecture and privacy notes

## Roadmap
1. MVP: import, crop/rotate, adjustments, presets, undo/redo, export.
2. Beauty tools with transparent, user-controlled effects.
3. Layers, text, stickers, collage and creative effects.
4. Local projects, batch editing, accessibility and localization.
5. Optional AI tools and community preset ecosystem.

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Please do not submit assets or models without clear redistribution rights.
