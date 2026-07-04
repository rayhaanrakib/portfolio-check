# Rakibul Islam Rayhan — Developer Portfolio

A production-ready, Awwwards-quality personal portfolio for **Rakibul Islam Rayhan**, a self-taught full-stack developer (MERN + PostgreSQL/Prisma) from Bangladesh.

Built as a **read-only / GET-only** Next.js app. Every piece of content is loaded from local JSON files through a single typed data-access layer, so the site can be updated by changing data alone — no code changes, no redeploys. A real backend can be swapped in later without touching any component.

## Live URL

**TODO:** Deploy to Vercel and paste the production URL here before submission.

```
https://rakibul-islam-rayhan.vercel.app
```

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript strict mode
- **Styling:** Tailwind CSS v4 with custom CSS design tokens
- **Animation:** Framer Motion + GSAP + ScrollTrigger + Lenis (smooth scroll)
- **Icons:** lucide-react (UI) + react-icons (brand/tech icons)
- **Fonts:** next/font (Inter, Space Grotesk, JetBrains Mono)
- **Deployment:** Vercel
- **Data:** Static JSON files in `/data` accessed via `src/lib/api/index.ts`

## Project Structure

```
portfolio/
├── data/                    # All site content (JSON)
│   ├── profile.json
│   ├── skills.json
│   ├── projects.json
│   ├── education.json
│   ├── certifications.json
│   ├── journey.json
│   └── contact.json
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   └── projects/*.jpg
│   ├── resume.pdf
│   ├── favicon.svg
│   ├── apple-icon.svg
│   └── opengraph-image.jpg
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/
│   │   ├── animations/      # Reveal, Stagger, MagneticButton, TextReveal
│   │   ├── sections/        # Navbar, Hero, About, Skills, etc.
│   │   ├── ProjectModal.tsx # Scrollable project-details modal
│   │   ├── Terminal.tsx     # Signature GET /api/... terminal
│   │   └── ...
│   ├── lib/
│   │   ├── api/index.ts     # Data-access layer (swap-in-ready)
│   │   ├── types.ts         # TypeScript interfaces
│   │   ├── utils.ts         # cn() helper
│   │   └── analytics.ts     # Stub analytics seam
│   └── hooks/
│       └── useActiveSection.ts
└── .env.local.example
```

## Design Tokens

A small, locked token system powers the black + glassmorphism direction:

| Token | Value | Usage |
|---|---|---|
| `--base` | `#050505` | Page background |
| `--elev-1` | `#080808` | Subtle elevation layer |
| `--elev-2` | `#0d0d0d` | Deeper elevation layer |
| `--accent` | `#f59e0b` (warm amber) | Glows, CTAs, active states, terminal text |
| `--text-primary` | `#e8e8e8` | Body text |
| `--text-secondary` | `#a0a0a0` | Secondary text |
| `--text-muted` | `#6b6b6b` | Eyebrows, metadata |
| `--glass-fill` | `rgba(255,255,255,0.06)` | Default glass fill |
| `--glass-border` | `rgba(255,255,255,0.13)` | Default glass border |
| `--glass-card-fill` | `rgba(255,255,255,0.07)` | Card glass fill |
| `--glass-card-border` | `rgba(255,255,255,0.14)` | Card glass border |

All recipes live in `src/app/globals.css` as reusable utility classes: `.glass`, `.glass-card`, `.glass-nav`, `.nav-blur`, `.glass-input`, `.accent-glow`, `.text-gradient`, `.font-display`, `.font-mono-label`.

## Updating Content Today

All content is stored in `/data/*.json`. Edit those files and redeploy — no component changes needed.

- `profile.json` — name, designation, tagline, contact links, about copy, photo/resume paths
- `skills.json` — categorized skills with icon keys
- `projects.json` — project cards + modal details
- `education.json` — degree + status (keep it as "Appeared")
- `certifications.json` — certifications
- `journey.json` — timeline events for the Journey section
- `contact.json` — "Let's Connect" section details

**TODO placeholders are clearly marked in JSON and components.** Replace placeholder paths with real assets/URLs when they are ready:

- LinkedIn URL (`profile.json` / `contact.json`)
- Live project URLs (`projects.json`)
- GitHub client/backend repo URLs (`projects.json`)
- Replace `public/images/profile.jpg` with Rayhan's actual headshot if desired

## Swapping in a Real Backend Later

All data access goes through `src/lib/api/index.ts`. Each function currently reads a local JSON file and has a `// TODO` comment showing exactly where to drop a real `fetch()` call.

Example swap:

```ts
export async function getProjects(): Promise<Project[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/projects`);
  if (!res.ok) throw new Error("Failed to fetch projects");
  return res.json();
}
```

No page or component needs to change because the function signatures and return types stay the same.

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_API_URL=https://your-api.example.com
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_access_key_here
```

The contact form submits client-side to Web3Forms. Without an access key, the form shows a clear, actionable error message pointing to the email address instead of silently failing.

## Key Features

- Single-page scroll experience with sticky, minimal blur-only navbar
- Hero with parallax depth, text-mask reveal, and magnetic CTAs
- Terminal panel that types `GET /api/projects` as the Projects section scrolls into view
- Categorized skills grid with real technology icons in glass tiles
- Scroll-scrubbed Journey timeline (GSAP ScrollTrigger)
- Project cards that open a scrollable, accessible glass modal (focus trap, Escape, backdrop click, scroll lock)
- Functional "Let's Connect" contact form (email + message only)
- Custom favicon, Open Graph image, `robots.txt`, and `sitemap.xml`
- `prefers-reduced-motion` fallbacks for Lenis, Framer Motion, and GSAP

## Running Locally

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

1. Push the repo to GitHub.
2. Import the project in Vercel.
3. Set the environment variables from `.env.local.example`.
4. Deploy and confirm the live URL loads before submission.

## Compliance Checklist

- [x] Responsive navbar linking to every section
- [x] Designation + professional photo in hero
- [x] Visible, working resume button (view/download)
- [x] Social links (GitHub, LinkedIn) in hero, navbar, footer, and contact
- [x] Detailed About Me (journey, work preferences, hobbies, personality)
- [x] Graphically presented, categorized skills
- [x] Education section worded accurately ("Appeared", results pending)
- [x] Experience/Journey timeline section
- [x] 3+ projects as cards with exactly 3 highlight features each → scrollable modal with tech stack, description, live link, GitHub client link, challenges, future plans, metrics
- [x] "Let's Connect" section with email, phone, WhatsApp, and functional minimal contact form
- [x] Footer present
- [x] Fully responsive across desktop/laptop/tablet/mobile
- [ ] Deployed to a working live URL (must be completed before submission)
