# Issue tracker: markdown files in docs/specs/

Specs and tickets are markdown files in this repo. GitHub Issues are unused. Work lands through PRs on GitHub (`ts4f/minty`, `gh pr create`).

## Layout

- **Spec**: `docs/specs/vX.Y.Z-<slug>.md`. Its `Status:` line follows the values in `AGENTS.md`.
- **Tickets**: `docs/specs/vX.Y.Z-<slug>/NN-<slug>.md`, numbered in build order. Each ticket carries:
  - `**Blocked by:**` the ticket numbers it waits on, or `None`;
  - `**Status:**` one of the triage labels (see `docs/agents/triage-labels.md`) or `implemented`;
  - a checklist of acceptance criteria.

## Operations

- **Create a ticket**: add the next numbered file in the spec's folder, in the same format as its siblings.
- **Frontier**: tickets at `ready-for-agent` whose `Blocked by:` tickets are all `implemented`.
- **Close a ticket**: in the PR that builds it, tick its checklist and set `**Status:** implemented`. The PR body names the ticket files it closes.
- **Close a spec**: the PR that implements its last ticket also sets the spec's `Status:` to `implemented`.
- **Discussion**: comments on the PR.
