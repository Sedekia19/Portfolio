# Rebeca Sedekia — Personal Portfolio

The personal portfolio of **Rebeca Onespho Sedekia**: Computer Engineering student at Dar es Salaam Institute of Technology (DIT), aspiring software engineer and networking enthusiast.

The site is a fast, accessible single-page app with light and dark themes. It's built with React, TypeScript, Vite, Tailwind CSS and Framer Motion, and it's ready to deploy on Vercel.

---

## ✨ Features

- **Sections:** Hero, About, Skills, Projects, Experience, Education, Certifications, Contact, Footer.
- **Light and dark mode:** follows the system setting until the visitor picks one, then remembers the choice. A small script in `index.html` sets the theme before the page draws, so there's no flash of the wrong theme.
- **Sticky glass navigation bar:** highlights the section you're reading and has an accessible mobile menu (Esc to close, `aria-expanded`).
- **Animated title** in the hero that rotates between titles. Visitors can pause it, and it stays still for people who turn off motion in their system settings.
- **Projects from GitHub** (SAFARI OS and ImageGuard), with screenshots of the running apps and a **project details dialog**. Category filters (Web Development / Cybersecurity / GIS / Other) appear automatically once there are 4 or more projects. The dialog keeps keyboard focus inside it, closes with Esc, stops the page scrolling behind it and returns focus to the button that opened it.
- **Honest placeholders:** missing GitHub or demo links show "coming soon" instead of broken buttons. Certificates you haven't filled in are never shown.
- **Contact form** (EmailJS) with validation, a loading state, and success and error messages. If EmailJS isn't set up, the form **says plainly that the message was not sent**. It then offers to open the visitor's email app with the message already filled in.
- **Accessibility:** semantic HTML, a "skip to content" link, visible focus outlines, ARIA labels, colour contrast that passes AA, reduced-motion support and alt text on images. It was checked with axe-core and has **0 WCAG 2.1 AA violations** in both themes.
- **Performance:** fonts are hosted with the site, images load only when needed, and the 404 page loads only when someone visits it. Libraries are split into chunks that browsers can cache. JavaScript is about 172 kB gzipped in total.
- **SEO:** meta tags, Open Graph and Twitter cards, a canonical URL, JSON-LD `Person` data, plus `robots.txt` and `sitemap.xml` generated at build time.
- **Responsive** from 320 px phones to large desktops, with no sideways scrolling.

## 🧰 Tech stack

| Purpose | Technology |
| --- | --- |
| Framework | [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org) |
| Build tool | [Vite](https://vite.dev) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Animation | [Framer Motion](https://motion.dev) |
| Icons | [Lucide React](https://lucide.dev) + [Simple Icons](https://simpleicons.org) (brand logos) |
| Routing | [React Router](https://reactrouter.com) (home page + 404 page) |
| Contact form | [EmailJS](https://www.emailjs.com) |
| Fonts | Poppins (headings) and Inter (body), via [Fontsource](https://fontsource.org) |
| Linting | [Oxlint](https://oxc.rs) (React, TypeScript and jsx-a11y rules) |
| Hosting | [Vercel](https://vercel.com) |

## 📁 Project structure

```text
.
├── public/
│   ├── images/
│   │   ├── profile.jpg             ← your photograph
│   │   ├── projects/               ← project screenshots (16:10)
│   │   └── certificates/           ← certificate images
│   ├── cv/
│   │   └── Rebeca-Sedekia-CV.pdf   ← your CV (built from scripts/cv/cv.html with `npm run cv`)
│   ├── favicon.svg                 ← "RS" monogram favicon
│   ├── apple-touch-icon.png
│   └── og-image.png                ← social-media preview image (1200×630)
├── src/
│   ├── components/   Reusable UI (Navbar, Footer, Modal, ProjectCard, ContactForm, …)
│   ├── sections/     Page sections (Hero, About, Skills, Projects, …)
│   ├── pages/        Home and NotFound (404)
│   ├── data/         ✏️ ALL EDITABLE CONTENT LIVES HERE
│   ├── hooks/        useTheme, useActiveSection, useModal, useScrolledPast
│   ├── lib/          Helpers: button styles, EmailJS client, skill-icon registry
│   ├── assets/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css     Design tokens (colours, fonts, light/dark variables)
├── .env.example
├── vercel.json
├── vite.config.ts
└── package.json
```

## 🚀 Getting started

**Requirements:** Node.js 20.19+ (or 22.12+) and npm.

```bash
git clone https://github.com/Sedekia19/portfolio.git
```

```bash
cd portfolio
```

```bash
npm install
```

```bash
npm run dev
```

Then open <http://localhost:5173>.

### Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Lints the code with Oxlint |
| `npm run typecheck` | Runs the TypeScript checks |
| `npm run check` | Runs lint, type-check and build together |

## ✏️ Customising your content

You don't need to touch any components. **Everything is in `src/data/`:**

| File | What to edit |
| --- | --- |
| `personal.ts` | Name, rotating titles, intro, contact details, social links, availability badge, photo and CV paths, About text and focus cards, Contact intro |
| `skills.ts` | Skill categories and skills (plain text). `size: 'wide' \| 'full'` controls the grid layout |
| `projects.ts` | Projects, filter categories, GitHub and demo links, technologies, features |
| `experience.ts` | Work experience and training (dates and activities are marked `TODO`) |
| `education.ts` | Education history, areas of interest and optional coursework |
| `certifications.ts` | Certifications and achievements (hidden until `published: true`) |
| `navigation.ts` | Navigation links |

### Replace the placeholders

Search the project for `TODO` to find every field that still needs real information.

1. **Profile photo:** replace `public/images/profile.jpg` with your own portrait. A 4:5 ratio works best, about 800×1000 px, saved as a JPG under 250 kB.
2. **CV:** the PDF at `public/cv/Rebeca-Sedekia-CV.pdf` is built from `scripts/cv/cv.html`. Edit that file, then run `npm run cv` to rebuild the PDF (it needs Playwright: `npm i -D playwright && npx playwright install chromium`). The script warns you if the CV no longer fits on one A4 page. You can also replace the PDF with your own; keep the same file name.
3. **Project screenshots:** add screenshots to `public/images/projects/` (16:10 ratio, about 1200×750, JPG or WebP). Then update each project's `image` in `src/data/projects.ts`.
4. **Project details:** for each project, fill in `githubUrl`, `demoUrl` and `technologies`. Only list what is accurate. Empty values show "coming soon" or stay hidden.
5. **Experience:** add your training dates (`period`) and any specific `activities` in `src/data/experience.ts`.
6. **Certificates:** put the image in `public/images/certificates/`, fill in an entry in `src/data/certifications.ts` and set `published: true`.

### Adding a skill icon

Skills are plain strings. Icons are matched by name in `src/lib/skillIcons.tsx`. To give a new skill an icon, add a line to the `registry`, using a Lucide icon or a Simple Icons brand. Skills without a match use their category's icon.

### Changing colours and fonts

The colour tokens live at the top of `src/index.css`. That includes the lavender palette and the light and dark variables (`--bg`, `--fg`, `--muted`, `--accent`, …). Fonts are imported in `src/main.tsx`.

## 📬 Contact form setup (EmailJS)

The form sends messages through EmailJS, so no backend is needed.

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. **Email Services → Add New Service:** connect your Gmail account and copy the **Service ID**.
3. **Email Templates → Create New Template**, using these variables:
   - Subject: `{{subject}}`
   - Content: `New message from {{from_name}} ({{from_email}}):\n\n{{message}}`
   - Reply To: `{{reply_to}}`

   Copy the **Template ID**.
4. **Account → General:** copy your **Public Key**.
5. Copy `.env.example` to `.env.local` and fill in the values:

   ```bash
   cp .env.example .env.local
   ```

   ```env
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
   ```

6. Restart `npm run dev` and send a test message.

> 🔐 `.env.local` is git-ignored. The EmailJS **public** key is meant to be used in the browser. **Never** put your EmailJS *private* key or any other secret in a `VITE_` variable, because those end up in the public JavaScript bundle. In the EmailJS dashboard, consider restricting requests to your domain under **Account → Security**.

Until all three variables are set, the form won't pretend to send anything. It tells visitors their message was not sent and offers to open their email app with the message filled in.

## ☁️ Deploying to Vercel

1. Push this repository to GitHub.
2. On [vercel.com/new](https://vercel.com/new), import the repository. Vercel detects Vite automatically: the build command is `npm run build` and the output folder is `dist`.
3. Under **Settings → Environment Variables**, add:
   - `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`
   - `VITE_SITE_URL`: your final domain, for example `https://rebeca-sedekia.vercel.app`. This is optional: if you leave it out, Vercel's production domain is used automatically.
4. Deploy. Every push to the main branch redeploys the site.

`vercel.json` already sends unknown URLs to the app, so the custom 404 page works. It also sets long-term caching for hashed assets and adds basic security headers.

After you deploy, you can test the social-media preview with the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) or [opengraph.xyz](https://www.opengraph.xyz).

## ✅ Quality checks performed

- `npm run lint`: 0 errors and 0 warnings.
- `tsc -b` (TypeScript strict checks): passes.
- `vite build`: production build succeeds with no chunk-size warnings.
- Automated browser tests (Playwright) covered:
  - theme toggle and saved preference
  - navigation highlighting
  - project filters
  - project dialog: focus trap, Esc to close, focus returned
  - form validation and the honest "not sent" path
  - CV download, back-to-top button, skip link, 404 page and mobile menu
- axe-core audit (WCAG 2.1 A/AA + best practices): 0 violations in light and dark themes, on desktop and mobile.
- No horizontal overflow at 320, 375, 820 and 1440 px widths, and no console errors.

## 📄 License

© Rebeca Onespho Sedekia. All rights reserved. You're welcome to take inspiration from the code structure. Please don't reuse the personal content, photos or CV.
