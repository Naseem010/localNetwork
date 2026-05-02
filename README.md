# LocalNetwork

> Local in every city. Networked across all of them.

A pan-India tech community platform — events + community network. Built with Next.js 15, Tailwind, framer-motion. Dark/light themes with persistent toggle.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS v3.4**
- **next-themes** for theme persistence
- **framer-motion** for scroll/letter animations
- **next/font** for Syne, DM Sans, DM Mono
- Static content config (no CMS, no DB)

## Run locally

```bash
npm install
npm run dev
```

App runs at `http://localhost:3000`.

## Project structure

```
app/
  layout.tsx              # Root layout — fonts, theme, header, footer
  page.tsx                # Home
  globals.css             # Tailwind + theme CSS vars
  not-found.tsx           # 404
  icon.svg                # Auto-served favicon (LN monogram)
  about/                  # About page
  events/
    page.tsx              # Events list with filters
    events-list.tsx       # Client filter component
    [slug]/page.tsx       # Event detail
  episodes/
    page.tsx              # Episodes list
    [slug]/page.tsx       # Episode detail
  community/page.tsx      # Community page
  journal/
    page.tsx              # Articles list
    [slug]/page.tsx       # Article reader
  join/
    page.tsx              # Membership page
    join-form.tsx         # Client signup form
  contact/
    page.tsx              # Contact page
    contact-form.tsx      # Client contact form
components/
  header.tsx              # Sticky nav with theme toggle
  footer.tsx              # Footer with newsletter form
  logo.tsx                # Bracket primary mark + LN monogram
  theme-provider.tsx      # next-themes wrapper
  theme-toggle.tsx        # Dark/light switch
  newsletter-form.tsx     # Footer email capture
  page-header.tsx         # Reused page-top hero block
  event-card.tsx          # Event tile
  episode-card.tsx        # Episode tile
  node-grid.tsx           # Canvas-based hero animation
  letter-stagger.tsx      # H1 letter-by-letter reveal
  scroll-fade.tsx         # Intersection-observer fade-in
  marquee.tsx             # Infinite horizontal scroll
  cursor-glow.tsx         # Cursor-aware hover glow on cards
content/
  site.ts                 # Brand config, manifesto, social, contact
  events.ts               # Events data + filters
  episodes.ts             # Podcast/talk episodes
  articles.ts             # Journal posts (content inline)
  community.ts            # Archetypes, members, partners
lib/
  cn.ts                   # clsx + tailwind-merge helper
public/
  favicon.svg             # Backup favicon
```

## Theme

Light and dark modes drive off CSS variables in `app/globals.css`. Add a new theme by extending `:root` / `.dark` blocks — Tailwind reads them through `tailwind.config.ts`.

## Editing content

All content is plain TypeScript in `content/` — no CMS needed. Tagline, manifesto, contact emails: `content/site.ts`. Events: `content/events.ts`. Etc.

## Animations

Sparing on purpose. The catalogue:

- **Node grid** — canvas-based drifting dots/lines on the home hero. Theme-aware.
- **Letter stagger** — H1s animate character-by-character on mount.
- **Scroll fade** — sections fade in as they enter the viewport.
- **Marquee** — infinite horizontal scroll for archetypes/cities.
- **Cursor glow** — cards get a soft signal-green glow that follows the cursor.
- **Theme toggle** — smooth crossfade between light/dark.

## Routes

| Path                  | Page                       |
|-----------------------|----------------------------|
| `/`                   | Home                       |
| `/about`              | About                      |
| `/events`             | Events list (filterable)   |
| `/events/[slug]`      | Event detail               |
| `/episodes`           | Episodes list              |
| `/episodes/[slug]`    | Episode detail             |
| `/community`          | Community / network        |
| `/journal`            | Journal list               |
| `/journal/[slug]`     | Article reader             |
| `/join`               | Membership signup          |
| `/contact`            | Contact form               |
| `*`                   | 404 (`not-found.tsx`)      |

## Notes

- Forms (newsletter, join, contact, RSVP) are wired up client-side with placeholder submit handlers. Connect to an email API (Resend, Loops, ConvertKit) or a backend endpoint when ready.
- Privacy / Terms links in the footer point to routes that don't exist yet — add `app/privacy/page.tsx` and `app/terms/page.tsx` when legal copy is finalized.
- Episode video embeds are placeholders (play-button only). Wire to real video URLs in `content/episodes.ts` when recordings are ready.

## Deploying

Vercel-ready. `vercel deploy` or push to a connected GitHub repo.
