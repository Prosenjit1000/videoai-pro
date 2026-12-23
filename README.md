# VideoAI Pro — Starter Prototype

A responsive React/Vite frontend starter for the VideoAI Pro concept. It includes:
- Bengali/English interface toggle
- Creator dashboard and video setup form
- Human and animal voice category selector
- Subtitle/music toggles and aspect-ratio selector
- Subscription pricing screen
- Admin/integration status screen
- Responsive layout suitable for desktop and mobile browsers

## Run locally
1. Install Node.js 20 or newer.
2. In this folder run `npm install`
3. Run `npm run dev`
4. Open the local URL printed by Vite.

Build for hosting:
- `npm run build`
- Deploy the `dist/` folder to a static hosting provider.

## Important: prototype, not a live SaaS
The current UI does not generate video, synthesize voices, charge customers, store accounts, or publish to YouTube/Facebook. Those actions require a secure backend and provider credentials. Never put secret API keys in browser code.

## Production architecture (recommended)
- Web: React + Vite (this starter)
- Android: Capacitor wrapper around the responsive web app, or a dedicated React Native client
- Backend/API: Node.js + TypeScript (or Python/FastAPI)
- Database/auth/storage: Supabase or managed PostgreSQL + object storage
- Jobs/queue: Redis + BullMQ for long-running video renders
- Video pipeline: FFmpeg worker + licensed image/video generation provider
- Narration: licensed TTS provider with Bengali and English voices; animal vocalizations and fictional talking-animal character voices should be separate modes
- Subtitles: speech-to-text provider + SRT/VTT editor
- Payments: bKash/Nagad merchant integrations and a supported international card processor; verify Bangladesh availability and settlement requirements before choosing
- Social publishing: YouTube Data API and Meta Graph API with user OAuth consent and required app review/permissions

## Required production safeguards
- Store API secrets only server-side.
- Use signed upload URLs, file-size/type limits, malware scanning, and private storage.
- Verify payment webhooks server-side; never trust a browser success redirect.
- Use subscription entitlements and usage metering on the server.
- Respect YouTube/Meta policies, OAuth scopes, rate limits, and publishing permissions.
- Obtain rights/consent for uploaded images, voices, music and likenesses.
- Label synthetic or fictional animal speech clearly where appropriate.

## Suggested first production milestone
1. Authentication and user profiles.
2. Upload and asset storage.
3. Script + TTS generation and subtitle editing.
4. FFmpeg-based video assembly and export.
5. Payment/subscription and usage credits.
6. YouTube/Facebook publishing integration.
7. Android packaging and store release.

See `.env.example` for configuration placeholders. No real credentials are included.
