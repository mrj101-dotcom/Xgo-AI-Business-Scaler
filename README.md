# Xgo AI Business Scaler v1.0

A repeatable AI services system — package your AI skills into services, clients, projects, delivery workflows, templates, income tracking and monthly goals.

**Original Xgo app. Single file: `index.html`. No external resources, no network calls, no accounts. Data is stored only on this device (localStorage).**

## The idea (Joel's pick — YouTube idea 12)

From the video "12 INSANE Claude Code Use Cases To Make Money In 2027" by Christian Peverelli: idea 12, "Scaling your AI business" — package skills and workflows into a repeatable system. This app is the system itself, built around the other 6 ideas Joel picked from the same video:

| # | Service in this app | Video idea |
|---|---|---|
| 1 | 3D Space Modelling | 2 — model rooms in 3D, quote, turn into a website |
| 2 | Automated Design Systems | 3 — one design into 20–30 versions |
| 3 | AI Building Inspection | 5 — photos of walls/slabs, fault report as PDF |
| 4 | Content Repurposing | 8 — long video/podcast into clips, captions, thumbnails, posts |
| 5 | Data Visualisation | 10 — messy spreadsheets into interactive dashboards |
| 6 | Indie Game Development | 11 — build and sell indie games / custom games |

## What it does

- **Dashboard** — services, clients, active projects, income this month, goal progress, pipeline by status.
- **Services** — the 6 services above, each with a plain-English description, who it is good for, and a workflow step count.
- **Clients** — add/remove clients (name, business type, interested service, contact).
- **Projects** — start a project from a client + service, agreed price (optional), status pipeline: Lead → Quoted → In progress → Delivered → Paid. Move forward, filter by status, remove.
- **Workflows** — a delivery checklist per service (6 steps each), ticked off as you go, progress saved on this device, reset per service.
- **Templates** — Quote, Intake, Delivery, Invoice, Follow-up. Tap to preview, edit the words, copy to send.
- **Income** — manual income entries (date, description, amount), all-time and this-month totals, remove entries.
- **Goals** — monthly income target and projects-to-deliver target, with progress calculated from your income entries and delivered/paid projects.

## Demo data

Demo clients, projects and income entries are included so the app can be tried straight away. Delete them and add your real clients, projects and payments. Demo entries are clearly demo data.

## Honest limits

- **Planning tool only. No income promises.** Any prices or earnings in the video are the presenter's claims, not guarantees and not verified. Set your own prices.
- No real payments, invoices or accounting — income is manual entry only. This is not accounting or tax advice.
- No AI is run inside the app — the services are things you deliver using AI tools; the app tracks the work.
- Data lives only in this browser's localStorage. Clear it and the data is gone.

## Testing

`node test.js` — jsdom regression tests. See `test.js` for the count.

## Files

- `index.html` — the whole app (v1.0)
- `README.md` — this file
- `test.js` — jsdom tests

---
© 2026 Joel Garland / Xgo — All rights reserved. Do not copy, redistribute or use commercially without permission.

## Contribute

Want to help add to this project? See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions are welcome via pull request and are licensed to Joel Garland / Xgo — see CONTRIBUTING.md for details.
