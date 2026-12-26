# App

React, TypeScript and Tailwind v4 on Vite. Tokens are in `src/index.css`, shared components in `src/components`.

- `pnpm dev` serves the app on the port in `vite.config.ts`. `heavy pnpm build` type-checks and builds, waiting its turn if the machine is busy.
- Playwright is installed for looking at the page: launch with `chromium.launch()`.
- Other work is running on this machine. Stop only processes you started, by PID.
