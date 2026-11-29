# Thamidu Anjana — Portfolio

Personal portfolio for **Thamidu Anjana**, Software Engineer & Full-Stack Developer.
A static single-page site built with React, TypeScript, Vite, Tailwind CSS v4 and Framer Motion. It has no backend, database or API keys.

## Scripts

```bash
npm install
npm run dev        # local dev server (http://localhost:5173)
npm run typecheck  # TypeScript check
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

## Editing your content

All content is stored in `src/data/`, so you can change it without touching any components:

| File | What it holds |
|---|---|
| `personal.ts` | Name, headline, about text, email, socials, **status pill**, **CV link**, optional contact-form endpoint, portraits |
| `skills.ts` | Skill groups and the tech marquee (icon keys are listed in `components/common/TechIcon.tsx`) |
| `experience.ts` | Career timeline |
| `projects.ts` | Project cards and modal content, including category, role, tech, GitHub link and mockup style |
| `education.ts` | Education timeline |
| `github.ts` | GitHub username and the **static fallback** stats and repos used when the live API is unavailable |
| `navigation.ts` | Navbar items |

### Common tweaks

- **CV:** put your PDF in `public/` (e.g. `public/Thamidu-Anjana-CV.pdf`) and set `cvUrl: './Thamidu-Anjana-CV.pdf'`. While `cvUrl` is empty, the button shows **Request CV** and opens an email instead.
- **Status pill:** edit `status` in `personal.ts`, or set `enabled: false` to hide it. Keep it factual; only write "Open to opportunities" if that's true.
- **Contact form:** set `contactFormEndpoint` to a Formspree (or similar) URL to show a form. When it's empty, contact is by email only.
- **Portraits:** replace `src/assets/images/portrait-hero.jpg` and `portrait-about.jpg`.
- **Project thumbnails:** these are original CSS illustrations labelled "Illustrative mockup", chosen with `mockup:` in `projects.ts`. To use a real screenshot, swap `ProjectMockup` for an `<img>`.

## GitHub section

On the client, the site calls the public, unauthenticated GitHub REST API (`api.github.com/users/ThamiduAnjana`), with no tokens. It caches the response for the session and falls back to the snapshot in `github.ts` if it's rate-limited or offline. The contribution chart image comes from `ghchart.rshah.org`. If that image fails to load, a link to GitHub appears in its place.

## Site URL

The site URL `https://thamiduanjana.github.io` is used in the files below. Change it if you move to a custom domain:

- `index.html` (canonical, `og:url`, `og:image`, `twitter:image`)
- `public/robots.txt`
- `public/sitemap.xml`



## Deployment

The build uses `base: './'`, so the same `dist/` works at a domain root or under a sub-path.

### Vercel

1. Push the project to a GitHub repository.
2. In Vercel, **Add New → Project**, import the repo.
3. Framework preset **Vite**, build command `npm run build`, output directory `dist`.
4. Deploy.

### GitHub Pages

1. Push to a repository whose default branch is `main`.
2. In the repo, go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Each push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `dist/`.
4. The site will be available at `https://<username>.github.io/<repo>/`. To use it as your main profile site, name the repo `<username>.github.io`.

## Project structure

```
src/
  assets/images/          portraits
  components/
    animations/           ParticleField, Reveal, motion variants
    common/               Button, Logo, SectionHeading, TechIcon, SocialIcons
    layout/               Navbar, Footer, overlays (loader, scroll progress, cursor, back-to-top)
    sections/             Hero, About, Skills, Experience, Education, GithubActivity, Contact, TechMarquee
      projects/           Projects grid, ProjectModal, ProjectMockup illustrations
  data/                   all editable content + TypeScript types
  hooks/                  active section, scroll state, GitHub data, spotlight
  styles/index.css        Tailwind theme tokens + shared utilities
```

## Accessibility & motion

- Respects `prefers-reduced-motion`: Framer Motion animations, CSS animations, the particle canvas and the cursor effect are all reduced or disabled.
- Includes semantic sections with labelled headings, a skip link, keyboard-operable menus and modal (Esc to close, focus trap), and alt text on all images.
- The cursor effect only runs on fine-pointer (mouse) devices.

## Credits

- Technology logos come from [Simple Icons](https://simpleicons.org) (CC0). Microsoft product logos aren't distributed there, so neutral glyphs in the brand colour are used instead.
- UI icons are from [Lucide](https://lucide.dev).
- Fonts are Space Grotesk, JetBrains Mono and Instrument Serif, via Fontsource and self-hosted.
