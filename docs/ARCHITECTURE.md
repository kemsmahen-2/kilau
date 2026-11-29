# Architecture

The editor is split into a browser application and framework-independent packages.

- `apps/web`: React UI, browser APIs, import and export.
- `packages/engine`: serializable edit document and pure editing operations.
- `packages/ui`: shared components.
- `packages/face`: reserved for optional face-landmark capabilities.

Edits should be represented as data rather than destructive pixel mutations. Preview rendering may use reduced resolution; export should use the original image dimensions. Expensive processing should move to workers when introduced.
