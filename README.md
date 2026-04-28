# Portfolio — Next.js + TypeScript + Tailwind CSS

A dark, cinematic developer portfolio with full scroll animations, typewriter effect, custom cursor, and a clean component architecture.

## Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS v3**
- **Framer Motion** (optional, ready to add)
- **Lucide React** icons

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout (fonts, metadata)
│   ├── page.tsx          # Main page (assembles sections)
│   └── globals.css       # Global styles + Tailwind layers
├── components/
│   ├── ui/
│   │   ├── Navbar.tsx    # Fixed nav with scroll detection
│   │   ├── Cursor.tsx    # Custom cursor dot + ring
│   │   └── Footer.tsx    # Footer
│   └── sections/
│       ├── Hero.tsx      # Hero with typewriter + stats
│       ├── About.tsx     # Bio + filterable skills grid
│       ├── Experience.tsx # Work history timeline
│       ├── Projects.tsx  # 3-col project grid
│       └── Contact.tsx   # Contact with copy-to-clipboard
├── lib/
│   ├── data.ts           # All portfolio content (edit this!)
│   ├── utils.ts          # cn() utility
│   └── useReveal.ts      # Scroll-reveal IntersectionObserver hook
└── types/
    └── index.ts          # TypeScript interfaces
```

## Customizing Your Content

**All your personal data lives in one file:** `src/lib/data.ts`

Edit these exports:
- `STATS` — hero section numbers
- `SKILLS` — tech stack with categories
- `EXPERIENCES` — work history
- `PROJECTS` — your projects
- `CONTACT_LINKS` — email + social links

## Customizing the Theme

All colors are defined in `tailwind.config.ts` under `theme.extend.colors`.

The accent color is `#c8fb45` (acid lime). To change it, replace every instance of `accent-lime` or update the color in the config.

## Fonts

Uses Google Fonts via `next/font/google`:
- **Syne** — display/headings
- **DM Mono** — monospace labels and body

Change them in `src/app/layout.tsx`.

## Sections

| Section | Component | Key Features |
|---|---|---|
| Hero | `Hero.tsx` | Typewriter effect, animated stats, grid bg |
| About | `About.tsx` | Bio, filterable skill grid by category |
| Experience | `Experience.tsx` | Hover-interactive timeline |
| Projects | `Projects.tsx` | 3-col hover grid with top accent line |
| Contact | `Contact.tsx` | Copy email to clipboard, social links |

## Deployment

Deploy instantly to Vercel:
```bash
npx vercel
```

Or build for production:
```bash
npm run build
npm start
```
