# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`@ratiofu/timerjs`: a tiny microsecond-precision timer, ESM only. Not published from this repo anymore. All code is in `src/index.ts`.

## Toolchain

Vite+ (`vp`) is the only dev dependency. It bundles Vitest (tests), Oxlint (lint and type check), Oxfmt (format), and tsdown (`vp pack`, library build). There is no direct `typescript` dependency. The `vite-plus` version is pinned in the `pnpm-workspace.yaml` catalog. Use `pnpm` (pinned with `packageManager`) and Node 26 (`.nvmrc`). Do not use corepack.

- Install: `pnpm install` (the `prepare` script runs `vp config` to install the git hooks in `.vite-hooks/`)
- Test: `pnpm test` (`vp test`). Import test APIs from `vite-plus/test`, not `vitest`. A lint rule enforces this.
- Single test: `pnpm test -t "<test name>"`
- Format, lint, type check: `pnpm check` (`vp check`). Auto-fix: `pnpm exec vp check --fix`.
- Build: `pnpm build` (`vp pack` to `dist/`, which is git-ignored)
- The pre-commit hook runs `vp staged`, which runs `vp check --fix` on staged files.

## Code constraints

- `tsconfig.json` has `isolatedDeclarations`, so Oxc makes the `.d.ts` files without TypeScript. Exports need explicit type annotations. This includes the default export in `vite.config.ts`.
- Oxfmt is set to no semicolons and single quotes (`fmt` in `vite.config.ts`).

## Architecture

- `nowMicro()` picks a clock source once, when the module loads: `process.hrtime` (Node), then `performance.now()` (browser), then `Date.now()`. It reads them from `globalThis`, so no `@types/node` is needed.
- `Timer` (default export) stores a start time from `nowMicro()`. `µs` gives the elapsed microseconds as a float. `µsec` gives the rounded value. `reset()` restarts the timer.
- Always call `performance.now()` as a method, and `bind` `hrtime` to `process`. A detached `now` causes an "Illegal invocation" error (fixed in `b5d4bd7`). Vitest runs in Node, so it tests only the `hrtime` path.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs install, check, test, and build on each push and PR. CI does not publish to npm. Actions are pinned to commit SHAs, with the version in a comment.
