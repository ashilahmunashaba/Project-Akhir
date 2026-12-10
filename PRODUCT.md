# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

DEARLY serves two primary users equally:

- **Senders** — people choosing a design, writing a personal message, and sharing a greeting card for an occasion.
- **Recipients** — people opening the shared card link and experiencing the envelope reveal and the message.

## Product Purpose

DEARLY turns a little gesture into a beautiful memory: a digital greeting card that a sender can personalize and a recipient can open without friction. Success means a sender completes and shares a card, and a recipient can open and keep it.

## Positioning

A digital greeting card whose differentiators are both the creation side (a template editor with 8 categories and 16 designs) and the receiving side: a self-contained card URL with a procedural 3D envelope reveal, delivered entirely in the browser with no account or backend.

## Operating Context

The journey runs from categories to design selection, a three-panel editor with live preview, a final preview/share step, and a standalone `/card#c=<payload>` link that the recipient opens. Interface copy is in Indonesian. Development uses `npm run dev` on Vite port 5174; production output is built with `npm run build`.

## Capabilities and Constraints

- Frontend-only: Vite + HTML + CSS + vanilla JavaScript (ES modules), Three.js, and Lucide icons.
- No backend, no accounts, no server-side storage: card data is normalized into a URL payload.
- 8 categories and 16 design templates are currently available (per `README.md`).
- The recipient page supports copying the link, sharing via WhatsApp, and downloading a PNG.
- Publication has not happened yet; the README says deployment is awaiting approval. Treat this as an open decision, not a shipped fact.
- No testimonials, customers, pricing, or licensing claims are established.

## Brand Commitments

Name: **DEARLY**. Tagline: **"The Beauty of Little Things."** Voice: small gestures and beautiful memories, expressed in Indonesian copy. A butterfly monogram/wordmark already exists in the project. Exact palette, typography, and component rules are visual decisions for DESIGN.md, not product truth.

## Evidence on Hand

- `README.md` documents the routes, development phases, and current status.
- `src/data/` contains the categories, How It Works steps, and design templates.
- `src/three/` contains procedural butterfly, hero-card, and envelope scenes.
- `public/favicon.svg` is the butterfly monogram.
- No customer research, testimonials, analytics, or live deployment evidence is present in the repo.

## Product Principles

- Make a small gesture feel memorable, not merely functional.
- Keep the entire card journey in the browser, free of accounts and server dependency.
- Give both sides a deliberate experience: editor control for the sender, a reveal moment for the recipient.
- Preserve the established DEARLY name, tagline, and Indonesian voice.
