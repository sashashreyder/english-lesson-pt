# English Quest

Learn English through stories and adventures.

This classroom site is a reusable lesson platform. The first lesson is **Christmas Adventure**.

## Scripts

- `npm run dev` — start the site locally
- `npm run build` — typecheck and create the production build
- `npm run preview` — preview the production build

## Adding a lesson

1. Create typed lesson data under `src/data/lessons/`.
2. Export it from `src/data/lessons/index.ts`.
3. Keep scene IDs shared across Story Check and Grammar Check.

Progress is saved in LocalStorage. Video timestamps are optional and can be added later on each scene.
