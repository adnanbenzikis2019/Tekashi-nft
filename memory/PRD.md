# KAGE NEKO — NFT Landing Page (PRD)

## Original Problem Statement
"Website landing page NFT for my project called KAGE NEKO get inspired from art"
User uploaded one artwork: a samurai/ninja cat with conical hat, katana, purple eyes, moon, cherry blossoms, torii gate — dark Edo-noir aesthetic.

## User Choices (locked)
- Sections: Hero + About + Collection + Mint + Roadmap + Team + FAQ
- Mint: visual-only "Coming Soon" button + countdown timer (no wallet connect)
- Blockchain: Ethereum
- Visuals: hero artwork + locked-card CSS placeholders (user will upload more later)
- Socials: "#" placeholders

## Architecture
- **Backend**: FastAPI + MongoDB. Endpoints: GET /api/, GET /api/mint/stats, POST /api/waitlist (idempotent on email), GET /api/waitlist/count, POST/GET /api/status.
- **Frontend**: React (CRA) + Tailwind + shadcn/ui. Single landing route at `/`. Sections in `/app/frontend/src/components/site/*.jsx`.
- **Design system**: Edo-Noir dark theme (#050208 + #9F7AEA + #D4AF37). Fonts: Cormorant Garamond (display), Manrope (body), Shippori Mincho (kanji), JetBrains Mono.

## Implemented (Dec 2025)
- Hero with bleeding artwork, vertical kanji 暗殺者, enso moon, kanji watermark 影猫, stats strip.
- About with Edo lore + tri-bento meta.
- Collection grid (8 NFT cards, 1 revealed, 7 locked with 謎 kanji + rarity tags).
- Mint: countdown to 2026-09-21 + stats + waitlist form (sonner toasts) + disabled "Coming Soon" CTA.
- Roadmap: vertical timeline, 4 phases with diamond nodes.
- Team: 4 anonymous shinobi (Kuro/Sumi/Tetsu/Kaze).
- FAQ: shadcn Accordion with 6 questions.
- Sticky Navbar (smooth scroll + mobile drawer) + Footer with kanji.
- Falling petals (CSS) + grain noise overlay.

## Backlog (P1/P2)
- P1: Upload more NFT variations (user said they'd send them) — replace locked placeholders progressively.
- P1: Real Twitter/Discord/OpenSea links.
- P2: Wallet connect (RainbowKit / Web3Modal) when mint contract is deployed.
- P2: $KAGE staking dashboard (phase III).
- P2: Animated lore drops / individual NFT detail pages.

## Next Action Items
1. User to provide additional artwork variations for the Collection grid.
2. User to provide real social links.
3. Decide final mint date and update `/api/mint/stats` in `server.py`.
