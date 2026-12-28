# Design websites

The user recreates website designs here for fun and muscle memory, often while watching a series. React (plain JS) + Tailwind v4. Use short, plain sentences. No emojis.

- One folder per design, copied from `_template`. All designs share the root `node_modules`; add packages at the root.
- `npm run new <name>` creates a design and starts it. `npm run dev <name>` opens one; without a name it opens the one edited last.
- The user writes the designs. Don't write or edit design code unless asked. If they ask how to do something, show the smallest snippet.
- No tracking, quizzes, logs or todo items here.

## How it connects

- `_template/`: the starting files, copied for every new design. Changing it affects only designs made later.
- `scripts/new.js`: copies `_template` to `<name>/`, sets the page title, then starts it.
- `scripts/dev.js`: finds the design (any root folder with `src/App.jsx`) and starts it.
- `scripts/serve.js`: used by both. Runs Vite with the design's folder as its root.
- `vite.config.js`: one config for all designs (React and Tailwind plugins).
- In a design: `index.html` loads `src/main.jsx`, which loads `src/index.css` (Tailwind and `@theme`) and shows `src/App.jsx`.

## Commits

Only when asked. Commit everything and push. Short message naming the design. This is the user's personal GitHub (`umeshdannarapu`, remote host `github-personal`); keep the identity in the repo's local git config.
