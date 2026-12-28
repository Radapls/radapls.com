# Juan Felipe Rada - Portfolio

My personal website, built with Astro: case studies, side projects, CV and blog, in English, Spanish and Portuguese. Live at [radapls.com](https://radapls.com).

![Portfolio home page](public/portfolio-preview.png)

## 🚀 Features

- Three languages (EN, ES, PT-BR), switched in place on one URL per page
- Case studies, project showcase, experience and education
- Blog at [radapls.com/blog](https://radapls.com/blog/)
- CV page and downloadable PDF
- Contact form
- Dark/light theme

## 🛠️ Tech Stack

- [Astro](https://astro.build) and [MDX](https://mdxjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Playwright](https://playwright.dev/) for end-to-end tests
- [Oxfmt and Oxlint](https://oxc.rs/) for formatting and linting
- [Cloudflare Workers](https://workers.cloudflare.com/) for hosting

## 💻 Development

Requires Node 24 or newer and pnpm.

| Command             | What it does                              |
| ------------------- | ----------------------------------------- |
| `pnpm install`      | Install dependencies                      |
| `pnpm start`        | Start the dev server                      |
| `pnpm build`        | Type-check and build the site             |
| `pnpm test:e2e`     | Run the end-to-end tests                  |
| `pnpm check:i18n`   | Check that all languages have the same keys |
| `pnpm format`       | Format the code                           |
| `pnpm lint`         | Lint the code                             |

## 🏗️ Project Structure

```text
/
├── e2e                  # Playwright tests
├── public               # Static files served as they are
├── scripts              # Repository checks
├── src
│   ├── assets           # Images processed by Astro
│   ├── components       # Base components
│   ├── content          # MDX: blog posts, experience and other content
│   ├── data             # Shared data
│   ├── i18n             # Translations and locale helpers
│   ├── layouts          # Page layouts
│   ├── pages            # Routes
│   ├── scripts          # Client scripts
│   ├── sections         # Page sections
│   ├── styles           # Global styles
│   ├── types            # Global types
│   ├── utils            # Helpers
│   └── worker.ts        # Cloudflare Worker (redirects)
├── astro.config.mjs
└── wrangler.jsonc       # Cloudflare deployment
```
