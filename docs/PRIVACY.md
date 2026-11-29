# Privacy

Kilau is designed for local-first image editing.

- Imported photos are processed in the browser and are not uploaded to a Kilau backend.
- No analytics, telemetry, tracking pixels, or remote image processing are included.
- The service worker caches the application shell and same-origin app assets for offline access; it does not upload or persist user photos.
- Exported images are created locally by the browser.

Do not add analytics, telemetry, remote image processing, or third-party upload behavior without explicit review and clear user consent.

When local project persistence is introduced, document what is stored, where it is stored, how long it remains, and how users can clear it.
