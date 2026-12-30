# Vinayak Tripathi | Portfolio

[Visit yourthera.xyz](https://yourthera.xyz)

I study computer science with a focus on AI and robotics at VIT Chennai. This portfolio brings together my work on accessible web tools, multiplayer games for campus events, AI systems and connected safety devices.

## Explore the site

| Page | What you'll find |
| --- | --- |
| [Home](https://yourthera.xyz/) | An interactive technology cube, coding activity, featured project and résumé |
| [Journey](https://yourthera.xyz/journey) | A timeline of education, training and club roles with expandable details |
| [Arsenal](https://yourthera.xyz/arsenal) | Searchable skills grouped by category, with self-assessed confidence ratings |
| [Adventures](https://yourthera.xyz/adventures) | A searchable project gallery featuring AscendIQ, a multi-agent AI career copilot |
| [Playworld](https://yourthera.xyz/playworld) | Hackathon results, open source selections and certifications |
| [Contact](https://yourthera.xyz/contact) | A message form, email address and social links |

## Run locally

Use Node.js 20.9 or newer and npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Press **D** outside a text field to switch between day and night themes.

### Configure the contact form

You can browse the portfolio without email credentials. To send messages, copy [`.env.example`](.env.example) to `.env.local` and configure the following server-side variables. Keep `.env.local` out of Git.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Authenticates requests to Resend. Without it, the form endpoint returns HTTP 503. |
| `CONTACT_FROM_EMAIL` | Sender address. Use a verified domain for production. |
| `CONTACT_TO_EMAIL` | Destination inbox. Set this to your own address when testing. Defaults to `profile.email` if omitted. |

The [contact endpoint](app/api/contact/route.ts) validates submissions, rate-limits requests and sends the message before attempting a separate confirmation email.

### Footer visitor counter

The footer estimates unique browsers since counting began. A first-party cookie marks a browser as counted for one year. Clearing cookies or switching browsers can add another visit. The private Vercel Blob store holds only the total in `portfolio/visitors.json`.

Connect a private Blob store using Vercel OIDC (`BLOB_STORE_ID`) or set `BLOB_READ_WRITE_TOKEN` for a separate development store. Without storage, the counter displays `--`. The counter runs through `POST /api/visitors` after a page becomes visible.

## How it works

The site uses Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4. SVG landscapes, a CSS 3D cube and a canvas character create the pixel-art scenes. Press Start 2P is used for display text and Geist Mono for body copy.

All six pages are prerendered with their main content in the initial HTML. The [activity panel](components/Activity.tsx) fetches GitHub and LeetCode data on the server with a six-hour revalidation interval. The contact form requires a server runtime for `POST /api/contact`.

## Update the portfolio

- Edit [`lib/data.ts`](lib/data.ts) for profile details, navigation, timeline entries, skills, projects and achievements. Set `featured: true` on one project to feature it on Home and Adventures.
- Update the project screenshot entries in [`lib/data.ts`](lib/data.ts) and [public assets](public/) together when replacing the Pixel Heist screenshots. The résumé and avatar also live in `public/`.
- Adjust the palette, focus styles and reduced-motion rules in [`app/globals.css`](app/globals.css). The [landscapes](components/Landscape.tsx) and [technology cube](components/TechCube.tsx) define the hero artwork.
- Review [site metadata and structured data](app/layout.tsx), [page metadata](lib/metadata.ts), [sitemap](app/sitemap.ts) and [robots rules](app/robots.ts) when changing the domain or adding routes.

## Checks and production preview

```sh
npm run lint
npm run build
npm start
```

The production build runs TypeScript checks and generates the pages. It needs network access to fetch Google Fonts. Run `npm start` after a successful build to preview the production site locally.
