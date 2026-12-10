# Agent instructions

## Agent skills

### Issue tracker

Issues and specs are tracked as local Markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five canonical default role labels are used unchanged: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout: root `GLOSSARY.md` plus `docs/adr/`. See `docs/agents/domain.md`.

## Installed skill sources

- **Superpowers** — OpenCode plugin registered in `.opencode/opencode.json`; provides the brainstorming → planning → implementation → review workflow skills.
- **Impeccable** — `.opencode/skills/impeccable/` plus `/impeccable` command; product context lives in `PRODUCT.md`, visual system in `DESIGN.md`.
- **agent-browser** — `.agents/skills/agent-browser/`; the CLI is installed globally and must be used for browser automation.
- **Matt Pocock skills** — `.agents/skills/` (39 skills); engineering skills read the `docs/agents/` files above.
- **graphify** — `.opencode/skills/graphify/`; invoke for any input (code, docs, papers, images) that should become a knowledge graph. Node, Python, and graphifyy are installed locally for it.
