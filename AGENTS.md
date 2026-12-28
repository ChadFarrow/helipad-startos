# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep the `idmap` on LND's mount, and don't copy the macaroon onto `main`** — Helipad runs unprivileged and reads LND's root-owned macaroon only through that remap; a copy on `main` would put a node credential in every backup.
- **Keep `main` throwing on a missing password or LND address** — it is what makes the password task blocking and stops the service coming up disconnected.
- **Keep the reactive read of LND's `tls.cert` in `main`** — it looks unused, but Helipad's main branch pins the exact certificate it read at its start. Without the re-run it goes silent after LND reissues its certificate, with a green health check.
- **The next build of this fork is in `UPDATING.md`, "The next build"** — `startos/helipadMain.ts` is the only place that names the Helipad commit and image.
