# AGENTS.md

## Project Overview

**Learn Deen** is a content-driven learning site about Islam: the prophets, the Sahaba (companions), the four
Imams, Hadith, worship (Wudu and Salah), and Islamic history — plus a floating AI chat assistant that answers
questions about the same subject matter. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (file-based routing) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 (+ `@tailwindcss/typography` for article content) |
| Content | Content Collections (type-safe markdown in `content/posts`) |
| AI | Anthropic SDK via Netlify AI Gateway (`claude-sonnet-5`) |
| Language | TypeScript, strict mode |
| Deployment | Netlify |

## Directory Structure

```
content/posts/            # One markdown file per topic (frontmatter: title, summary, categories, date, image)
src/
  components/
    Sidebar.tsx            # Topic navigation grouped by category, used in the root layout (desktop + mobile drawer)
    TopicGrid.tsx           # Card grid of topics grouped by category, used on / and /category/$category
    ChatWidget.tsx          # Floating AI chat button + panel, mounted once in __root.tsx
    ui/card.tsx             # Unused shadcn-style primitive kept for future use
  routes/
    __root.tsx              # Root layout: sidebar, mobile nav toggle, ChatWidget, footer
    index.tsx                # Home page: hero + full topic grid
    category.$category.tsx   # Topic grid filtered to one category
    posts.$slug.tsx           # Full article page (renders markdown via `marked`)
    api.chat.ts               # POST /api/chat — calls Anthropic via AI Gateway, returns { reply }
  router.tsx
  styles.css
content-collections.ts     # Zod schema for topic frontmatter + slug generation
```

## Content Model

Each file in `content/posts/` is one topic. Frontmatter fields:

- `title`, `summary`, `date`, `image` (currently `placeholder.png` for all)
- `categories: string[]` — one or more of `Basics`, `Prophets`, `Sahaba`, `Scholars`, `Hadith`, `Worship`, `History`

The sidebar and home page group topics by category using the order defined in `CATEGORY_ORDER` (kept in sync between
`Sidebar.tsx` and `TopicGrid.tsx`). Adding a new topic is just adding a new markdown file with a matching category —
no route or nav code changes needed.

## AI Chat Assistant

`src/routes/api.chat.ts` is a TanStack Start server route that calls the Anthropic SDK. Netlify's AI Gateway injects
`ANTHROPIC_API_KEY`/`ANTHROPIC_BASE_URL` automatically in deployed environments, so `new Anthropic()` needs no config.
The system prompt scopes the assistant to Islamic topics and instructs it to defer personal religious rulings to a
qualified scholar. `ChatWidget.tsx` keeps the whole conversation in client state and POSTs the full message history
on each turn (no persistence — refreshing the page resets the conversation).

## Conventions

- Components: PascalCase. Routes: TanStack Start's dot-file convention (`api.chat.ts` → `/api/chat`).
- Import alias `@/*` → `src/*`.
- Color palette: emerald (primary/brand) on a warm stone background.

## Environment Variables

AI Gateway (Anthropic) credentials are injected automatically by Netlify at runtime — no manual setup needed once
deployed with at least one production build.

## Development Commands

```bash
pnpm dev      # Start dev server (vite dev --port 3000)
pnpm build    # Production build
```
