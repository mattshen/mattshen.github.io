# I think

Personal technical blog of **Matt Shen** ([www.mattshen.com](https://www.mattshen.com/)).

Built with [Astro](https://astro.build/) and [AstroPaper](https://github.com/satnaing/astro-paper), extended with:

- **Expressive Code** (`astro-expressive-code` + `@expressive-code/plugin-line-numbers`) for multi-language syntax highlighting, filenames, line numbers, highlights, diffs, and one-click copy
- **Mermaid** (`mermaid`) for native ` ```mermaid ` diagram rendering in Markdown/MDX with automatic light/dark theme switching
- **Pagefind** static full-text search
- **Giscus** comments backed by GitHub Discussions
- **GitHub Actions** (`withastro/action` + `actions/deploy-pages`) for automated deployment to GitHub Pages

## Local Development

```bash
npm install
npm run dev
```

Build and verify locally:

```bash
npm run lint
npm run format:check
npm run build
npm run preview
```

## Writing Posts

Create `.md` or `.mdx` files in `src/content/posts/`:

```markdown
---
title: "Post Title"
pubDatetime: 2026-11-28T12:00:00Z
description: "Short summary of the post."
tags:
  - engineering
featured: false
draft: false
---
```

- Use standard fenced code blocks with optional metadata, e.g. ` ```ts title="src/app.ts" {2-4} ` or diff markers (`// [!code ++]`, `// [!code --]`).
- Write ` ```mermaid ` blocks directly in Markdown to render diagrams on the client.

## Enabling Giscus Comments

1. Enable **Discussions** in repository settings on `mattshen/mattshen.github.io`.
2. Install the [Giscus GitHub App](https://github.com/apps/giscus) on the repository.
3. Visit [giscus.app](https://giscus.app/) to copy your `data-category-id` (e.g. for `Announcements`).
4. Set `categoryId` in `src/config/giscus.ts`.

## GitHub Pages Deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys the `main` branch automatically. Make sure repository **Settings -> Pages -> Build and deployment -> Source** is set to **GitHub Actions**.
