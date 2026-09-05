---
name: xero
description: Query Xero. Not for Starling (`starling`).
---

# Xero

Use the read-only 1Password service account token in:

`/Users/danielhowells/.codex/plugins/secrets/1password-service-account.env`

Export its assignment without prompting for 1Password authentication:

```sh
set -a
. /Users/danielhowells/.codex/plugins/secrets/1password-service-account.env
set +a
```

Load the Xero credentials at runtime with `op run` using:

- `XERO_CLIENT_ID=op://keys/Xero Custom Connection/username`
- `XERO_CLIENT_SECRET=op://keys/Xero Custom Connection/credential`

Never print a credential or token or create ad hoc credential files. The CLI-managed access-token cache at `~/.example-app/xero-tokens.json` is the sole file exception; verify the directory and file remain private (0700/0600). Never copy that cache or write credentials to `.env`. The example-app CLI's stale “must be set in .env” error means environment variables; do not follow it literally.

Use the private repository `https://github.com/howells/example-app`, whose Xero CLI is `scripts/xero.mjs`. If `/Users/danielhowells/Sites/example-app` is absent, clone there with `gh repo clone howells/example-app /Users/danielhowells/Sites/example-app`, then run `pnpm install --frozen-lockfile` in that checkout. Use a clean checkout with no `.env` because the CLI loads that file over injected variables.

Run commands under `op run`; there is no `--` between `xero` and its subcommand:

```sh
cd /Users/danielhowells/Sites/example-app
XERO_CLIENT_ID='op://keys/Xero Custom Connection/username' \
XERO_CLIENT_SECRET='op://keys/Xero Custom Connection/credential' \
op run -- pnpm xero auth
```

For reads, use `revenue`, `director-loan`, `bank-transactions`, or `bank-balances --dry-run`. Plain `bank-balances` initializes SQLite and writes balance rows; it is a mutation, as are commands beginning `sync`. Run these only when the user requested that mutation. `auth` establishes CLI authentication and may update its approved token cache. Inspect current command help/source if its behaviour is unclear. Use the API/CLI directly; do not substitute browser scraping.
