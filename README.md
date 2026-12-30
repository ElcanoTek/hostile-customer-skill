# hostile-customer-skill

An MIT-licensed, cross-agent **Agent Skill** that turns your AI into a skeptical, BS-allergic customer and brutal-simplicity editor **before** you spend a dollar on printing, manufacturing, or ads.

Part of [**Concepción**](https://concepcion.ai) — the open workbench for agent-powered entrepreneurs, sponsored by [ElcanoTek](https://elcanotek.com).

## Why this exists

Most AI chats are far too polite. Tell an AI about your side-business idea and it will applaud your "innovative value proposition." Then real strangers on a phone close the tab in eight seconds because they cannot tell what it costs, when it ships, or why they should trust it.

Nobody is raising VC money for a custom wedding book, a niche workbook, or a weekend micro-business. The only person whose opinion matters is a skeptical stranger with a credit card.

`hostile-customer` gives your AI two blunt, structured modes:

1. **The Skeptical Stranger** — a first-10-seconds phone teardown, credit-card trust check, AI-slop detector, and checkout friction audit.
2. **The Razor** — a brutal-simplicity pass that cuts half the words, collapses premature pricing tiers, and kills unnecessary automation until you have your first paying customers.

## Works with any AI

Because this skill is plain Markdown following the open [Agent Skills](https://agentskills.io) format, you are never locked into one vendor:

- **Claude app / web or ChatGPT:** Paste the raw [`SKILL.md`](https://raw.githubusercontent.com/ElcanoTek/hostile-customer-skill/main/SKILL.md) URL (or its text) into a new chat along with your product link or draft copy, and ask for a Round 1 Hostile Customer review.
- **Claude Code, Codex, Antigravity, Crush, Hermes, OpenClaw:** Install directly with [`npx skills`](https://skills.sh) or copy this repo into your agent's skills directory:
  ```bash
  npx skills add ElcanoTek/hostile-customer-skill
  ```

## What's inside

- [`SKILL.md`](SKILL.md) — Core instructions, safety/trust boundary, and workflow.
- [`references/skeptical-stranger.md`](references/skeptical-stranger.md) — First-10-seconds phone checklist, credit-card trust leaks, and AI-slop detector.
- [`references/the-razor.md`](references/the-razor.md) — Five cuts to strip bloat, tiers, and premature automation.
- [`references/scorecard.md`](references/scorecard.md) — Structured two-round P0/P1/P2 review template.

## Development & tests

Zero runtime dependencies. Requires Node.js 20+ only to run the validation test suite:

```bash
node --test tests/*.test.mjs
```

## License

[MIT](LICENSE)
