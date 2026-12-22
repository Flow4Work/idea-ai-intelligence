# idea.ai Intelligence

A data-backed growth workspace built for the **idea.ai (Creative Fabrica) - Influencer and Affiliate Marketing Manager** role.

- Live demo: https://idea-ai-intelligence.vercel.app
- Job posting: https://job-boards.eu.greenhouse.io/creativefabrica/jobs/5033044101

> Unofficial portfolio by Leo Park. Not affiliated with idea.ai. Built from public data only; all figures are public estimates and observations collected on 2026-12-22.

## What's inside

| Section | Contents |
| --- | --- |
| Overview | Monthly traffic estimate (1.29M visits, +181.7% MoM) with channel mix, 20 own reviews plus 13 competitor reviews, and a competitor benchmark across Higgsfield, OpenArt, SeaArt AI, Artlist, Civitai, Leonardo.ai, Runway, Krea, Fal, NightCafe, Kling AI and Dzine |
| Creator Scout | 120 YouTube creators scored for outreach fit, based on 1,423 sampled uploads |
| Growth Research | 255 tracked keywords, 52 community mentions and 18 partner and channel profiles from the research snapshot |
| Plan | 90-day roadmap for the role in 19 tasks |

idea.ai, spun off from Creative Fabrica, is a multi-modal generative AI creative platform that unites video, image, audio and 3D generation, editing tools, automated workflows and a developer GenAI API/MCP server on a coin-based subscription.

The live demo is read-only: every visitor gets a viewer session, with no sign-in and no access code. English is the default language; Korean is a toggle.

## Stack

Next.js 16 (App Router) - React 19 - TypeScript - Tailwind CSS 4 - SQLite (node:sqlite)

## Run locally

```bash
npm install
npm run dev     # http://127.0.0.1:6123
```
The database snapshot used by the demo lives in `seed/workspace.sqlite`.

## Notes on data and credentials

- No API keys or credentials live in this repository. Deployment-only settings are documented in `.env.example` and are set through the deployment platform's environment variables.
- Personal contact fields are stripped from viewer responses and from the published seed; the public demo shows aggregate and company data and public channel statistics only.
- Every metric is a public estimate (public review platforms, YouTube public stats, traffic estimates) and is labelled as such in the UI.
- AI-assisted features (Leo chat, the daily summary, review judgement) are closed to visitors on the public demo and run only where a model key is configured server side.

Rules for AI agents working in this repository: see `AGENTS.md`.
