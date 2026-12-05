# Minty

## Specs

A change to colors or theme behavior starts from a spec in `docs/specs/vX.Y.Z-<slug>.md`. Small fixes go without one. The `Status:` line near the top of each spec says where it stands:

- `ready-for-agent`: the spec is settled and can be built. Set by whoever writes the spec.
- `implemented`: the change is built and in a PR. The implementing agent sets it in that PR.
- `released (X.Y.Z)`: the version shipped. Set after the release PR merges.

## Names

Read `GLOSSARY.md` before naming token kinds or UI surfaces in code, specs, commits or the README, and use its terms. A term it lacks goes in your plan or PR.

Modern UI, islands or shell colors: read `docs/vscode-modern-ui.md` first.

## Checks

Run `npm run build` and `npm run check` before a PR; both must pass. `themes/*.json` is generated from `src/` by `npm run build` and committed: change `src/palette.mjs` or `src/theme.mjs`, rebuild, and commit the regenerated JSON with them.

Which color a TS token gets: `npm run tokens <file>`.

## Releases

A release is one branch `vX.Y.Z-<slug>` and one PR, containing:

- the version in `package.json`;
- a `CHANGELOG.md` entry for the version;
- the README palette table and the `.vsix` filename in its install command.

## Agent skills

### Issue tracker

Specs and tickets are markdown files in `docs/specs/`, closed through PRs. See `docs/agents/issue-tracker.md`.

### Triage labels

Default names, used as ticket `Status:` values. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context. See `docs/agents/domain.md`.
