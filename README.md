[README.md](https://github.com/user-attachments/files/27754116/README.md)
# Kiran Thalapati — Portfolio

Personal portfolio website for **Kiran Thalapati**, HR Professional & Talent Acquisition Specialist based in Hyderabad, India.

🌐 **Live site:** _your-site.pages.dev_ (update after deployment)

---

## About

A single-page portfolio showcasing HR expertise, certifications, experience, and contact information. Built with a modern full-stack React setup and deployed on Cloudflare's edge network.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [TanStack Start v1](https://tanstack.com/start) (React 19, SSR) |
| Build Tool | Vite 7 |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 + custom design tokens |
| UI Components | shadcn/ui (New York style) + Radix UI |
| Icons | Lucide React |
| Data Fetching | TanStack Query |
| Fonts | Fraunces (display) + Inter (body) |
| Package Manager | Bun (also works with npm) |
| Deployment | Cloudflare Workers / Edge |

---

## Project Structure

```
src/
├── routes/
│   ├── __root.tsx        # HTML shell, providers, error boundaries
│   └── index.tsx         # Portfolio home page
├── components/ui/        # shadcn/ui component library
├── assets/               # Portrait, certificates, recommendation letter
├── lib/                  # Utilities and error helpers
├── hooks/                # use-mobile hook
├── styles.css            # Tailwind v4 + design tokens (oklch palette)
├── router.tsx
├── server.ts             # Cloudflare Worker entry point
└── start.ts              # TanStack Start instance
```

---

## Sections

- **Hero** — Name, tagline, and availability status
- **About** — Professional summary
- **Expertise** — Talent Sourcing, End-to-End Recruitment, HR Operations, HR Analytics & Payroll
- **Experience** — Work history and achievements
- **Certifications** — Recruitment + AI, HR Analytics, Payroll, Excel, Interview Skills
- **Contact** — Email, phone, LinkedIn

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js + npm
- [Git](https://git-scm.com)

### Run locally

```bash
# Install dependencies
bun install

# Start dev server
bun dev
```

Opens at **http://localhost:8080**

### Build for production

```bash
bun run build
```

---

## Deployment (Cloudflare)

This project is configured for **Cloudflare Workers** via `wrangler.jsonc`.

### Deploy via CLI

```bash
bun run build
npx wrangler deploy
```

### Deploy via Cloudflare Dashboard (recommended)

1. Push this repo to GitHub
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → Workers & Pages → Create → Pages
3. Connect your GitHub repo
4. Set build command: `npm run build`
5. Set output directory: `.output/public`
6. Click **Save and Deploy**

Cloudflare will auto-deploy on every push to `main`.

---

## Design System

- **Color palette:** Warm peach/blush background with deep navy and gold accents (oklch color space)
- **Animations:** `marquee`, `fade-up`, `welcome-shine`, `float-slow`, `blob`, `tilt-card`
- **Design tokens** defined in `src/styles.css` using `@theme inline`

---

## License

This project is personal and not open for redistribution. All content, images, and credentials belong to Kiran Thalapati.
