# Package extraction

## React and Tailwind packages

- No app router APIs, and no `next/image` or `next/link` unless the package is explicitly Next-only.
- State the styling contract: bundled CSS, Tailwind classes, CSS variables, style props or unstyled.
- Ship CSS variables or a CSS entrypoint when classes alone aren't enough. No safelists.

## Before calling it done

- `package.json` has name, version, type, `files`, `exports`, scripts; types are emitted or referenced.
- Build output excludes tests and examples; peers aren't bundled.
- `npm pack --dry-run`, then import and build it from the intended consumer.
- No imports left from the original app (`@/lib/*`).

## Check a small consumer

When a package includes a heavy optional feature, build a tiny consumer of one lightweight public export. Assert the result so the optimiser keeps the call. Check that the optional code and data stay out of the initial bundle or startup trace. A new re-export can still load the same dependencies.

Exercise the optional feature separately. Check that it still works, including any required styles or registration. Trace unexpected work to the import that caused it. Only declare a whole package free of side effects if every module qualifies.

## Common failures

- CSS variables or global styles left behind in the app.
- An `exports` map pointing at files that aren't emitted.
- React bundled instead of peered.
- Extracting so much that the package becomes a second application.
- Two editable canonical copies left after an in-repo extraction.
