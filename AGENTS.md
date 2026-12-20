# Architecture

- Keep slide metadata and educational content in `src/lib/slides.ts`; visual scenes live in `src/components/scenes/` and share the same playback, zoom, and label state from the presentation shell.
- Use SVG/CSS for diagrams and lightweight simulations; reserve React Three Fiber for the galaxy viewer so the rest of the deck stays fast on classroom hardware.
- Keep animation time in component refs or requestAnimationFrame loops; React state stores user-facing controls only.
